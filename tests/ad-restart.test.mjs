import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const section = (start, end) => {
  const a = html.indexOf(start);
  const b = html.indexOf(end, a + start.length);
  assert.ok(a >= 0 && b > a, 'production source section exists');
  return html.slice(a, b);
};
const program = section('const AITBridge = {', '    // 4. SYNTHESIZED') +
  section('    let startPending = false;', "    document.getElementById('btn-fx-opacity')") +
  "\n" + html.match(/^    document\.getElementById\('btn-retry'\)\.addEventListener.*$/m)[0];

function setup({ energy = 0, vipPass = false, canShow = true, throws = false, browser = false } = {}) {
  const saveData = { energy, vipPass };
  const handlers = new Map();
  const elements = new Map();
  const element = id => {
    if (!elements.has(id)) {
      const classes = new Set(['flex']);
      elements.set(id, {
        disabled: false,
        addEventListener: (_, fn) => handlers.set(id, fn),
        classList: {
          add: k => classes.add(k), remove: k => classes.delete(k), contains: k => classes.has(k)
        }
      });
    }
    return elements.get(id);
  };
  const observed = { runs: 0, ads: 0, loads: 0, saves: 0 };
  let callbacks, sheet;
  const native = { isTossApp: true, loadFullScreenAd() { observed.loads++; } };
  if (canShow) native.showFullScreenAd = cb => {
    observed.ads++;
    callbacks = cb;
    if (throws) throw new Error('SDK failure');
  };
  runInNewContext(program + '\nAITBridge.openSandboxSheet = recordSheet;', {
    window: { __AIT_NATIVE_BRIDGE__: browser ? undefined : native },
    document: { getElementById: element },
    BGM: { enabled: false },
    SFX: { levelUp() {} },
    saveData,
    recordSheet: config => { sheet = config; },
    unlockAudioOnce() {},
    showToastBanner() {},
    persistSave() { observed.saves++; },
    initRun(demo) {
      assert.equal(demo, false);
      observed.runs++;
      element('gameover-modal').classList.add('hidden');
    }
  });
  return {
    start: () => handlers.get('btn-start-game')(),
    retry: () => handlers.get('btn-retry')(),
    error: e => callbacks.onError(e),
    event: type => callbacks.onEvent({ type }),
    screenHidden: () => element('gameover-modal').classList.contains('hidden'),
    pending: () => element('btn-retry').disabled,
    cancelPreview: () => sheet.onCancel(),
    observed, saveData
  };
}

test('restricted lobby start continues without reward or a repeat ad request', () => {
  const g = setup();
  g.start();
  g.error({ code: 1005 });
  assert.equal(g.observed.runs, 1);
  assert.equal(g.observed.loads, 0);
  assert.equal(g.saveData.energy, 0);
  g.retry();
  assert.equal(g.observed.runs, 2);
  assert.equal(g.observed.ads, 1);
});
test('failed display preserves results until a new game actually starts', () => {
  const g = setup();
  g.retry();
  assert.equal(g.screenHidden(), false);
  assert.equal(g.pending(), true);
  g.retry();
  assert.equal(g.observed.ads, 1);
  g.event('failedToShow');
  g.event('dismissed');
  assert.equal(g.screenHidden(), true);
  assert.equal(g.pending(), false);
  assert.equal(g.observed.runs, 1);
  assert.equal(g.saveData.energy, 0);
});
test('older Android NO_AD allows a run without crediting stamina', () => {
  const g = setup();
  g.retry();
  g.error(new Error('NO_AD'));
  assert.equal(g.observed.runs, 1);
  assert.equal(g.observed.saves, 0);
});
test('native bridge unsupported or throws: recovery starts exactly once', () => {
  for (const options of [{ canShow: false }, { throws: true }]) {
    const g = setup(options);
    g.retry();
    assert.equal(g.observed.runs, 1);
    assert.equal(g.pending(), false);
    assert.equal(g.saveData.energy, 0);
  }
});
test('rewarded completion adds three stamina then spends one, only once', () => {
  const g = setup();
  g.retry();
  g.event('userEarnedReward');
  g.event('dismissed');
  g.event('dismissed');
  assert.equal(g.observed.runs, 1);
  assert.equal(g.saveData.energy, 2);
  assert.equal(g.observed.saves, 1);
});
test('intentional ad cancellation preserves the results and allows retry', () => {
  const g = setup();
  g.retry();
  g.event('dismissed');
  assert.equal(g.screenHidden(), false);
  assert.equal(g.pending(), false);
  assert.equal(g.observed.runs, 0);
  g.retry();
  assert.equal(g.observed.ads, 2);
});
test('positive stamina and VIP avoid the ad and preserve their existing costs', () => {
  for (const options of [{ energy: 1 }, { vipPass: true }]) {
    const g = setup(options);
    g.retry();
    assert.equal(g.observed.runs, 1);
    assert.equal(g.observed.ads, 0);
    assert.equal(g.saveData.energy, 0);
    assert.equal(g.observed.saves, options.vipPass ? 0 : 1);
  }
});
test('web preview cancellation also restores the original screen', () => {
  const g = setup({ browser: true });
  g.retry();
  g.cancelPreview();
  assert.equal(g.screenHidden(), false);
  assert.equal(g.pending(), false);
  assert.equal(g.observed.runs, 0);
});
