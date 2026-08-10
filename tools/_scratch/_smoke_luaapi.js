const fs = require('fs');
const vm = require('vm');

function render(lang, ver, hash, query) {
  const store = { 'seiun-docs-lang': lang, 'seiun-docs-ver': ver };
  const sandbox = { console, localStorage: { getItem: (k) => store[k] || null, setItem: (k, v) => store[k] = v } };
  sandbox.window = sandbox;
  sandbox.window.addEventListener = () => {};
  sandbox.location = { hash };
  const els = {};
  const el = (id) => els[id] || (els[id] = { id, value: '', innerHTML: '', textContent: '', addEventListener() {}, scrollTop: 0 });
  els.searchBox = el('searchBox'); els.searchBox.value = query || '';
  els.langSel = el('langSel'); els.langSel.value = lang;
  els.verSel = el('verSel'); els.verSel.value = ver;
  sandbox.document = { getElementById: el, title: '' };
  vm.createContext(sandbox);
  const load = (p) => fs.readFileSync(p, 'utf8');
  vm.runInContext(load('data/api.js'), sandbox);
  vm.runInContext(load('data/i18n.js'), sandbox);
  vm.runInContext(load('js/app.js'), sandbox);
  return els.content.innerHTML;
}

let ok = true;
function check(label, cond) { console.log((cond ? 'PASS' : 'FAIL') + ' - ' + label); if (!cond) ok = false; }

// LuaApi methods render in the dedicated category
let c = render('zh-CN', 'all', '#cat=luaapi');
check('LuaApi.addLuaFunction renders', c.includes('id="f-LuaApi.addLuaFunction"'));
check('LuaApi.overrideLuaFunction renders', c.includes('id="f-LuaApi.overrideLuaFunction"'));
check('LuaApi.clearAll renders', c.includes('id="f-LuaApi.clearAll"'));
check('LuaApi.addLuaFunction has full signature', c.includes('LuaApi.addLuaFunction(functionName:String, func:Dynamic, overrideExisting:Bool = false):Bool'));
check('LuaApi.addLuaFunction has Chinese desc', c.includes('新增一个所有活跃 Lua 实例均可调用的全局 Lua 函数'));
check('LuaApi.overrideLuaFunction shows example', c.includes('original(variable, allowMaps)'));
check('luaapi page shows 18 funcs', c.includes('18 '));

// search by method name finds the LuaApi entry (substring match)
c = render('zh-CN', 'all', '#cat=luaapi', 'clearAll');
check('search clearAll finds LuaApi.clearAll', c.includes('LuaApi.clearAll'));

// require/import examples render
c = render('zh-CN', 'all', '#cat=seiun', 'require');
check('require example mathlib renders', c.includes('mathlib.double(21)'));
c = render('zh-CN', 'all', '#cat=seiun', 'import');
check('import example utils renders', c.includes('utils_loaded'));
check('import shows error message note', c.includes('import: file not found'));

// Seiun extensions page contains the hscript bridge
c = render('en', 'all', '#cat=seiun');
check('seiun page shows overrideLuaFunction', c.includes('overrideLuaFunction'));
check('seiun page shows require', c.includes('id="f-require"'));
check('seiun page shows 21 funcs', c.includes('21 '));

// script category no longer contains LuaApi methods
c = render('zh-CN', 'all', '#cat=script');
check('script category excludes LuaApi methods', !c.includes('LuaApi.addLuaFunction'));

// classes page still has LuaApi overview
c = render('en', 'all', '#cat=classes');
check('LuaApi class overview still renders', c.includes('id="f-LuaApi"'));

console.log(ok ? '\nALL LUAAPI SMOKE TESTS PASSED' : '\nSOME TESTS FAILED');
process.exit(ok ? 0 : 1);
