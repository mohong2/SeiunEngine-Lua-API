# -*- coding: utf-8 -*-
"""SeiunEngine-specific API data: Lua extensions, hscript bridge, LuaApi class,
close-animation callbacks, and the authoritative HScript class version matrix.

All data here was verified against:
- source/script/hscript/HScript.hx  (hscript globals + function management)
- source/script/hscript/LuaApi.hx   (hscript <-> Lua bridge class)
- source/script/lua/FunkinLua.hx    (Lua-side registrations)
- ../0.7.3source/psychlua/HScript.hx, ../104 source/psychlua/HScript.hx
- Modding.md                        (SeiunEngine scripting extensions)
"""

# ---- signature overrides / additions for entries already in the catalog ----
SIG_OVERRIDES = {
    "insertToCustomSubstate": "insertToCustomSubstate(tag:String, ?pos:Int = -1):Bool",
    "switchToModState": "switchToModState(stateName:String, ?data:Dynamic = null):Bool",
    "openModSubState": "openModSubState(stateName:String, ?data:Dynamic = null):Bool",
    "closeModSubState": "closeModSubState():Bool",
    "getStateName": "getStateName():String",
    "getSubStateName": "getSubStateName():String",
    "switchToState": "switchToState(stateName:String):Bool",
    "setHaxeVar": "setHaxeVar(varName:String, value:Dynamic):Void",
    "getHaxeVar": "getHaxeVar(varName:String):Dynamic",
    "getMania": "getMania():Int",
    "setMania": "setMania(k:Int, ?skipTween:Dynamic = false, ?animStyle:Dynamic = null):Bool",
    "changeMania": "changeMania(k:Int, ?skipTween:Dynamic = false, ?animStyle:Dynamic = null):Bool",
    "setNoteTexture": "setNoteTexture(noteIndex:Int, texture:String):Bool",
    "setNoteCharAnim": "setNoteCharAnim(noteIndex:Int, anim:String):Bool",
    "setNoteColor": "setNoteColor(noteIndex:Int, hue:Float, sat:Float, brt:Float):Bool",
    "setModWindowIcon": "setModWindowIcon(?modFolder:String):Void",
    "loadLanguage": "loadLanguage(?lang:String):Dynamic",
    "getLanguage": "getLanguage(key:String, ?defaultText:String):Dynamic",
    "closeCustomSubstate": "closeCustomSubstate():Void",
}

