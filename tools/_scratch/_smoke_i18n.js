const fs = require('fs');
const vm = require('vm');

function render(lang, ver, hash) {
  const store = { 'seiun-docs-lang': lang, 'seiun-docs-ver': ver };
  const sandbox = { console, localStorage: { getItem: k => store[k] || null, setItem: (k, v) => store[k] = v } };
  sandbox.window = sandbox;
  sandbox.window.addEventListener = () => {};
  sandbox.location = { hash };
  const els = {};
  const el = (id) => els[id] || (els[id] = { id, value: '', innerHTML: '', textContent: '', addEventListener() {}, scrollTop: 0 });
  els.searchBox = el('searchBox');
  els.langSel = el('langSel'); els.langSel.value = lang;
  els.verSel = el('verSel'); els.verSel.value = ver;
  sandbox.document = { getElementById: el, title: '' };
  vm.createContext(sandbox);
  const load = (p) => fs.readFileSync(p, 'utf8');
  vm.runInContext(load('data/api.js'), sandbox);
  vm.runInContext(load('data/i18n.js'), sandbox);
  vm.runInContext(load('js/app.js'), sandbox);
  return { content: els.content.innerHTML, sidebar: els.sidebar.innerHTML };
}

let ok = true;
function check(label, cond) { console.log((cond ? 'PASS' : 'FAIL') + ' - ' + label); if (!cond) ok = false; }
function hasCJK(s) { return /[\u4e00-\u9fff]/.test(s); }

let r = render('zh-CN', 'all', '#cat=achievements');
check('zh achievements page title is Chinese', r.content.includes('成就'));
check('zh achievements desc shows Chinese', hasCJK(r.content));
check('zh achievements still lists unlockAchievement', r.content.includes('unlockAchievement'));
check('zh sidebar shows 成就 category', r.sidebar.includes('成就'));

r = render('zh-CN', 'all', '#cat=script');
check('zh script page has Chinese text', hasCJK(r.content));

r = render('en', 'all', '#cat=script');
check('en script page still English', r.content.includes('runHaxeCode') && !hasCJK(r.content.slice(0, 5000)));

r = render('zh-CN', 'all', '#cat=variables');
check('zh variables shows 屏幕宽度', r.content.includes('屏幕宽度'));
check('zh variables shows controls with 全局', r.content.includes('HScript 全局'));

r = render('zh-CN', 'all', '#cat=callbacks');
check('zh callbacks has Chinese', hasCJK(r.content));

r = render('zh-CN', 'all', '#cat=classes');
check('zh classes has Chinese', hasCJK(r.content));

r = render('zh-TW', 'all', '#cat=achievements');
check('zh-TW falls back to zh content', hasCJK(r.content));

r = render('zh-CN', 'all', '#cat=achievements');
check('zh example note translated (解锁)', r.content.includes('解锁'));
check('zh params translated (成就内部名称)', r.content.includes('成就内部名称'));

r = render('zh-CN', 'all', '#cat=uncategorized');
check('zh FlxColor example note translated (返回红色)', r.content.includes('返回红色'));

r = render('zh-CN', 'all', '#home');
check('zh home has intro Chinese', hasCJK(r.content));

console.log(ok ? '\nALL I18N SMOKE TESTS PASSED' : '\nSOME TESTS FAILED');
process.exit(ok ? 0 : 1);
