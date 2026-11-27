const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const code = html.slice(html.indexOf('function bindLanguageList('), html.indexOf('function setLanguage(lang)'));

function list() {
  const handlers = {};
  const selected = [];
  const button = { dataset: { language: 'ja' }, getBoundingClientRect: () => ({ left: 0, right: 200, top: 0, bottom: 44 }) };
  const options = { scrollTop: 0, contains: node => node === button, addEventListener: (type, fn) => handlers[type] = fn };
  vm.runInNewContext(code + '\nbindLanguageList(options)', { options, setLanguage: lang => selected.push(lang) });
  const send = (type, overrides = {}) => handlers[type]({ isPrimary: true, button: 0, pointerId: 1, clientX: 30, clientY: 20, target: { closest: () => button }, preventDefault() {}, ...overrides });
  return { send, selected, options };
}

test('language selection waits for a completed tap and supports keyboard activation', () => {
  const app = list();
  app.send('pointerdown');
  assert.equal(app.selected.length,0);
  app.send('pointerup');
  assert.deepEqual(app.selected,['ja']);
  app.send('keydown',{ key: 'Enter' });
  assert.deepEqual(app.selected,['ja','ja']);
  app.send('keydown',{ key: 'Enter', repeat: true });
  assert.equal(app.selected.length,2);
});

test('dragging, scrolling, cancellation and secondary touches never select a language', () => {
  for(const interrupt of [
    app => { app.send('pointermove',{ clientY: 40 }); app.send('pointermove',{ clientY: 20 }); },
    app => { app.options.scrollTop = 44; app.send('scroll'); },
    app => { app.options.scrollTop = 1; },
    app => app.send('pointercancel'),
    app => app.send('lostpointercapture'),
    app => app.send('pointerdown',{ isPrimary: false, pointerId: 2 }),
  ]) {
    const app = list();
    app.send('pointerdown'); interrupt(app); app.send('pointerup');
    assert.equal(app.selected.length,0);
  }
  const app = list();
  app.send('pointerdown'); app.send('pointerup',{ clientY: 60 });
  assert.equal(app.selected.length,0);
});
