const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const script = read('index.html').match(/<script>([\s\S]*?)<\/script>/)[1].replace(/\r\n/g, '\n');
const section = (a,b) => script.slice(script.indexOf(a),script.indexOf(b));
const source = [read('game-locales.js'),read('ui-locales.js'),
  section('const TRANSLATIONS','function detectLanguage'),
  section('function detectLanguage','let extrasTab'),
  section('const MIGHTY_GROUPS','/* ========================================================================\n   STATE MANAGEMENT'),
  section('function getInfoText','function renderPreview'),
  "let currentLang = 'en';",
  '({locales: GAME_LOCALES, meta: LOCALE_META, translations: TRANSLATIONS, resolveLocale, detectLanguage, generateFinalString, getInfoText, groups: MIGHTY_GROUPS, setLanguage: lang => currentLang = lang})'
].join('\n');
const navigator = { languages: ['en-US'] };
let saved;
let blocked = false;
const app = vm.runInNewContext(source, { navigator, localStorage: { getItem() { if(blocked) throw Error('blocked'); return saved; } } });

test('all 14 locales have complete UI, game vocabulary and roster names', () => {
  assert.equal(Object.keys(app.meta).length,14);
  const required = Object.keys(app.translations.en.infoText);
  for(const locale of Object.keys(app.meta)) {
    const ui = app.translations[locale];
    assert.ok(ui && app.locales[locale],locale);
    for(const key of ['extras','language']) assert.ok(app.meta[locale][key],`${locale}: ${key}`);
    for(const key of required) assert.ok(ui.infoText[key],`${locale}: ${key}`);
    for(const key of ['title','pageTitle','infoBtn','backBtn','copySuccess','copyError']) assert.ok(ui[key],`${locale}: ${key}`);
    for(const group of app.groups) for(const id of group.ids) assert.ok(ui.infoText.pokemon[String(id).padStart(3,'0')],`${locale}: #${id}`);
    app.setLanguage(locale);
    const info = app.getInfoText();
    assert.ok(!info.includes('undefined'),locale);
    for(const group of app.groups) for(const id of group.ids) assert.ok(info.includes('#'+String(id).padStart(3,'0')+' '),`${locale}: info #${id}`);
  }
});

test('Info uses the correct species and localized form and costume names', () => {
  const variants = ['038', '068', '078', '103', '110'];
  for(const [locale, { pokemon }] of Object.entries(app.locales)) {
    const display = app.translations[locale].infoText.pokemon;
    for(const [id, name] of Object.entries(pokemon)) {
      if(variants.includes(id)) {
        assert.ok(display[id].includes(name), `${locale}: #${id} should retain the species name`);
        assert.notEqual(display[id], name, `${locale}: #${id} needs a form or costume label`);
      } else {
        assert.equal(display[id], name, `${locale}: #${id}`);
      }
    }
  }
  assert.equal(app.translations.en.infoText.pokemon['452'], 'Drapion');
  assert.equal(app.translations.de.infoText.pokemon['452'], 'Piondragi');
  assert.equal(app.translations.de.infoText.pokemon['623'], 'Golgantes');
  assert.equal(app.translations.de.infoText.pokemon['078'], 'Galar-Gallopa');
  assert.equal(app.translations.es.infoText.pokemon['068'], 'Machamp con chaqueta moderna');
  assert.equal(app.translations['es-419'].infoText.pokemon['068'], 'Machamp con chamarra moderna');
});

test('localized queries preserve every English clause after exact token translation', () => {
  app.setLanguage('en');
  const expected = app.generateFinalString();
  const canonical = app.locales.en.search;
  for(const locale of Object.keys(app.meta)) {
    app.setLanguage(locale);
    const terms = app.locales[locale].search;
    const query = app.generateFinalString();
    const normalized = query.split('&').map(clause => clause.split(',').map(token => {
      if(token.startsWith(terms.age) && /^\d+-\d+$/.test(token.slice(terms.age.length))) return 'age'+token.slice(terms.age.length);
      if(token === terms.cp+'1500-') return 'cp1500-';
      if(token === '!'+terms.traded) return '!traded';
      const key = Object.keys(terms).find(key => terms[key] === token);
      return key ? canonical[key] : token;
    }).join(',')).join('&');
    assert.equal(normalized,expected,locale);
    assert.ok(!/[()\\]/.test(query),locale);
  }
  app.setLanguage('hi');
  assert.ok(app.generateFinalString().includes('&!ट्रेड किये गए&'));
  app.setLanguage('ja');
  assert.ok(app.generateFinalString().includes('&!103,あろーら&'));
  app.setLanguage('tr');
  assert.ok(app.generateFinalString().includes('&dg1500-&!takaslanan&'));
});

test('regional preferences and blocked storage resolve predictably', () => {
  for(const [tag, expected] of [['es-ES','es'],['es-MX','es-419'],['es-AR','es-419'],['pt-PT','pt-BR'],['zh-TW','zh-Hant'],['zh-Hant-HK','zh-Hant'],['zh-CN',null],['ja-JP','ja'],['in-ID',null],['DE_de','de']]) assert.equal(app.resolveLocale(tag),expected,tag);
  saved = 'de'; navigator.languages = ['ja-JP']; assert.equal(app.detectLanguage(),'de');
  saved = 'not-a-locale'; navigator.languages = ['ru-RU','fr-CA']; assert.equal(app.detectLanguage(),'fr');
  blocked = true; navigator.languages = ['hi-IN']; assert.equal(app.detectLanguage(),'hi');
  navigator.languages = ['ru-RU']; assert.equal(app.detectLanguage(),'en');
  blocked = false; saved = undefined;
});

test('every shipped JavaScript file parses without a build step', () => {
  for(const file of ['game-locales.js','ui-locales.js']) assert.doesNotThrow(()=>new vm.Script(read(file)));
});