# ---- new functions (SeiunEngine only unless noted) ----
# 'cat' is assigned by cat_for(); entries below use cat for script-category items.
SEIUN_FUNCS = {
    # ---- Lua: module loading ----
    "require": {
        "sig": "require(moduleName:String):Dynamic",
        "cat": "seiun",
        "d": {
            "en": "Standard Lua require() with SeiunEngine module search roots. Modules run once and are cached (package.loaded semantics). Search order: current script folder, active mod lua/scripts, global mods, mods/lua+scripts, built-in assets/lua+scripts. Module names convert '.' to '/', trying ?.lua and ?/init.lua. Names containing '..' are blocked.",
            "zh": "标准 Lua require()，带 SeiunEngine 模块搜索链。模块只执行一次并缓存（package.loaded 语义）。搜索顺序：当前脚本目录 → 当前模组 lua/scripts → 全局模组 → mods/lua+scripts → 内置 assets/lua+scripts。模块名把 . 转 /，尝试 ?.lua 与 ?/init.lua；含 .. 的模块名会被拦截。",
        },
        "ex": [
            {
                "code": "-- mods/<你的模组>/lua/mathlib.lua\nlocal M = {}\nM.double = function(x) return x * 2 end\nreturn M",
                "note": {"en": "Module file. Use require() to load it once.", "zh": "模块文件。用 require() 加载，只执行一次。"},
            },
            {
                "code": "local mathlib = require(\"mathlib\")  -- 也支持 require(\"sub.folder.mod\")\ntrace(mathlib.double(21))            -- 42",
                "note": {"en": "Loads mods/<your-mod>/lua/mathlib.lua and caches it.", "zh": "加载 mods/<你的模组>/lua/mathlib.lua 并缓存。"},
            },
        ],
    },
    "import": {
        "sig": "import(path:String):Dynamic",
        "cat": "seiun",
        "d": {
            "en": "SeiunEngine include-style loader: runs the target file immediately on every call (no cache), returning its return values. Paths ending in .lua, absolute paths or paths with / or \\ are resolved as files (../ relative to the script folder is allowed); bare module names resolve like require. Error: 'import: file not found: <path>'.",
            "zh": "SeiunEngine 的 include 式加载：每次调用立即重新执行目标文件（不缓存），返回文件返回值。以 .lua 结尾、绝对路径或含 / \\ 的按文件路径解析（允许相对脚本目录的 ../）；纯模块名按 require 规则解析。找不到时报错：import: file not found: <路径>。",
        },
        "ex": [
            {
                "code": "-- lib/utils.lua\nutils_loaded = (utils_loaded or 0) + 1\nreturn { loadedCount = utils_loaded }",
                "note": {"en": "Included file: runs again every time it is imported.", "zh": "被导入的文件：每次 import 都会重新执行。"},
            },
            {
                "code": "local u = import(\"lib/utils.lua\")   -- 或 import(\"lib.utils\")\ntrace(u.loadedCount)                -- 每次 import 都会 +1（不缓存）",
                "note": {"en": "import() re-runs the file on every call, unlike require().", "zh": "与 require() 不同，import() 每次调用都会重新执行文件。"},
            },
        ],
    },
    # ---- HScript function management (hscript globals) ----
    "overrideFunction": {
        "sig": "overrideFunction(name:String, fn:Dynamic, ?syncToLua:Bool = false):Bool",
        "cat": "seiun",
        "d": {
            "en": "HScript: overrides an existing hscript function (engine presets like keyJustPressed/getProperty included). The original is backed up and restored by restoreFunction(). syncToLua=true also pushes the override to the Lua side.",
            "zh": "HScript 全局：覆盖已存在的 hscript 函数（含 keyJustPressed/getProperty 等引擎预设），原函数自动备份，可用 restoreFunction() 恢复。syncToLua=true 时同步覆盖到 Lua 侧。",
        },
    },
    "renameFunction": {
        "sig": "renameFunction(name:String, newName:String, ?removeOld:Bool = false):Bool",
        "cat": "seiun",
        "d": {
            "en": "HScript: copies the function at name to newName. removeOld=true removes the old name (avoid for callbacks the engine calls itself).",
            "zh": "HScript 全局：把 name 指向的函数复制到 newName。removeOld=true 时移除旧名字（引擎自己会调用的回调不建议移除）。",
        },
    },
    "restoreFunction": {
        "sig": "restoreFunction(name:String):Bool",
        "cat": "seiun",
        "d": {
            "en": "HScript: restores an overridden function to its pre-override state.",
            "zh": "HScript 全局：把被覆盖的函数恢复到覆盖前的状态。",
        },
    },
    "getFunction": {
        "sig": "getFunction(name:String):Dynamic",
        "cat": "seiun",
        "d": {
            "en": "HScript: returns a callable handle for a function (or any value) by name.",
            "zh": "HScript 全局：按名字返回可调用的函数句柄（或任意值）。",
        },
    },
    "functionNames": {
        "sig": "functionNames():Array<String>",
        "cat": "seiun",
        "d": {
            "en": "HScript: lists all variable/function names in the current hscript environment.",
            "zh": "HScript 全局：列出当前 hscript 环境里的全部变量/函数名。",
        },
    },
    # ---- hscript -> Lua bridge (hscript globals) ----
    "callLuaFunction": {
        "sig": "callLuaFunction(name:String, ?args:Array<Dynamic> = null):Dynamic",
        "cat": "seiun",
        "d": {
            "en": "HScript: calls a Lua global function on the first active Lua instance that has it. Tables come back as Haxe objects/arrays, functions as callable handles.",
            "zh": "HScript 全局：在第一个存在该函数的活跃 Lua 实例上调用 Lua 全局函数。表会转成 Haxe 对象/数组，函数转成可调用句柄。",
        },
    },
    "setLuaVariable": {
        "sig": "setLuaVariable(name:String, value:Dynamic):Bool",
        "cat": "seiun",
        "d": {
            "en": "HScript: sets a global variable on every active Lua instance. Returns true if at least one instance was written.",
            "zh": "HScript 全局：在所有活跃 Lua 实例上设置全局变量。至少写入一个实例时返回 true。",
        },
    },
    "getLuaVariable": {
        "sig": "getLuaVariable(name:String):Dynamic",
        "cat": "seiun",
        "d": {
            "en": "HScript: reads a global variable from the first active Lua instance.",
            "zh": "HScript 全局：从第一个活跃 Lua 实例读取全局变量。",
        },
    },
    "renameLuaFunction": {
        "sig": "renameLuaFunction(oldName:String, newName:String, ?removeOld:Bool = false):Bool",
        "cat": "seiun",
        "d": {
            "en": "HScript: copies a Lua global function from oldName to newName on all active instances. removeOld=true removes the old name.",
            "zh": "HScript 全局：在所有活跃 Lua 实例上把 oldName 函数复制到 newName。removeOld=true 时移除旧名字。",
        },
    },
    "addLuaFunction": {
        "sig": "addLuaFunction(name:String, fn:Dynamic, ?overrideExisting:Bool = false):Bool",
        "cat": "seiun",
        "d": {
            "en": "HScript: registers a new global Lua function callable from every active Lua instance. If the name exists, overrideExisting=true is required (or use overrideLuaFunction).",
            "zh": "HScript 全局：新增一个所有活跃 Lua 实例均可调用的全局 Lua 函数。名字已存在时需要 overrideExisting=true（或用 overrideLuaFunction）。",
        },
    },
    "overrideLuaFunction": {
        "sig": "overrideLuaFunction(name:String, wrapper:Dynamic):Bool",
        "cat": "seiun",
        "d": {
            "en": "HScript: overrides a Lua function. The wrapper's first argument is a callable proxy of the original; for engine callbacks the proxy calls the Haxe closure directly (no infinite recursion), for Lua-defined functions it calls the Lua original.",
            "zh": "HScript 全局：覆盖 Lua 函数。wrapper 的第一个参数是原函数代理：引擎回调直接调用 Haxe 闭包（不死循环），Lua 定义的函数调用原 Lua 函数。",
        },
    },
    "restoreLuaFunction": {
        "sig": "restoreLuaFunction(name:String):Bool",
        "cat": "seiun",
        "d": {
            "en": "HScript: restores an overridden Lua function. Engine callbacks are restored as Haxe closures; Lua-defined functions are written back per state.",
            "zh": "HScript 全局：恢复被覆盖的 Lua 函数。引擎回调还原为 Haxe 闭包，Lua 定义的函数逐 state 写回。",
        },
    },
    "removeLuaFunction": {
        "sig": "removeLuaFunction(name:String):Bool",
        "cat": "seiun",
        "d": {
            "en": "HScript: removes a custom Lua function. If it was an override it restores the original, otherwise it sets it to nil.",
            "zh": "HScript 全局：移除自定义 Lua 函数。若是覆盖函数则恢复原函数，否则置 nil。",
        },
    },
    "luaFunctionExists": {
        "sig": "luaFunctionExists(name:String):Bool",
        "cat": "seiun",
        "d": {
            "en": "HScript: checks whether a callable Lua global function exists (engine callbacks and Lua-defined functions included).",
            "zh": "HScript 全局：检查某个名字当前是否存在可调用的 Lua 全局函数（含引擎回调与 Lua 脚本定义的函数）。",
        },
    },
    # ---- other hscript globals ----
    "runLuaCode": {
        "sig": "runLuaCode(code:String):Dynamic",
        "cat": "seiun",
        "d": {
            "en": "HScript: runs a Lua chunk in a fresh Lua state and returns its last string value.",
            "zh": "HScript 全局：在全新的 Lua state 中运行一段 Lua 代码，返回最后结果的字符串。",
        },
    },
    "getState": {
        "sig": "getState():Dynamic",
        "cat": "seiun",
        "d": {
            "en": "HScript: returns the current MusicBeatState/FlxG.state.",
            "zh": "HScript 全局：返回当前 MusicBeatState/FlxG.state。",
        },
    },
    "importScript": {
        "sig": "importScript(path:String):Dynamic",
        "cat": "seiun",
        "d": {
            "en": "HScript: loads and executes another hscript file (hx/hscript/hsc/hxs) once; repeats are ignored. Relative paths resolve against the current script folder.",
            "zh": "HScript 全局：加载并执行另一个 hscript 文件（hx/hscript/hsc/hxs），每个路径只执行一次。相对路径基于当前脚本目录解析。",
        },
    },
    "createCallback": {
        "sig": "createCallback(name:String, func:Dynamic, ?funk:FunkinLua = null):Void",
        "v": {'063': False, '073': True, '104': True, 'seiun': True},
        "cat": "seiun",
        "d": {
            "en": "HScript: registers a local callback on the owning Lua script (or the script passed as funk).",
            "zh": "HScript 全局：在所属 Lua 脚本（或 funk 指定的脚本）上注册本地回调。",
        },
    },
    "createGlobalCallback": {
        "sig": "createGlobalCallback(name:String, func:Dynamic):Void",
        "v": {'063': False, '073': True, '104': True, 'seiun': True},
        "cat": "seiun",
        "d": {
            "en": "HScript: registers a callback on every active Lua script.",
            "zh": "HScript 全局：在所有活跃 Lua 脚本上注册回调。",
        },
    },
}

