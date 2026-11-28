const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const clipboardCode = html.match(/(?:async )?function copyAndNotify\([\s\S]*?(?=\n_attachUIListeners\(\);)/)[0];

function setup(clipboard) {
  const listeners = new Map();
  const states = [];
  const button = {
    innerText: 'MIGHTY',
    addEventListener: (name, handler) => listeners.set(name, handler)
  };
  vm.runInNewContext(clipboardCode + '\n_attachUIListeners();', {
    navigator: { clipboard },
    document: {
      querySelector: () => button,
      getElementById: () => ({ addEventListener() {} })
    },
    bindActivation: (element, action) => element.addEventListener('pointerdown', action),
    bindLanguageList() {},
    infoBtn: { addEventListener() {} },
    toggleModeInfo() {},
    resizeObserver: { observe() {} },
    setTimeout() {},
    searchString: '18&!traded',
    currentLang: 'en',
    TRANSLATIONS: { en: { copySuccess: '✓', copyError: 'Copy failed' } },
    renderPreview() {},
    _setButtonState: (_, label, state) => states.push({ label, state })
  });
  return { listeners, states };
}

test('first copy waits for native activation and writes the generated query', async () => {
  let activated = false;
  const writes = [];
  const { listeners, states } = setup({
    writeText(text) {
      if(!activated) return Promise.reject(new Error('User activation required'));
      writes.push(text);
      return Promise.resolve();
    }
  });

  await listeners.get('pointerdown')?.();
  assert.deepEqual(states, []);
  activated = true;
  await listeners.get('click')();
  assert.deepEqual(writes, ['18&!traded']);
  assert.deepEqual(states, [{ label: '✓', state: 'success' }]);
});

test('missing or denied clipboard access produces copy failure feedback', async () => {
  for(const clipboard of [undefined, { writeText: () => Promise.reject(new Error('Denied')) }]) {
    const { listeners, states } = setup(clipboard);
    await listeners.get('click')();
    assert.deepEqual(states, [{ label: 'Copy failed', state: 'error' }]);
  }
});
