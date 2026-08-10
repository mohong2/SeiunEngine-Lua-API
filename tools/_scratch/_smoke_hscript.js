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
  return els.content.innerHTML;
}

let ok = true;
function check(label, cond) { console.log((cond ? 'PASS' : 'FAIL') + ' - ' + label); if (!cond) ok = false; }
function hasCJK(s) { return /[\u4e00-\u9fff]/.test(s); }

// HScript classes page (all versions)
let c = render('en', 'all', '#cat=classes');
check('classes page shows LuaApi', c.includes('LuaApi'));
check('classes page shows ModState', c.includes('ModState'));
check('classes page shows HScript class', c.includes('id="f-HScript"'));
check('classes page shows 83 classes count', c.includes('83 '));

// LuaApi description lists its methods
const apiEntry = c.match(/<div class="docsentry" id="f-LuaApi">([\s\S]*?)<\/div><hr>/);
check('LuaApi entry lists addLuaFunction', apiEntry && apiEntry[1].includes('addLuaFunction'));
check('LuaApi entry lists overrideLuaFunction', apiEntry && apiEntry[1].includes('overrideLuaFunction'));
check('LuaApi entry lists clearAll', apiEntry && apiEntry[1].includes('clearAll'));

// version flags: 0.6.3 filter hides ALL classes (no hscript in 0.6.3)
c = render('en', '063', '#cat=classes');
check('063 filter hides classes (no hscript)', !c.includes('docsentry'));

// 1.0.4 filter shows classes
c = render('en', '104', '#cat=classes');
check('104 filter shows FlxG class', c.includes('id="f-FlxG"'));

// seiun filter shows SeiunEngine-only classes
c = render('en', 'seiun', '#cat=classes');
check('seiun filter shows LuaApi', c.includes('id="f-LuaApi"'));
check('seiun filter shows SeiunOverlay', c.includes('id="f-SeiunOverlay"'));
check('seiun filter hides ErrorHandledRuntimeShader', !c.includes('ErrorHandledRuntimeShader'));

// script page: regular Lua functions still there
c = render('zh-CN', 'all', '#cat=script');
check('script page shows runHaxeCode', c.includes('runHaxeCode'));
check('script page shows setVar', c.includes('setVar'));
check('script page Chinese', hasCJK(c));

// seiun extensions page: require/import + hscript bridge
c = render('zh-CN', 'all', '#cat=seiun');
check('seiun page shows require', c.includes('id="f-require"'));
check('seiun page shows import', c.includes('id="f-import"'));
check('seiun page shows overrideFunction', c.includes('overrideFunction'));
check('seiun page shows overrideLuaFunction', c.includes('overrideLuaFunction'));
check('seiun page shows createGlobalCallback', c.includes('createGlobalCallback'));

// substate page: switchToModState signature
c = render('en', 'all', '#cat=substate');
check('switchToModState has signature', c.includes('switchToModState(stateName:String, ?data:Dynamic = null):Bool'));
check('insertToCustomSubstate is Bool', c.includes('insertToCustomSubstate(tag:String, ?pos:Int = -1):Bool'));

// callbacks page: close animation hooks
c = render('en', 'all', '#cat=callbacks');
check('callbacks page shows onCloseAnimStart', c.includes('onCloseAnimStart'));
check('callbacks page shows onCloseAnimUpdate', c.includes('onCloseAnimUpdate'));
check('callbacks page shows onCloseAnimEnd', c.includes('onCloseAnimEnd'));

// uncategorized: mania functions now have signatures
c = render('en', 'all', '#cat=uncategorized');
check('setMania has signature', c.includes('setMania(k:Int, ?skipTween:Dynamic = false, ?animStyle:Dynamic = null):Bool'));
check('setNoteColor has signature', c.includes('setNoteColor(noteIndex:Int, hue:Float, sat:Float, brt:Float):Bool'));

console.log(ok ? '\nALL HSCRIPT SMOKE TESTS PASSED' : '\nSOME TESTS FAILED');
process.exit(ok ? 0 : 1);