# ---- SeiunEngine-only callbacks (window close animation hooks) ----
SEIUN_CALLBACKS = {
    "onCloseAnimStart": {
        "en": "Runs when the window close animation starts (Windows). Args: style, speed. Return a different style name (\"squeeze\", \"zoom\", \"drop\", \"slide\", \"off\") or {style, duration} to also change the total duration.",
        "zh": "窗口关闭动画开始时执行（仅 Windows）。参数：style、speed。可返回其他样式名（\"squeeze\"、\"zoom\"、\"drop\"、\"slide\"、\"off\"）或 {style, duration} 同时改总时长。",
    },
    "onCloseAnimUpdate": {
        "en": "Runs every frame during the window close animation (Windows). Args: progress (0→1), style, speed. Return {x, y, width, height} to take full control of the window position/size.",
        "zh": "窗口关闭动画期间每帧执行（仅 Windows）。参数：progress（0→1）、style、speed。返回 {x, y, width, height} 可完全接管窗口位置/大小。",
    },
    "onCloseAnimEnd": {
        "en": "Runs right before the window actually closes (Windows). Args: style.",
        "zh": "窗口真正关闭前执行（仅 Windows）。参数：style。",
    },
}

# ---- new HScript class globals (SeiunEngine only unless noted) ----
SEIUN_CLASSES = {
    "LuaApi": {
        "en": "script.hscript.LuaApi — hscript↔Lua bridge. Methods: initialize(), addLuaFunction(name, fn, ?overrideExisting), overrideLuaFunction(name, wrapper), callLuaFunction(name, ?args), setLuaVariable(name, value), getLuaVariable(name), renameLuaFunction(old, new, ?removeOld), restoreLuaFunction(name), removeLuaFunction(name), luaFunctionExists(name), getLuaFunction(name), getCustomFunctions(), getOverriddenFunctions(), getOriginalFunction(name), batchOverrideLuaFunctions(map), batchAddLuaFunctions(map, ?overrideExisting), restoreAllLuaFunctions(), clearAll().",
        "zh": "script.hscript.LuaApi — hscript↔Lua 桥接类。方法：initialize()、addLuaFunction(name, fn, ?overrideExisting)、overrideLuaFunction(name, wrapper)、callLuaFunction(name, ?args)、setLuaVariable(name, value)、getLuaVariable(name)、renameLuaFunction(old, new, ?removeOld)、restoreLuaFunction(name)、removeLuaFunction(name)、luaFunctionExists(name)、getLuaFunction(name)、getCustomFunctions()、getOverriddenFunctions()、getOriginalFunction(name)、batchOverrideLuaFunctions(map)、batchAddLuaFunctions(map, ?overrideExisting)、restoreAllLuaFunctions()、clearAll()。",
    },
    "LuaUtils": {"en": "psychlua.LuaUtils (Lua helpers).", "zh": "psychlua.LuaUtils（Lua 工具类）。"},
    "FunkinLua": {"en": "script.lua.FunkinLua — the Lua script instance class.", "zh": "script.lua.FunkinLua — Lua 脚本实例类。"},
    "ModState": {"en": "states.ModState — script-file-driven state (loads data/states/<name>.lua or hscript).", "zh": "states.ModState — 脚本文件驱动的状态（加载 data/states/<name>.lua 或 hscript）。"},
    "ModSubState": {"en": "substates.ModSubState — script-file-driven substate.", "zh": "substates.ModSubState — 脚本文件驱动的子状态。"},
    "MusicBeatState": {"en": "backend.MusicBeatState — base class for all states.", "zh": "backend.MusicBeatState — 所有状态的基础类。"},
    "MusicBeatSubstate": {"en": "backend.MusicBeatSubstate — base class for all substates.", "zh": "backend.MusicBeatSubstate — 所有子状态的基础类。"},
    "HScript": {"en": "script.hscript.HScript — the hscript instance class (execute/call/set/get/stop...).", "zh": "script.hscript.HScript — hscript 实例类（execute/call/set/get/stop 等）。"},
    "Dialog": {"en": "backend.Dialog — dialogue system.", "zh": "backend.Dialog — 对话系统。"},
    "SeiunOverlay": {"en": "backend.SeiunOverlay — overlay manager.", "zh": "backend.SeiunOverlay — 覆盖层管理器。"},
    "FunkinText": {"en": "script.FunkinText — text with engine defaults.", "zh": "script.FunkinText — 带引擎默认样式的文本。"},
    "FunkinSprite": {"en": "script.FunkinSprite — sprite with engine defaults.", "zh": "script.FunkinSprite — 带引擎默认样式的精灵。"},
    "FunkinButton": {"en": "script.FunkinButton — button with engine defaults.", "zh": "script.FunkinButton — 带引擎默认样式的按钮。"},
    "FunkinBar": {"en": "script.FunkinBar — health-bar style bar.", "zh": "script.FunkinBar — 血条样式的进度条。"},
    "VideoSpriteManager": {"en": "backend.VideoSpriteManager — video sprite management.", "zh": "backend.VideoSpriteManager — 视频精灵管理。"},
    "ColorMatrixFilter": {"en": "openfl.filters.ColorMatrixFilter.", "zh": "openfl.filters.ColorMatrixFilter（颜色矩阵滤镜）。"},
    "CustomFlxColor": {"en": "FlxColor with extra SeiunEngine color helpers.", "zh": "带 SeiunEngine 扩展颜色工具的 FlxColor。"},
    "FlxSound": {"en": "flixel.sound.FlxSound.", "zh": "flixel.sound.FlxSound（声音类）。"},
    "FlxGroup": {"en": "flixel.group.FlxGroup.", "zh": "flixel.group.FlxGroup（分组类）。"},
    "FlxTypedGroup": {"en": "flixel.group.FlxGroup.FlxTypedGroup.", "zh": "flixel.group.FlxGroup.FlxTypedGroup（泛型分组类）。"},
    "FlxSpriteGroup": {"en": "flixel.group.FlxSpriteGroup.", "zh": "flixel.group.FlxSpriteGroup（精灵分组类）。"},
    "FlxStringUtil": {"en": "flixel.util.FlxStringUtil.", "zh": "flixel.util.FlxStringUtil（字符串工具）。"},
    "FlxSpriteUtil": {"en": "flixel.util.FlxSpriteUtil.", "zh": "flixel.util.FlxSpriteUtil（精灵工具）。"},
    "FlxAtlasFrames": {"en": "flixel.graphics.frames.FlxAtlasFrames.", "zh": "flixel.graphics.frames.FlxAtlasFrames（图集帧）。"},
    "FlxObject": {"en": "flixel.FlxObject.", "zh": "flixel.FlxObject（对象基类）。"},
    "FlxBasic": {"en": "flixel.FlxBasic.", "zh": "flixel.FlxBasic（基础类）。"},
    "FlxAxes": {"en": "flixel.util.FlxAxes (X/Y/XY constants).", "zh": "flixel.util.FlxAxes（X/Y/XY 常量）。"},
    "FlxPoint": {"en": "flixel.math.FlxPoint.", "zh": "flixel.math.FlxPoint（点类）。"},
    "FlxButton": {"en": "flixel.ui.FlxButton.", "zh": "flixel.ui.FlxButton（按钮类）。"},
    "FlxBar": {"en": "flixel.ui.FlxBar.", "zh": "flixel.ui.FlxBar（进度条类）。"},
    "FlxRect": {"en": "flixel.math.FlxRect.", "zh": "flixel.math.FlxRect（矩形类）。"},
    "FlxRandom": {"en": "flixel.math.FlxRandom.", "zh": "flixel.math.FlxRandom（随机数类）。"},
    "FlxTextBorderStyle": {"en": "flixel.text.FlxText.FlxTextBorderStyle (OUTLINE/OUTLINE_FAST/SHADOW/NONE).", "zh": "flixel.text.FlxText.FlxTextBorderStyle（文本边框样式枚举：OUTLINE/OUTLINE_FAST/SHADOW/NONE）。"},
    "Application": {"en": "lime.app.Application.", "zh": "lime.app.Application（应用类）。"},
    "Assets": {"en": "openfl.utils.Assets.", "zh": "openfl.utils.Assets（资源类）。"},
    "CoolUtil": {"en": "CoolUtil (engine utilities).", "zh": "CoolUtil（引擎工具类）。"},
    "WeekData": {"en": "WeekData (weeks/ data).", "zh": "WeekData（周目数据）。"},
    "Language": {"en": "Language (localization).", "zh": "Language（本地化）。"},
    "LoadingState": {"en": "LoadingState (state loading).", "zh": "LoadingState（状态加载）。"},
    "Highscore": {"en": "Highscore (scores).", "zh": "Highscore（分数）。"},
    "ModConfig": {"en": "backend.ModConfig (mod pack.json config).", "zh": "backend.ModConfig（模组 pack.json 配置）。"},
    "Event": {"en": "openfl.events.Event.", "zh": "openfl.events.Event（事件类）。"},
    "Math": {"en": "Haxe standard Math.", "zh": "Haxe 标准 Math。"},
    "Std": {"en": "Haxe standard Std.", "zh": "Haxe 标准 Std。"},
    "Sys": {"en": "Haxe standard Sys (system APIs).", "zh": "Haxe 标准 Sys（系统 API）。"},
    "Reflect": {"en": "Haxe standard Reflect.", "zh": "Haxe 标准 Reflect。"},
    "MP4Handler": {"en": "vlc.MP4Handler (hxCodec compat).", "zh": "vlc.MP4Handler（hxCodec 兼容层）。"},
    "MP4Sprite": {"en": "vlc.MP4Sprite (hxCodec compat).", "zh": "vlc.MP4Sprite（hxCodec 兼容层）。"},
    "VideoHandler": {"en": "hxcodec.VideoHandler.", "zh": "hxcodec.VideoHandler（视频处理）。"},
    "VideoSprite": {"en": "hxcodec.VideoSprite.", "zh": "hxcodec.VideoSprite（视频精灵）。"},
    "FlxVideo": {"en": "hxcodec.flixel.FlxVideo.", "zh": "hxcodec.flixel.FlxVideo（视频对象）。"},
    "FlxVideoSprite": {"en": "hxcodec.flixel.FlxVideoSprite.", "zh": "hxcodec.flixel.FlxVideoSprite（视频精灵）。"},
}

