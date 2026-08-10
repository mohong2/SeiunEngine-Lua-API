const fs = require('fs');
const vm = require('vm');

function render(lang, ver, hash) {
  const store = { 'seiun-docs-lang': lang, 'seiun-docs-ver': ver };
  const sandbox = { console, localStorage: { getItem: (k) => store[k] || null, setItem: (k, v) => store[k] = v } };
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
const check = (l, c) => { console.log((c ? 'PASS' : 'FAIL') + ' - ' + l); if (!c) ok = false; };

let r = render('zh-CN', 'all', '#cat=script');
check('zh sidebar shows LuaApi category', r.sidebar.includes('LuaApi'));
check('zh sidebar shows Seiun 扩展', r.sidebar.includes('Seiun 扩展'));
check('zh sidebar links #cat=luaapi', r.sidebar.includes('#cat=luaapi'));
check('zh sidebar links #cat=seiun', r.sidebar.includes('#cat=seiun'));

r = render('en', 'all', '#cat=luaapi');
check('en luaapi page title LuaApi', r.content.includes('<h1>LuaApi</h1>'));
r = render('en', 'all', '#cat=seiun');
check('en seiun page title Seiun Extensions', r.content.includes('Seiun Extensions'));

console.log(ok ? 'ALL SIDEBAR TESTS PASSED' : 'FAILED');
process.exit(ok ? 0 : 1);
