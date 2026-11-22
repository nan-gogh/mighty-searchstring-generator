const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const particleCode = html.slice(html.indexOf('class CrownParticlesSmall {'), html.indexOf('/* ========================================================================', html.indexOf('class CrownParticlesSmall {')));

function particles() {
  const frames = new Map();
  let reads = 0;
  let nextFrame = 0;
  const rect = { left: 10, top: 20, width: 100, height: 100 };
  const element = { getBoundingClientRect() { reads++; return rect; } };
  const document = { hidden: false, querySelector: () => element };
  const system = vm.runInNewContext(particleCode + '\nnew CrownParticlesSmall()', {
    document,
    requestAnimationFrame(callback) { frames.set(++nextFrame, callback); return nextFrame; },
    cancelAnimationFrame(id) { frames.delete(id); },
  });
  return { system, document, frames, reads: () => reads, flush() {
    const callbacks = [...frames.values()]; frames.clear(); callbacks.forEach(fn => fn());
  } };
}

test('simultaneous particle iterations share geometry reads and avoid layout position writes', () => {
  const app = particles();
  const items = Array.from({ length: 8 }, () => ({ style: { width: '5px', left: '0px', top: '0px' } }));
  items.forEach(p => app.system.queuePosition(p));
  app.system.queuePosition(items[0]);
  assert.equal(app.frames.size, 1);
  assert.equal(app.reads(), 0);
  app.flush();
  assert.equal(app.reads(), 2);
  for(const p of items) {
    assert.match(p.style.translate, /^-?[\d.]+px -?[\d.]+px$/);
    assert.equal(p.style.left, '0px');
    assert.equal(p.style.top, '0px');
  }
  assert.equal(app.system.pendingParticles.size, 0);
});

test('hidden or rebuilt particles do not leave scheduled work behind and can resume', () => {
  const app = particles();
  const p = { style: { width: '5px' } };
  app.system.queuePosition(p);
  app.system.cancelPending();
  assert.equal(app.frames.size, 0);
  assert.equal(app.system.pendingParticles.size, 0);
  app.document.hidden = true;
  app.system.queuePosition(p);
  assert.equal(app.frames.size, 0);
  app.document.hidden = false;
  app.system.queuePosition(p);
  app.document.hidden = true;
  app.flush();
  assert.equal(app.reads(), 0);
  app.document.hidden = false;
  app.system.queuePosition(p);
  app.flush();
  assert.equal(app.reads(), 2);
});

test('visibility lifecycle cancels background work and refreshes dates on return', () => {
  const calls = [];
  const document = { hidden: true, documentElement: { classList: { toggle: (...args) => calls.push(args) } } };
  const start = html.indexOf('function syncPageVisibility()');
  const code = html.slice(start, html.indexOf("document.addEventListener('visibilitychange', syncPageVisibility)", start));
  const sync = vm.runInNewContext(code + '\nsyncPageVisibility', {
    document, timer: 10, _resizeTimer: 20,
    clearTimeout: id => calls.push(id),
    crownParticlesSmall: { cancelPending: () => calls.push('cancel') },
    renderPreview: () => calls.push('render'),
    scheduleMidnightUpdate: () => calls.push('schedule'),
  });
  sync();
  assert.deepEqual(calls, [['page-hidden', true], 10, 20, 'cancel']);
  calls.length = 0;
  document.hidden = false;
  sync();
  assert.deepEqual(calls, [['page-hidden', false], 'render', 'schedule']);
});