# ---- authoritative class version matrix (verified against each engine's HScript) ----
# 0.6.3 has NO hscript support at all; 0.7.3 exposes the common set without
# Type/File/FileSystem/FlxText; 1.0.4 adds those + ErrorHandledRuntimeShader.
CLASS_VERSIONS = {
    "FlxG": {'063': False, '073': True, '104': True, 'seiun': True},
    "FlxMath": {'063': False, '073': True, '104': True, 'seiun': True},
    "FlxSprite": {'063': False, '073': True, '104': True, 'seiun': True},
    "FlxText": {'063': False, '073': False, '104': True, 'seiun': True},
    "FlxCamera": {'063': False, '073': True, '104': True, 'seiun': True},
    "PsychCamera": {'063': False, '073': True, '104': True, 'seiun': True},
    "FlxTimer": {'063': False, '073': True, '104': True, 'seiun': True},
    "FlxTween": {'063': False, '073': True, '104': True, 'seiun': True},
    "FlxEase": {'063': False, '073': True, '104': True, 'seiun': True},
    "FlxColor": {'063': False, '073': True, '104': True, 'seiun': True},
    "Countdown": {'063': False, '073': True, '104': True, 'seiun': True},
    "PlayState": {'063': False, '073': True, '104': True, 'seiun': True},
    "Paths": {'063': False, '073': True, '104': True, 'seiun': True},
    "Conductor": {'063': False, '073': True, '104': True, 'seiun': True},
    "ClientPrefs": {'063': False, '073': True, '104': True, 'seiun': True},
    "Achievements": {'063': False, '073': True, '104': True, 'seiun': True},
    "Character": {'063': False, '073': True, '104': True, 'seiun': True},
    "Alphabet": {'063': False, '073': True, '104': True, 'seiun': True},
    "Note": {'063': False, '073': True, '104': True, 'seiun': True},
    "CustomSubstate": {'063': False, '073': True, '104': True, 'seiun': True},
    "FlxRuntimeShader": {'063': False, '073': True, '104': True, 'seiun': True},
    "ErrorHandledRuntimeShader": {'063': False, '073': False, '104': True, 'seiun': False},
    "ShaderFilter": {'063': False, '073': True, '104': True, 'seiun': True},
    "StringTools": {'063': False, '073': True, '104': True, 'seiun': True},
    "FlxAnimate": {'063': False, '073': True, '104': True, 'seiun': True},
    "Type": {'063': False, '073': False, '104': True, 'seiun': True},
    "File": {'063': False, '073': False, '104': True, 'seiun': True},
    "FileSystem": {'063': False, '073': False, '104': True, 'seiun': True},
    "add": {'063': False, '073': True, '104': True, 'seiun': True},
    "insert": {'063': False, '073': True, '104': True, 'seiun': True},
    "remove": {'063': False, '073': True, '104': True, 'seiun': True},
}

