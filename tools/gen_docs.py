# -*- coding: utf-8 -*-
"""Generate the SeiunEngine Lua API docs site (data-driven, i18n, version matrix).

Run from the site's tools/ directory:
    python gen_docs.py

Outputs (relative to the site root, one level up):
    data/api.js   - full API catalog with per-version availability
    data/i18n.js  - UI strings (en / zh-CN / zh-TW)
    index.html    - single-page docs app
    js/app.js     - renderer (version filter + search + i18n)
    pages/*.html  - redirect stubs so old links still work
"""

import datetime, json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
sys.path.insert(0, os.path.dirname(__file__))

from desc_callbacks import CALLBACK_DESC
from desc_vars import VAR_DESC, CLASS_DESC
from desc_funcs_a import FUNC_DESC_A
from desc_funcs_b import FUNC_DESC_B
from desc_i18n import PARAM_ZH, NOTE_ZH, CLASS_ZH, CATEGORY_ZH, EXTRA_D_ZH
from desc_seiun import SIG_OVERRIDES, SEIUN_FUNCS, SEIUN_CALLBACKS, SEIUN_CLASSES, CLASS_VERSIONS, SEIUN_ONLY, LUAAPI_METHODS
from desc_online import ONLINE_FUNCS, ONLINE_CALLBACKS

FUNC_DESC = {}
FUNC_DESC.update(FUNC_DESC_A)
FUNC_DESC.update(FUNC_DESC_B)
for _n, _spec in ONLINE_FUNCS.items():
    FUNC_DESC[_n] = _spec['d']
CALLBACK_DESC.update(ONLINE_CALLBACKS)

VERSIONS = ['063', '073', '104', 'seiun']
VER_LABELS = {
    '063': 'Psych 0.6.3',
    '073': 'Psych 0.7.3',
    '104': 'Psych 1.0.4',
    'seiun': 'SeiunEngine',
}

# Load extraction artifacts (kept in tools/_scratch for regeneration)
SCRATCH = os.path.join(os.path.dirname(__file__), '_scratch')
MATRIX = json.load(open(os.path.join(SCRATCH, '_matrix.json'), encoding='utf-8'))
DOCS = json.load(open(os.path.join(SCRATCH, '_docs_entries.json'), encoding='utf-8'))

def merge_docs(entry, name):
    """Attach old-site signature/params/examples when available."""
    d = DOCS.get(name)
    if not d:
        return entry
    if not entry.get('d') and d.get('description'):
        entry['d'] = {'en': d['description'], 'zh': d['description']}
    if not entry.get('sig') and d.get('signature'):
        entry['sig'] = d['signature']
    if not entry.get('ex') and d.get('examples'):
        entry['ex'] = []
        for ex in d['examples']:
            note = ex.get('note', '')
            entry['ex'].append({'code': ex.get('code', ''), 'note': {'en': note, 'zh': NOTE_ZH.get(note, note)}})
    if not entry.get('p') and d.get('params'):
        entry['p'] = []
        for x in d['params']:
            desc = x['desc']
            entry['p'].append({'n': x['name'], 'd': {'en': desc, 'zh': PARAM_ZH.get(desc, desc)}})
    if not entry.get('desc') and d.get('description'):
        entry['desc'] = {'en': d['description'], 'zh': d['description']}
    return entry

