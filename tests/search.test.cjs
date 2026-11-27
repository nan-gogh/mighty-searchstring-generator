const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1].replace(/\r\n/g, '\n');
const legacy = fs.readFileSync(path.join(__dirname, 'fixtures', 'legacy-search.txt'), 'utf8').trim();
let now = Date.parse('2026-11-22T12:00:00Z');
class Clock extends Date { static now() { return now; } }
const section = (start, end) => script.slice(script.indexOf(start), script.indexOf(end));
const app = vm.runInNewContext([
  fs.readFileSync(path.join(__dirname, '..', 'game-locales.js'), 'utf8'),
  fs.readFileSync(path.join(__dirname, '..', 'ui-locales.js'), 'utf8'),
  section('const TRANSLATIONS', 'function detectLanguage'),
  section('const MIGHTY_GROUPS', '/* ========================================================================\n   STATE MANAGEMENT'),
  section('function getInfoText', 'function renderPreview'),
  "let currentLang = 'en';",
  '({ generateTemplate, generateFinalString, buildRanges, getInfoText, groups: MIGHTY_GROUPS, setLanguage: lang => currentLang = lang })'
].join('\n'), { Date: Clock });

// Check intended Boolean matching only; this is NOT an emulator of the game's
// parser. The user confirmed equal in-game results for the German compact and
// expanded queries on 2026-11-22. Keep positive regional filters in both languages.
function compile(query) {
  function term(token) {
    if (['!traded','!getauscht'].includes(token)) return p => !p.traded;
    if (/^!\d+$/.test(token)) return p => p.id !== +token.slice(1);
    let match = token.match(/^(?:age|alter)(\d+)-(\d+)$/);
    if (match) return p => p.age >= +match[1] && p.age <= +match[2];
    if (/^(?:cp|wp)1500-$/.test(token)) return p => p.cp >= 1500;
    if (/^\d+-\d+$/.test(token)) { const [min,max] = token.split('-').map(Number); return p => p.id >= min && p.id <= max; }
    if (/^\d+$/.test(token)) return p => p.id === +token;
    if (/^[0-4]\*$/.test(token)) return p => p.stars === +token[0];
    if (['traded','getauscht'].includes(token)) return p => p.traded;
    if (['costume','kostümiert'].includes(token)) return p => p.costume;
    if (['alola','galar','hisui','kalos'].includes(token)) return p => p.region === token;
    if (['xl','xxl'].includes(token)) return p => p.size === token;
    throw Error('Unexpected search token: ' + token);
  }
  const clauses = query.split('&').map(c => c.split(',').map(term));
  return p => clauses.every(clause => clause.some(match => match(p)));
}
const candidate = (id, age, extra = {}) => ({ id, age, cp: 2000, stars: 3, size: 'xl', traded: false, costume: false, region: '', ...extra });
const globalIds = [103,184,212,230,306,330,365,376,380,381,395,462,534,598,612,635,706,715,959,980];
const localIds = [68,131,411,701,784];

test('the full inline browser script parses', () => { new vm.Script(script); });

test('output matches the German compact query confirmed in-game and its English translation', () => {
  const confirmed = fs.readFileSync(path.join(__dirname, 'fixtures', 'compact-de-2026-11-22.txt'), 'utf8').trim();
  app.setLanguage('de');
  assert.equal(app.generateFinalString(),confirmed);
  app.setLanguage('en');
  const english = confirmed.replaceAll('alter','age').replaceAll('wp','cp').replaceAll('getauscht','traded').replaceAll('kostümiert','costume');
  assert.equal(app.generateFinalString(),english);
});

test('compact output uses numeric negation with positive forms and unescaped appraisal stars', () => {
  for (const lang of ['en','de']) {
    app.setLanguage(lang);
    const query = app.generateFinalString();
    const negations = query.split(/[&,]/).filter(token => token.startsWith('!'));
    assert.ok(negations.some(token => /^!\d+$/.test(token)));
    assert.ok(negations.every(token => /^!\d+$/.test(token) || token === (lang === 'de' ? '!getauscht' : '!traded')));
    assert.doesNotMatch(query, /[()\\]/);
    assert.ok(query.includes('3*,4*'));
    assert.ok(query.includes('!706,kalos'));
    assert.ok(query.includes(lang === 'de' ? 'kostümiert' : 'costume'));
  }
  assert.throws(() => compile('!706,!hisui'), /Unexpected search token/);
});