SEIUN_ONLY = {'063': False, '073': False, '104': False, 'seiun': True}

# ---- LuaApi class methods (detailed entries; HScript side) ----
# Verified against source/script/hscript/LuaApi.hx.
LUAAPI_METHODS = {
    "LuaApi.initialize": {
        "sig": "LuaApi.initialize():Void",
        "d": {
            "en": "Initializes LuaApi (no side effects; kept for compatibility).",
            "zh": "初始化 LuaApi（无副作用，保留兼容性）。",
        },
        "ex": [{"code": "LuaApi.initialize();", "note": {"en": "Safe to call at any time.", "zh": "任何时间调用都安全。"}}],
    },
    "LuaApi.addLuaFunction": {
        "sig": "LuaApi.addLuaFunction(functionName:String, func:Dynamic, overrideExisting:Bool = false):Bool",
        "d": {
            "en": "Adds a new global Lua function callable from every active Lua instance. If the name already exists, overrideExisting=true is required.",
            "zh": "新增一个所有活跃 Lua 实例均可调用的全局 Lua 函数。名字已存在时需要 overrideExisting=true。",
        },
        "ex": [{"code": "LuaApi.addLuaFunction(\"myFunc\", function(x, y) return x + y; });", "note": {"en": "Registers myFunc for all Lua scripts.", "zh": "为所有 Lua 脚本注册 myFunc。"}}],
    },
    "LuaApi.overrideLuaFunction": {
        "sig": "LuaApi.overrideLuaFunction(functionName:String, wrapperFunc:Dynamic):Bool",
        "d": {
            "en": "Overrides a Lua function. The wrapper's first argument is a callable proxy of the original: for engine callbacks it calls the Haxe closure directly (no recursion), for Lua-defined functions it calls the Lua original.",
            "zh": "覆盖 Lua 函数。wrapper 的第一个参数是原函数代理：引擎回调直接调用 Haxe 闭包（不死循环），Lua 定义的函数调用原 Lua 函数。",
        },
        "ex": [{"code": "LuaApi.overrideLuaFunction(\"getProperty\", function(original, variable, allowMaps) {\n\ttrace('Intercepted: ' + variable);\n\treturn original(variable, allowMaps);\n});", "note": {"en": "original(...) is callable inside the wrapper.", "zh": "wrapper 里可直接调用 original(...)。"}}],
    },
    "LuaApi.callLuaFunction": {
        "sig": "LuaApi.callLuaFunction(functionName:String, args:Array<Dynamic> = null):Dynamic",
        "d": {
            "en": "Calls a Lua global function on the first active Lua instance that has it. Tables return as Haxe objects/arrays, functions as callable handles.",
            "zh": "在第一个存在该函数的活跃 Lua 实例上调用 Lua 全局函数。表转成 Haxe 对象/数组，函数转成可调用句柄。",
        },
        "ex": [{"code": "var result = LuaApi.callLuaFunction(\"myLuaFunc\", [1, 2]);", "note": {"en": "Calls myLuaFunc(1, 2) from hscript.", "zh": "从 hscript 调用 myLuaFunc(1, 2)。"}}],
    },
    "LuaApi.setLuaVariable": {
        "sig": "LuaApi.setLuaVariable(variableName:String, value:Dynamic):Bool",
        "d": {
            "en": "Sets a global variable on every active Lua instance. Returns true if at least one instance was written.",
            "zh": "在所有活跃 Lua 实例上设置全局变量。至少写入一个实例时返回 true。",
        },
        "ex": [{"code": "LuaApi.setLuaVariable(\"myVar\", 42);", "note": {"en": "Lua scripts can read myVar directly.", "zh": "Lua 脚本可直接读取 myVar。"}}],
    },
    "LuaApi.getLuaVariable": {
        "sig": "LuaApi.getLuaVariable(variableName:String):Dynamic",
        "d": {
            "en": "Reads a global variable from the first active Lua instance.",
            "zh": "从第一个活跃 Lua 实例读取全局变量。",
        },
        "ex": [{"code": "var v = LuaApi.getLuaVariable(\"myVar\");", "note": {"en": "Returns the Lua global's value.", "zh": "返回 Lua 全局变量的值。"}}],
    },
    "LuaApi.renameLuaFunction": {
        "sig": "LuaApi.renameLuaFunction(oldName:String, newName:String, ?removeOld:Bool = false):Bool",
        "d": {
            "en": "Copies a Lua global function from oldName to newName on all active instances. removeOld=true removes the old name (avoid for callbacks the engine calls itself).",
            "zh": "在所有活跃 Lua 实例上把 oldName 函数复制到 newName。removeOld=true 时移除旧名字（引擎自己会调用的回调不建议移除）。",
        },
        "ex": [{"code": "LuaApi.renameLuaFunction(\"oldName\", \"newName\");", "note": {"en": "Copies oldName to newName.", "zh": "把 oldName 复制到 newName。"}}],
    },
    "LuaApi.restoreLuaFunction": {
        "sig": "LuaApi.restoreLuaFunction(functionName:String):Bool",
        "d": {
            "en": "Restores an overridden function to its pre-override state. Engine callbacks restore as Haxe closures; Lua-defined functions are written back per state.",
            "zh": "恢复被覆盖的函数。引擎回调还原为 Haxe 闭包，Lua 定义的函数逐 state 写回。",
        },
        "ex": [{"code": "LuaApi.restoreLuaFunction(\"getProperty\");", "note": {"en": "Puts the original getProperty back.", "zh": "把原始 getProperty 放回去。"}}],
    },
    "LuaApi.removeLuaFunction": {
        "sig": "LuaApi.removeLuaFunction(functionName:String):Bool",
        "d": {
            "en": "Removes a custom Lua function. If it was an override it restores the original, otherwise it sets it to nil.",
            "zh": "移除自定义 Lua 函数。若是覆盖函数则恢复原函数，否则置 nil。",
        },
        "ex": [{"code": "LuaApi.removeLuaFunction(\"myFunc\");", "note": {"en": "Removes a function added via addLuaFunction.", "zh": "移除用 addLuaFunction 添加的函数。"}}],
    },
    "LuaApi.luaFunctionExists": {
        "sig": "LuaApi.luaFunctionExists(functionName:String):Bool",
        "d": {
            "en": "Checks whether a callable Lua global function exists under this name (engine callbacks and Lua-defined functions included).",
            "zh": "检查某个名字当前是否存在可调用的 Lua 全局函数（含引擎回调与 Lua 脚本定义的函数）。",
        },
        "ex": [{"code": "if (LuaApi.luaFunctionExists(\"getProperty\")) trace(\"exists\");", "note": {"en": "Checks before calling.", "zh": "调用前先检查。"}}],
    },
    "LuaApi.getLuaFunction": {
        "sig": "LuaApi.getLuaFunction(functionName:String):Dynamic",
        "d": {
            "en": "Gets a callable handle for a Lua function. Engine callbacks return the Haxe closure; Lua-defined functions return a callable proxy (invokable from hscript).",
            "zh": "获取 Lua 函数的可调用句柄。引擎回调返回 Haxe 闭包；Lua 定义的函数返回可调用代理（hscript 里可直接调用）。",
        },
        "ex": [{"code": "var fn = LuaApi.getLuaFunction(\"myLuaFunc\");\nif (fn != null) fn(1, 2);", "note": {"en": "Invokes the Lua function from hscript.", "zh": "从 hscript 调用 Lua 函数。"}}],
    },
    "LuaApi.getCustomFunctions": {
        "sig": "LuaApi.getCustomFunctions():Array<String>",
        "d": {
            "en": "Lists all custom function names added via LuaApi.",
            "zh": "列出所有由 LuaApi 添加的自定义函数名。",
        },
        "ex": [{"code": "var names = LuaApi.getCustomFunctions();", "note": {"en": "Array of names.", "zh": "返回函数名数组。"}}],
    },
    "LuaApi.getOverriddenFunctions": {
        "sig": "LuaApi.getOverriddenFunctions():Array<String>",
        "d": {
            "en": "Lists all function names overridden via overrideLuaFunction.",
            "zh": "列出所有被 overrideLuaFunction 覆盖的函数名。",
        },
        "ex": [{"code": "var names = LuaApi.getOverriddenFunctions();", "note": {"en": "Array of overridden names.", "zh": "返回被覆盖的函数名数组。"}}],
    },
    "LuaApi.getOriginalFunction": {
        "sig": "LuaApi.getOriginalFunction(functionName:String):Dynamic",
        "d": {
            "en": "Gets the pre-override original function (callable proxy) of an overridden function.",
            "zh": "获取某个函数覆盖前的原函数（可调用代理）。",
        },
        "ex": [{"code": "var orig = LuaApi.getOriginalFunction(\"getProperty\");", "note": {"en": "null when there is no backup.", "zh": "没有备份时返回 null。"}}],
    },
    "LuaApi.batchOverrideLuaFunctions": {
        "sig": "LuaApi.batchOverrideLuaFunctions(overrides:Map<String, Dynamic>):Int",
        "d": {
            "en": "Batch-overrides multiple functions. Returns the number of successful overrides.",
            "zh": "批量覆盖多个函数。返回成功数量。",
        },
        "ex": [{"code": "LuaApi.batchOverrideLuaFunctions([\"getProperty\" => myWrapper]);", "note": {"en": "Haxe Map of name -> wrapper.", "zh": "Haxe Map：函数名 → 包装函数。"}}],
    },
    "LuaApi.batchAddLuaFunctions": {
        "sig": "LuaApi.batchAddLuaFunctions(functions:Map<String, Dynamic>, overrideExisting:Bool = false):Int",
        "d": {
            "en": "Batch-adds multiple functions. Returns the number of successful adds.",
            "zh": "批量新增多个函数。返回成功数量。",
        },
        "ex": [{"code": "LuaApi.batchAddLuaFunctions([\"myFunc\" => myFunc]);", "note": {"en": "Haxe Map of name -> function.", "zh": "Haxe Map：函数名 → 函数。"}}],
    },
    "LuaApi.restoreAllLuaFunctions": {
        "sig": "LuaApi.restoreAllLuaFunctions():Int",
        "d": {
            "en": "Restores all overridden functions. Returns the number of restored functions.",
            "zh": "恢复所有被覆盖的函数。返回恢复数量。",
        },
        "ex": [{"code": "var n = LuaApi.restoreAllLuaFunctions();", "note": {"en": "Restores everything at once.", "zh": "一次性全部恢复。"}}],
    },
    "LuaApi.clearAll": {
        "sig": "LuaApi.clearAll():Void",
        "d": {
            "en": "Restores all overridden functions and clears every custom/overridden entry.",
            "zh": "恢复所有被覆盖的函数，并清空全部自定义/覆盖条目。",
        },
        "ex": [{"code": "LuaApi.clearAll();", "note": {"en": "Full cleanup.", "zh": "完全清理。"}}],
    },
}