def build_functions():
    out = []
    for f in MATRIX['functions']:
        name = f['name']
        v = f['versions']
        # Correct extraction artifacts (commented-out / unavailable registrations)
        VER_OVERRIDES = {
            'getGlobals': {'063': False, '073': False, '104': False, 'seiun': False},
            'getPropertyAdvanced': {'063': False, '073': False, '104': False, 'seiun': False},
            'setPropertyAdvanced': {'063': False, '073': False, '104': False, 'seiun': False},
        }
        if name in VER_OVERRIDES:
            v = VER_OVERRIDES[name]
        if name == 'getGlobals':
            v = {'063': False, '073': False, '104': False, 'seiun': False}
        if name in ('getGlobals', 'getPropertyAdvanced'):
            out.append({
                'name': name, 'v': v, 'cat': 'script',
                'd': {'en': 'Commented out in every engine source; not actually callable.',
                      'zh': '在所有引擎源码中都被注释掉了，实际不可调用。'},
            })
            continue
        if name == 'setPropertyAdvanced':
            out.append({
                'name': name, 'v': v, 'cat': 'script',
                'd': {'en': 'Commented out in every engine source; not actually callable.',
                      'zh': '在所有引擎源码中都被注释掉了，实际不可调用。'},
            })
            continue
        desc = FUNC_DESC.get(name)
        entry = {
            'name': name,
            'v': v,
        }
        if desc:
            entry['d'] = desc
        entry = merge_docs(entry, name)
        out.append(entry)
    # Extra functions documented in the old site but not extracted from source:
    extra = {
        'changeDiscordClientID': {
            'v': {'063': False, '073': True, '104': True, 'seiun': False},
            'd': {'en': 'Changes the Discord client ID.', 'zh': '更换 Discord 客户端 ID。'},
            'cat': 'discord',
            'note': {'en': 'Available in Psych 0.7.3/1.0.4; not implemented in SeiunEngine.', 'zh': 'Psych 0.7.3/1.0.4 有；SeiunEngine 未实现。'},
        },
    }
    for name, e in extra.items():
        found = next((x for x in out if x['name'] == name), None)
        if found is None:
            e['name'] = name
            out.append(merge_docs(e, name))
        else:
            # name already extracted from source: still attach extra metadata
            if e.get('d') and not found.get('d'):
                found['d'] = e['d']
            if e.get('note'):
                found['note'] = e['note']
    for e in out:
        if e['name'] in EXTRA_D_ZH:
            e['d'] = dict(e.get('d') or {})
            e['d']['zh'] = EXTRA_D_ZH[e['name']]
    # SeiunEngine-only extensions (Lua + hscript globals)
    for name, spec in SEIUN_FUNCS.items():
        if any(x['name'] == name for x in out):
            continue
        entry = {
            'name': name,
            'v': dict(spec.get('v', SEIUN_ONLY)),
            'cat': spec.get('cat', 'seiun'),
            'sig': spec['sig'],
            'd': spec['d'],
        }
        if spec.get('ex'):
            entry['ex'] = spec['ex']
        out.append(entry)
    # LuaApi class methods (detailed entries, HScript side)
    for name, spec in LUAAPI_METHODS.items():
        if any(x['name'] == name for x in out):
            continue
        entry = {
            'name': name,
            'v': dict(SEIUN_ONLY),
            'cat': 'luaapi',
            'sig': spec['sig'],
            'd': spec['d'],
        }
        if spec.get('ex'):
            entry['ex'] = spec['ex']
        out.append(entry)
    # Online multiplayer + later SeiunEngine additions: signatures and categories
    # come from desc_online.py, the names themselves from the extracted matrix.
    for e in out:
        spec = ONLINE_FUNCS.get(e['name'])
        if spec:
            e['sig'] = spec['sig']
            e['d'] = dict(spec['d'])
            e['cat'] = spec.get('cat', 'online')
    # Signature overrides / additions for existing entries
    for e in out:
        if e['name'] in SIG_OVERRIDES:
            e['sig'] = SIG_OVERRIDES[e['name']]
    return out