test('only the 25 verified new species are appended, with no duplicates', () => {
  const original = new Set([3,18,38,40,62,76,78,110,130,149,160,210,229,248,282,303,359,405,430,445,452,461,466,473,480,481,482,545,596,604,623,691,697,748,858,862,908]);
  const ids = Array.from(app.groups.flatMap(group => group.ids));
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(ids.filter(id => !original.has(id)).sort((a,b)=>a-b), [...globalIds,...localIds].sort((a,b)=>a-b));
  for (const id of original) assert.ok(ids.includes(id));
});

test('historical Boolean matching is equivalent to the original expression in both languages', () => {
  for (const lang of ['en','de']) {
    app.setLanguage(lang);
    const ranges = app.buildRanges();
    const before = compile(legacy.replaceAll('alter2024', ranges.range24).replaceAll('alter2025', ranges.range25));
    const after = compile(app.generateFinalString());
    const ages = [0,100];
    for (const range of [ranges.range24,ranges.range25]) {
      const [min,max] = range.match(/\d+/g).map(Number);
      ages.push(min-1,min,max,max+1);
    }
    const ids = [...app.groups[0].ids,...app.groups[1].ids,1,25,1000];
    for (const id of ids) for (const age of ages) for (const region of ['', 'alola','galar','hisui'])
      for (const cp of [1499,1500]) for (const traded of [false,true])
        for (const size of ['normal','xl','xxl']) for (const stars of [2,3,4]) {
          const p = candidate(id,age,{region,cp,traded,size,stars});
          assert.equal(after(p),before(p),JSON.stringify({lang,...p}));
        }
  }
});

test('new species match their own windows and reject unrelated dates, forms and filters', () => {
  for (const lang of ['en','de']) {
    app.setLanguage(lang);
    const match = compile(app.generateFinalString());
    for (const id of [...globalIds,...localIds]) {
      const form = { region: id === 103 ? 'alola' : id === 706 ? 'kalos' : '', costume: id === 68 };
      assert.equal(match(candidate(id,15,form)),true,`${lang}: in-person #${id}`);
      assert.equal(match(candidate(id,7,form)),globalIds.includes(id),`${lang}: global #${id}`);
      for (const age of [0,4,10,12,17,100,371,729]) assert.equal(match(candidate(id,age,form)),false,`date #${id}: ${age}`);
      for (const extra of [{cp:1499},{traded:true},{size:'normal'},{stars:2}]) assert.equal(match(candidate(id,15,{...form,...extra})),false);
    }
    assert.equal(match(candidate(103,7)),false);
    assert.equal(match(candidate(706,7,{region:'hisui'})),false);
    assert.equal(match(candidate(68,15)),false);
    for (const id of [483,484,705,884]) assert.equal(match(candidate(id,15)),false);
  }
});

test('both event windows use rolling age ranges and advance across UTC midnight', () => {
  app.setLanguage('en');
  try {
    now = Date.parse('2026-11-22T23:59:58Z');
    assert.equal(app.buildRanges().range26,'age6-8');
    assert.equal(app.buildRanges().range26InPerson,'age13-16');
    now = Date.parse('2026-11-23T00:00:01Z');
    assert.equal(app.buildRanges().range26,'age7-9');
    assert.equal(app.buildRanges().range26InPerson,'age14-17');
    const match = compile(app.generateFinalString());
    for (const age of [7,9,14,17]) assert.equal(match(candidate(212,age)),true);
    for (const age of [6,10,13,18]) assert.equal(match(candidate(212,age)),false);
  } finally { now = Date.parse('2026-11-22T12:00:00Z'); }
});

test('German and English info include every addition and separate event dates', () => {
  for (const lang of ['de','en']) {
    app.setLanguage(lang);
    const info = app.getInfoText();
    assert.ok(!info.includes('undefined'));
    for (const id of [...globalIds,...localIds]) assert.equal(info.split('#' + String(id).padStart(3,'0') + ' ').length-1,1);
    assert.ok(info.includes('2026'));
    assert.ok(info.includes('!103,alola'));
    assert.ok(info.includes(lang === 'de' ? 'dieselbe Sprache' : 'same language'));
    assert.ok(info.includes(lang === 'de' ? 'Konjunktive Normalform' : 'Conjunctive Normal Form'));
    assert.ok(info.includes('Sendai'));
    assert.ok(info.includes(app.buildRanges().range26));
    assert.ok(info.includes(app.buildRanges().range26InPerson));
  }
});