def build_variables():
    out = []
    # Dynamically-registered strum variables (set in a loop in every engine)
    strum_vars = []
    for side in ('Player', 'Opponent'):
        for i in range(4):
            strum_vars.append('default%sStrumX%d' % (side, i))
            strum_vars.append('default%sStrumY%d' % (side, i))
    for v in MATRIX['variables']:
        name = v['name']
        if name in strum_vars:
            continue  # added below with full version coverage
        desc = dict(VAR_DESC.get(name) or {'en': v.get('doc', ''), 'zh': v.get('doc', '')})
        if not desc['en']:
            continue
        if name in EXTRA_D_ZH:
            desc['zh'] = EXTRA_D_ZH[name]
        out.append({'name': name, 'v': v['versions'], 'd': desc})
    all_ver = {'063': True, '073': True, '104': True, 'seiun': True}
    for n in strum_vars:
        desc = VAR_DESC.get(n)
        if desc:
            out.append({'name': n, 'v': dict(all_ver), 'd': desc})
    # classes (HScript globals)
    classes = []
    for name, desc in CLASS_DESC.items():
        desc = dict(desc)
        zh = CLASS_ZH.get(name)
        if zh:
            desc['zh'] = zh
        present = CLASS_VERSIONS.get(name, {'063': False, '073': False, '104': False, 'seiun': False})
        classes.append({'name': name, 'v': dict(present), 'd': desc})
    # SeiunEngine-only classes
    for name, desc in SEIUN_CLASSES.items():
        classes.append({'name': name, 'v': dict(SEIUN_ONLY), 'd': dict(desc)})
    return {'variables': out, 'classes': classes}

def build_callbacks():
    out = []
    for c in MATRIX['callbacks']:
        name = c['name']
        desc = CALLBACK_DESC.get(name)
        if not desc:
            continue
        out.append({'name': name, 'v': c['versions'], 'd': desc})
    # callbacks that exist in SeiunEngine but were not extracted via callOn* patterns
    seiun_extra = {
        'onTimerCompleted': {
            'en': 'Runs when a runTimer timer finishes.',
            'zh': 'runTimer 计时器完成时执行（0.7.3+）。',
            'v': {'063': False, '073': True, '104': True, 'seiun': True},
        },
    }
    for name, desc in seiun_extra.items():
        if not any(x['name'] == name for x in out):
            v = desc.pop('v')
            out.append({'name': name, 'v': v, 'd': desc})
    # Force correct versions for callbacks that SeiunEngine/0.6.3 actually expose
    CB_OVERRIDES = {
        'goodNoteHit': {'063': True, '073': True, '104': True, 'seiun': True},
        'opponentNoteHit': {'063': True, '073': True, '104': True, 'seiun': True},
        'goodNoteHitPre': {'063': False, '073': True, '104': True, 'seiun': True},
        'opponentNoteHitPre': {'063': False, '073': True, '104': True, 'seiun': True},
        'onKeyPressPre': {'063': False, '073': True, '104': True, 'seiun': True},
        'onKeyReleasePre': {'063': False, '073': True, '104': True, 'seiun': True},
        'onEventPushed': {'063': False, '073': True, '104': True, 'seiun': True},
        'preUpdateScore': {'063': False, '073': True, '104': True, 'seiun': True},
        'onTimerCompleted': {'063': False, '073': True, '104': True, 'seiun': True},
    }
    for c in out:
        if c['name'] in CB_OVERRIDES:
            c['v'] = CB_OVERRIDES[c['name']]
    # SeiunEngine-only callbacks (window close animation hooks)
    for name, desc in SEIUN_CALLBACKS.items():
        if any(x['name'] == name for x in out):
            continue
        out.append({'name': name, 'v': dict(SEIUN_ONLY), 'd': desc})
    return out

CATEGORIES = [
    ('playstate', 'PlayState', CATEGORY_ZH['playstate']),
    ('reflection', 'Reflection', CATEGORY_ZH['reflection']),
    ('spritesheet', 'Spritesheet', CATEGORY_ZH['spritesheet']),
    ('flxanimate', 'FlxAnimate', CATEGORY_ZH['flxanimate']),
    ('text', 'Text', CATEGORY_ZH['text']),
    ('sound', 'Sound', CATEGORY_ZH['sound']),
    ('shaders', 'Shaders', CATEGORY_ZH['shaders']),
    ('camera', 'Camera', CATEGORY_ZH['camera']),
    ('input', 'Input', CATEGORY_ZH['input']),
    ('tween', 'Tween', CATEGORY_ZH['tween']),
    ('timer', 'Timer', CATEGORY_ZH['timer']),
    ('character', 'Character', CATEGORY_ZH['character']),
    ('file', 'File I/O', CATEGORY_ZH['file']),
    ('translations', 'Translations', CATEGORY_ZH['translations']),
    ('achievements', 'Achievements', CATEGORY_ZH['achievements']),
    ('substate', 'Substate', CATEGORY_ZH['substate']),
    ('precache', 'Precache', CATEGORY_ZH['precache']),
    ('score', 'Score', CATEGORY_ZH['score']),
    ('savedata', 'Save Data', CATEGORY_ZH['savedata']),
    ('script', 'Script', CATEGORY_ZH['script']),
    ('luaapi', 'LuaApi', CATEGORY_ZH['luaapi']),
    ('seiun', 'Seiun Extensions', CATEGORY_ZH['seiun']),
    ('online', 'Online', CATEGORY_ZH['online']),
    ('discord', 'Discord', CATEGORY_ZH['discord']),
    ('uncategorized', 'Uncategorized', CATEGORY_ZH['uncategorized']),
]

def cat_for(name):
    if name in ('getStateName', 'getSubStateName', 'switchToState', 'switchToModState',
                'openModSubState', 'closeModSubState'):
        return 'substate'
    if name in ('getLanguage', 'loadLanguage'):
        return 'translations'
    if name in ('getMania', 'setMania', 'changeMania', 'setNoteTexture', 'setNoteCharAnim',
                'setNoteColor', 'setModWindowIcon'):
        return 'uncategorized'
    if name == 'changePresence':
        return 'discord'
    docs_cat = None
    for d in DOCS.values():
        if d['name'] == name:
            docs_cat = d['category']
            break
    return docs_cat or 'script'

def main():
    functions = build_functions()
    for f in functions:
        if not f.get('cat'):
            f['cat'] = cat_for(f['name'])
    vars_data = build_variables()
    callbacks = build_callbacks()

    data = {
        'generated': datetime.date.today().isoformat(),
        'engine': 'SeiunEngine',
        'versions': {k: VER_LABELS[k] for k in VERSIONS},
        'categories': [{'id': c[0], 'en': c[1], 'zh': c[2]} for c in CATEGORIES],
        'functions': functions,
        'variables': vars_data['variables'],
        'classes': vars_data['classes'],
        'callbacks': callbacks,
    }

    os.makedirs(os.path.join(ROOT, 'data'), exist_ok=True)
    os.makedirs(os.path.join(ROOT, 'js'), exist_ok=True)
    with open(os.path.join(ROOT, 'data', 'api.js'), 'w', encoding='utf-8') as f:
        f.write('window.API_DATA = ')
        f.write(json.dumps(data, ensure_ascii=False, indent=1))
        f.write(';\n')

    # ---------------- i18n ----------------
    i18n = {
        'en': {
            'title': 'SeiunEngine - Lua Script API',
            'home': 'Home',
            'search': 'Search functions, variables, callbacks...',
            'functions': 'Functions',
            'variables': 'Variables',
            'callbacks': 'Callbacks',
            'classes': 'HScript Classes',
            'version': 'Target Version',
            'all': 'All Versions',
            'available': 'Available in',
            'notInSeiun': 'Not in SeiunEngine',
            'since': 'Since',
            'examples': 'Examples',
            'params': 'Parameters',
            'description': 'Description',
            'noResult': 'No results found.',
            'intro': 'Lua script API reference for SeiunEngine and its Psych Engine compatibility modes (0.6.3 / 0.7.3 / 1.0.4). Use the version selector to filter which API exists in each engine, or "All Versions" to see everything with per-version badges.',
            'funcCount': 'functions',
            'varCount': 'variables',
            'cbCount': 'callbacks',
            'classCount': 'classes',
            'notes': 'Notes',
            'legend': 'Legend',
            'legendText': 'Each entry shows a badge per engine version: green = available, gray = missing. Switch the version dropdown to only show API available in that version.',
            'callbackIntro': 'Callbacks are Lua/HScript functions the engine calls automatically during gameplay.',
            'variableIntro': 'Global variables readable directly in Lua (changing them has no direct game effect).',
            'classIntro': 'Haxe classes exposed as globals to HScript (and usable through runHaxeCode in Lua).',
        },
        'zh-CN': {
            'title': 'SeiunEngine - Lua 脚本 API',
            'home': '首页',
            'search': '搜索函数、变量、回调...',
            'functions': '函数',
            'variables': '变量',
            'callbacks': '回调',
            'classes': 'HScript 类',
            'version': '目标版本',
            'all': '全部版本',
            'available': '可用版本',
            'notInSeiun': 'SeiunEngine 未实现',
            'since': '起始版本',
            'examples': '示例',
            'params': '参数',
            'description': '说明',
            'noResult': '没有找到结果。',
            'intro': 'SeiunEngine 及其 Psych Engine 兼容模式（0.6.3 / 0.7.3 / 1.0.4）的 Lua 脚本 API 参考。用右上角版本下拉框过滤各引擎拥有的 API，或选“全部版本”查看带版本徽标的完整列表。',
            'funcCount': '个函数',
            'varCount': '个变量',
            'cbCount': '个回调',
            'classCount': '个类',
            'notes': '备注',
            'legend': '图例',
            'legendText': '每个条目都会为各引擎版本显示徽标：绿色 = 有，灰色 = 没有。切换版本下拉框可以只显示该版本拥有的 API。',
            'callbackIntro': '回调是引擎在游戏过程中自动调用的 Lua/HScript 函数。',
            'variableIntro': '可在 Lua 中直接读取的全局变量（修改它们不会直接影响游戏）。',
            'classIntro': '暴露给 HScript 的 Haxe 类全局（Lua 里可通过 runHaxeCode 使用）。',
        },
        'zh-TW': {
            'title': 'SeiunEngine - Lua 腳本 API',
            'home': '首頁',
            'search': '搜尋函式、變數、回呼...',
            'functions': '函式',
            'variables': '變數',
            'callbacks': '回呼',
            'classes': 'HScript 類別',
            'version': '目標版本',
            'all': '全部版本',
            'available': '可用版本',
            'notInSeiun': 'SeiunEngine 未實作',
            'since': '起始版本',
            'examples': '範例',
            'params': '參數',
            'description': '說明',
            'noResult': '找不到結果。',
            'intro': 'SeiunEngine 及其 Psych Engine 相容模式（0.6.3 / 0.7.3 / 1.0.4）的 Lua 腳本 API 參考。用右上角版本下拉框篩選各引擎擁有的 API，或選「全部版本」查看帶版本徽標的完整列表。',
            'funcCount': '個函式',
            'varCount': '個變數',
            'cbCount': '個回呼',
            'classCount': '個類別',
            'notes': '備註',
            'legend': '圖例',
            'legendText': '每個條目都會為各引擎版本顯示徽標：綠色 = 有，灰色 = 沒有。切換版本下拉框可只顯示該版本擁有的 API。',
            'callbackIntro': '回呼是引擎在遊戲過程中自動呼叫的 Lua/HScript 函式。',
            'variableIntro': '可在 Lua 中直接讀取的全域變數（修改它們不會直接影響遊戲）。',
            'classIntro': '暴露給 HScript 的 Haxe 類別全域（Lua 可透過 runHaxeCode 使用）。',
        },
    }
    with open(os.path.join(ROOT, 'data', 'i18n.js'), 'w', encoding='utf-8') as f:
        f.write('window.I18N = ')
        f.write(json.dumps(i18n, ensure_ascii=False, indent=1))
        f.write(';\n')

    # ---------------- index.html ----------------
    index_html = '''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SeiunEngine - Lua Script API</title>
  <link rel="stylesheet" href="css/main.css">
  <link rel="stylesheet" href="css/header.css">
  <link rel="stylesheet" href="css/search.css">
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/docs.css">
  <link rel="icon" href="assets/icon.ico" type="image/x-icon">
</head>
<body>
  <div class="sidebar" id="sidebar"></div>
  <div class="topbar">
    <input type="text" id="searchBox" placeholder="Search...">
    <select id="langSel">
      <option value="en">English</option>
      <option value="zh-CN">简体中文</option>
      <option value="zh-TW">繁體中文</option>
    </select>
    <select id="verSel">
      <option value="all">All Versions</option>
      <option value="063">Psych 0.6.3</option>
      <option value="073">Psych 0.7.3</option>
      <option value="104">Psych 1.0.4</option>
      <option value="seiun">SeiunEngine</option>
    </select>
    <div class="themeBox" onclick="switchTheme()">
      <div class="themeDot"></div>
      <div class="themeDot" style="margin-left: 70px"></div>
      <button class="themeBtn" id="themeSelector"></button>
    </div>
  </div>
  <div class="headerbox">
    <div class="header">
      <a href="index.html">
        <img width="64" src="assets/icon.ico" alt="SeiunEngine Logo" draggable="false">
        <div class="headertext" id="headerTitle">SeiunEngine - Lua Script API</div>
      </a>
    </div>
  </div>
  <div class="infobox" id="content"></div>
  <script src="data/api.js"></script>
  <script src="data/i18n.js"></script>
  <script src="js/app.js"></script>
  <script src="js/theme.js"></script>
</body>
</html>
'''
    with open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(index_html)

    # ---------------- app.js ----------------
    app_js = open(os.path.join(os.path.dirname(__file__), 'app_template.js'), encoding='utf-8').read()
    with open(os.path.join(ROOT, 'js', 'app.js'), 'w', encoding='utf-8') as f:
        f.write(app_js)

    # ---------------- redirect stubs for old pages ----------------
    cat_map = {
        'achievements': 'achievements', 'camera': 'camera', 'character': 'character',
        'discord': 'discord', 'file': 'file', 'flxanimate': 'flxanimate', 'input': 'input',
        'playstate': 'playstate', 'precache': 'precache', 'reflection': 'reflection',
        'savedata': 'savedata', 'score': 'score', 'script': 'script', 'shaders': 'shaders',
        'sound': 'sound', 'spritesheet': 'spritesheet', 'substate': 'substate',
        'text': 'text', 'timer': 'timer', 'translations': 'translations',
        'tween': 'tween', 'uncategorized': 'uncategorized', 'variables': 'variables',
        'snippets': 'home',
    }
    pages_dir = os.path.join(ROOT, 'pages')
    os.makedirs(pages_dir, exist_ok=True)
    for old, anchor in cat_map.items():
        with open(os.path.join(pages_dir, old + '.html'), 'w', encoding='utf-8') as f:
            f.write('<!DOCTYPE html><html><head><meta charset="UTF-8">'
                    '<meta http-equiv="refresh" content="0; url=../index.html#cat=%s">'
                    '<title>Redirect</title></head><body>'
                    '<p><a href="../index.html#cat=%s">SeiunEngine - Lua Script API</a></p>'
                    '</body></html>' % (anchor, anchor))

    print('Generated:', len(functions), 'functions,', len(vars_data['variables']),
          'variables,', len(vars_data['classes']), 'classes,', len(callbacks), 'callbacks')

if __name__ == '__main__':
    main()
