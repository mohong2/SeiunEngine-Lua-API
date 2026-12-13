window.API_DATA = {
 "generated": "2026-12-13",
 "engine": "SeiunEngine",
 "versions": {
  "063": "Psych 0.6.3",
  "073": "Psych 0.7.3",
  "104": "Psych 1.0.4",
  "seiun": "SeiunEngine"
 },
 "categories": [
  {
   "id": "playstate",
   "en": "PlayState",
   "zh": "游戏状态"
  },
  {
   "id": "reflection",
   "en": "Reflection",
   "zh": "反射"
  },
  {
   "id": "spritesheet",
   "en": "Spritesheet",
   "zh": "精灵表"
  },
  {
   "id": "flxanimate",
   "en": "FlxAnimate",
   "zh": "FlxAnimate"
  },
  {
   "id": "text",
   "en": "Text",
   "zh": "文本"
  },
  {
   "id": "sound",
   "en": "Sound",
   "zh": "声音"
  },
  {
   "id": "shaders",
   "en": "Shaders",
   "zh": "着色器"
  },
  {
   "id": "camera",
   "en": "Camera",
   "zh": "镜头"
  },
  {
   "id": "input",
   "en": "Input",
   "zh": "输入"
  },
  {
   "id": "tween",
   "en": "Tween",
   "zh": "补间"
  },
  {
   "id": "timer",
   "en": "Timer",
   "zh": "计时器"
  },
  {
   "id": "character",
   "en": "Character",
   "zh": "角色"
  },
  {
   "id": "file",
   "en": "File I/O",
   "zh": "文件 I/O"
  },
  {
   "id": "translations",
   "en": "Translations",
   "zh": "翻译"
  },
  {
   "id": "achievements",
   "en": "Achievements",
   "zh": "成就"
  },
  {
   "id": "substate",
   "en": "Substate",
   "zh": "子状态"
  },
  {
   "id": "precache",
   "en": "Precache",
   "zh": "预加载"
  },
  {
   "id": "score",
   "en": "Score",
   "zh": "分数"
  },
  {
   "id": "savedata",
   "en": "Save Data",
   "zh": "存档数据"
  },
  {
   "id": "script",
   "en": "Script",
   "zh": "脚本"
  },
  {
   "id": "luaapi",
   "en": "LuaApi",
   "zh": "LuaApi"
  },
  {
   "id": "seiun",
   "en": "Seiun Extensions",
   "zh": "Seiun 扩展"
  },
  {
   "id": "online",
   "en": "Online",
   "zh": "在线多人"
  },
  {
   "id": "discord",
   "en": "Discord",
   "zh": "Discord"
  },
  {
   "id": "uncategorized",
   "en": "Uncategorized",
   "zh": "未分类"
  }
 ],
 "functions": [
  {
   "name": "FlxColor",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Parses a color from hex or name.",
    "zh": "从十六进制或名称解析颜色。"
   },
   "sig": "FlxColor(color:String):Int",
   "ex": [
    {
     "code": "FlxColor('BLUE')",
     "note": {
      "en": "- Returns blue color.",
      "zh": "返回蓝色。"
     }
    },
    {
     "code": "FlxColor('#FFFF0000')",
     "note": {
      "en": "- Returns Red color through hexadecimal in ARGB format, notice how it starts with \"#\".",
      "zh": "通过 ARGB 格式十六进制返回红色，注意它以 \"#\" 开头。"
     }
    }
   ],
   "p": [
    {
     "n": "color",
     "d": {
      "en": "- Color hexadecimal string or color name.",
      "zh": "颜色十六进制字符串或颜色名称。"
     }
    }
   ],
   "desc": {
    "en": "Turns a color string/hexadecimal into an Integer value usable in \"setProperty\" and other functions.",
    "zh": "Turns a color string/hexadecimal into an Integer value usable in \"setProperty\" and other functions."
   },
   "cat": "uncategorized"
  },
  {
   "name": "achievementExists",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Checks whether an achievement exists.",
    "zh": "检查成就是否存在。"
   },
   "sig": "achievementExists(name:String):Bool",
   "p": [
    {
     "n": "name",
     "d": {
      "en": "- Achievement internal name.",
      "zh": "成就内部名称。"
     }
    }
   ],
   "cat": "achievements"
  },
  {
   "name": "addAchievementScore",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds to an achievement's score.",
    "zh": "增加成就分数。"
   },
   "sig": "addAchievementScore(name:String, ?value:Float = 1, ?saveIfNotUnlocked:Bool = true):Float",
   "ex": [
    {
     "code": "addAchievementScore('my_achievement_name')",
     "note": {
      "en": "- Adds +1 to the score of \"my_achievement_name\" and save, even if doesn't unlock the achievement.",
      "zh": "给 \"my_achievement_name\" 的分数 +1 并保存，即使未解锁成就。"
     }
    },
    {
     "code": "addAchievementScore('my_achievement_name', 1, false)",
     "note": {
      "en": "- Add +1 to the score of \"my_achievement_name\" and save only if it unlocks the achievement.",
      "zh": "给 \"my_achievement_name\" 的分数 +1，且只在解锁成就时保存。"
     }
    }
   ],
   "p": [
    {
     "n": "name",
     "d": {
      "en": "- Achievement internal name.",
      "zh": "成就内部名称。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to add to the score.",
      "zh": "要加给成就的分数值。"
     }
    },
    {
     "n": "saveIfNotUnlocked",
     "d": {
      "en": "- Optimization, in case you constantly change the score, set to false.",
      "zh": "优化项：如果会频繁改分数，请设为 false。"
     }
    }
   ],
   "desc": {
    "en": "Adds score for Achievements with counters (like \"Roadkill Enthusiast\") and returns its new value. Returns -1 and throws an error if the Achievement couldn't be found.",
    "zh": "Adds score for Achievements with counters (like \"Roadkill Enthusiast\") and returns its new value. Returns -1 and throws an error if the Achievement couldn't be found."
   },
   "cat": "achievements"
  },
  {
   "name": "addAnimation",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds an animation from a frame name list.",
    "zh": "用帧名列表添加动画。"
   },
   "sig": "addAnimation(tag:String, name:String, frames:Dynamic = null, ?framerate:Float = 24, ?loop:Bool = true):Bool",
   "ex": [
    {
     "code": "addAnimation('mySprite', 'idle', '0, 1, 2')",
     "note": {
      "en": "- Adds \"idle\" using string indices.",
      "zh": "用字符串索引添加 \"idle\" 动画。"
     }
    },
    {
     "code": "addAnimation('mySprite', 'idle', {0, 1, 2})",
     "note": {
      "en": "- Adds \"idle\" using table indices.",
      "zh": "用表格索引添加 \"idle\" 动画。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "name",
     "d": {
      "en": "- Animation name.",
      "zh": "动画名称。"
     }
    },
    {
     "n": "frames",
     "d": {
      "en": "- Animation frames, can be formatted either as a string separated by commas or as a table.",
      "zh": "动画帧，可写成逗号分隔的字符串或表格。"
     }
    }
   ],
   "desc": {
    "en": "Adds an animation from a grid done with \"loadGraphic\", playing only the specified frames. Returns true if the operation was successful.",
    "zh": "Adds an animation from a grid done with \"loadGraphic\", playing only the specified frames. Returns true if the operation was successful."
   },
   "cat": "spritesheet"
  },
  {
   "name": "addAnimationByIndices",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds an animation using specific frame indices.",
    "zh": "用指定帧序号添加动画。"
   },
   "sig": "addAnimationByIndices(tag:String, name:String, prefix:String, indices:Dynamic = null, ?framerate:Float = 24, ?loop:Bool = false):Bool",
   "ex": [
    {
     "code": "addAnimationByIndices('mySprite', 'idle', 'Test Anim Idle', '0, 1, 2, 3, 4, 5, 6, 7')",
     "note": {
      "en": "- Adds \"idle\" using string indices.",
      "zh": "用字符串索引添加 \"idle\" 动画。"
     }
    },
    {
     "code": "addAnimationByIndices('mySprite', 'idle', 'Test Anim Idle', {0, 1, 2, 3, 4, 5, 6, 7})",
     "note": {
      "en": "- Adds \"idle\" using table indices.",
      "zh": "用表格索引添加 \"idle\" 动画。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "name",
     "d": {
      "en": "- Animation name.",
      "zh": "动画名称。"
     }
    },
    {
     "n": "prefix",
     "d": {
      "en": "- Animation name in Adobe Animate/Aseprite.",
      "zh": "Adobe Animate/Aseprite 中的动画名称。"
     }
    },
    {
     "n": "indices",
     "d": {
      "en": "- Animation frames, can be formatted either as a string separated by commas or as a table.",
      "zh": "动画帧，可写成逗号分隔的字符串或表格。"
     }
    }
   ],
   "desc": {
    "en": "Adds an animation from a symbol, playing only the specified frames. Returns true if the operation was successful.",
    "zh": "Adds an animation from a symbol, playing only the specified frames. Returns true if the operation was successful."
   },
   "cat": "spritesheet"
  },
  {
   "name": "addAnimationByIndicesLoop",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds a looping animation by indices (deprecated).",
    "zh": "按帧序号添加循环动画（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "addAnimationByPrefix",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds an animation by prefix.",
    "zh": "按前缀添加动画。"
   },
   "sig": "addAnimationByPrefix(tag:String, name:String, prefix:String, ?framerate:Float = 24, ?loop:Bool = true):Bool",
   "ex": [
    {
     "code": "addAnimationByPrefix('mySprite', 'idle', 'Test Anim Idle')",
     "note": {
      "en": "- Adds an animation named \"idle\", symbol is named \"Test Anim Idle\" on Animate, running at 24 FPS and loop disabled.",
      "zh": "添加名为 \"idle\" 的动画，Animate 中元件名为 \"Test Anim Idle\"，24 FPS 且不循环。"
     }
    },
    {
     "code": "addAnimationByPrefix('mySprite', 'spin', 'Test Spin', 30, true)",
     "note": {
      "en": "- Adds an animation named \"spin\", symbol is named \"Test Spin\" on Animate, running at 30 FPS and loop enabled.",
      "zh": "添加名为 \"spin\" 的动画，Animate 中元件名为 \"Test Spin\"，30 FPS 且循环播放。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "name",
     "d": {
      "en": "- Animation name.",
      "zh": "动画名称。"
     }
    },
    {
     "n": "prefix",
     "d": {
      "en": "- Animation name in Adobe Animate/Aseprite.",
      "zh": "Adobe Animate/Aseprite 中的动画名称。"
     }
    }
   ],
   "desc": {
    "en": "Adds an animation from a symbol. Returns true if the operation was successful.",
    "zh": "Adds an animation from a symbol. Returns true if the operation was successful."
   },
   "cat": "spritesheet"
  },
  {
   "name": "addAnimationBySymbol",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds an animation to a FlxAnimate sprite by symbol.",
    "zh": "按符号给 FlxAnimate 精灵添加动画（0.7.3+）。"
   },
   "sig": "addAnimationBySymbol(tag:String, name:String, symbol:String, ?framerate:Float = 24, ?loop:Bool = false, ?matX:Float = 0, ?matY:Float = 0):Void",
   "ex": [
    {
     "code": "addAnimationBySymbol('mySprite', 'idle', 'Test Anim Idle')",
     "note": {
      "en": "- Adds an animation named \"idle\", symbol is named \"Test Anim Idle\" on Animate, running at 24 FPS and loop disabled.",
      "zh": "添加名为 \"idle\" 的动画，Animate 中元件名为 \"Test Anim Idle\"，24 FPS 且不循环。"
     }
    },
    {
     "code": "addAnimationBySymbol('mySprite', 'spin', 'Test Spin', 30, true)",
     "note": {
      "en": "- Adds an animation named \"spin\", symbol is named \"Test Spin\" on Animate, running at 30 FPS and loop enabled.",
      "zh": "添加名为 \"spin\" 的动画，Animate 中元件名为 \"Test Spin\"，30 FPS 且循环播放。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua FlxAnimate Sprite nametag.",
      "zh": "Lua FlxAnimate Sprite 标签名。"
     }
    },
    {
     "n": "name",
     "d": {
      "en": "- Animation name.",
      "zh": "动画名称。"
     }
    },
    {
     "n": "symbol",
     "d": {
      "en": "- Symbol name in Adobe Animate (Folder should be included in this!).",
      "zh": "Adobe Animate 中的元件名称（需包含文件夹名！）。"
     }
    }
   ],
   "desc": {
    "en": "Adds an animation from a symbol.",
    "zh": "Adds an animation from a symbol."
   },
   "cat": "flxanimate"
  },
  {
   "name": "addAnimationBySymbolIndices",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds a symbol animation with specific frame indices.",
    "zh": "按符号+帧序号给 FlxAnimate 精灵添加动画（0.7.3+）。"
   },
   "sig": "addAnimationBySymbolIndices(tag:String, name:String, symbol:String, ?indices:Dynamic = null, ?framerate:Float = 24, ?loop:Bool = false, ?matX:Float = 0, ?matY:Float = 0):Void",
   "ex": [
    {
     "code": "addAnimationBySymbolIndices('mySprite', 'idle', 'Test Anim Idle', '0, 1, 2, 3, 4, 5, 6, 7')",
     "note": {
      "en": "- Adds \"idle\" using string indices.",
      "zh": "用字符串索引添加 \"idle\" 动画。"
     }
    },
    {
     "code": "addAnimationBySymbolIndices('mySprite', 'idle', 'Test Anim Idle', {0, 1, 2, 3, 4, 5, 6, 7})",
     "note": {
      "en": "- Adds \"idle\" using table indices.",
      "zh": "用表格索引添加 \"idle\" 动画。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua FlxAnimate Sprite nametag.",
      "zh": "Lua FlxAnimate Sprite 标签名。"
     }
    },
    {
     "n": "name",
     "d": {
      "en": "- Animation name.",
      "zh": "动画名称。"
     }
    },
    {
     "n": "symbol",
     "d": {
      "en": "- Symbol name in Adobe Animate (Folder should be included in this!).",
      "zh": "Adobe Animate 中的元件名称（需包含文件夹名！）。"
     }
    },
    {
     "n": "indices",
     "d": {
      "en": "- Animation frames, can be formatted either as a string separated by commas or as a table.",
      "zh": "动画帧，可写成逗号分隔的字符串或表格。"
     }
    }
   ],
   "desc": {
    "en": "Adds an animation from a symbol.",
    "zh": "Adds an animation from a symbol."
   },
   "cat": "flxanimate"
  },
  {
   "name": "addCameraFollowPoint",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds X/Y to the camera follow point.",
    "zh": "给相机跟随点增量移动（1.0.4）。"
   },
   "sig": "addCameraFollowPoint(?x:Float = 0, ?y:Float = 0):Void",
   "ex": [
    {
     "code": "addCameraFollowPoint(-600.0, -200.0)",
     "note": {
      "en": "- Camera Follow point moves 600 units to the left and 200 units up.",
      "zh": "镜头跟随点向左移动 600、向上移动 200。"
     }
    }
   ],
   "desc": {
    "en": "Adds X/Y to the Game Camera's follow point position. All values are optional and defaults to zero.",
    "zh": "Adds X/Y to the Game Camera's follow point position. All values are optional and defaults to zero."
   },
   "cat": "camera"
  },
  {
   "name": "addCameraScroll",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds X/Y to the camera scroll.",
    "zh": "给相机滚动增量移动（1.0.4）。"
   },
   "sig": "addCameraScroll(?x:Float = 0, ?y:Float = 0):Void",
   "ex": [
    {
     "code": "addCameraScroll(200.0, -100.0)",
     "note": {
      "en": "- Camera Scroll moves 200 units to the right and 100 units up.",
      "zh": "镜头滚动向右移动 200、向上移动 100。"
     }
    }
   ],
   "desc": {
    "en": "Adds X/Y to the Game Camera's current scroll position. All values are optional and defaults to zero.",
    "zh": "Adds X/Y to the Game Camera's current scroll position. All values are optional and defaults to zero."
   },
   "cat": "camera"
  },
  {
   "name": "addCharacterToList",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Preloads a character for later use.",
    "zh": "预加载角色，供后续使用。"
   },
   "sig": "addCharacterToList(name:String, type:String):Void",
   "ex": [
    {
     "code": "addCharacterToList('pico-playable', 'bf')",
     "note": {
      "en": "- Precaches \"pico-playable\" as a Player Character.",
      "zh": "预加载 \"pico-playable\" 作为玩家角色。"
     }
    },
    {
     "code": "addCharacterToList('tankman', 'dad')",
     "note": {
      "en": "- Precaches \"tankman\" as an Opponent Character.",
      "zh": "预加载 \"tankman\" 作为对手角色。"
     }
    },
    {
     "code": "addCharacterToList('gf-pixel', 'gf')",
     "note": {
      "en": "- Precaches \"gf-pixel\" as a GF Character.",
      "zh": "预加载 \"gf-pixel\" 作为 GF 角色。"
     }
    }
   ],
   "p": [
    {
     "n": "name",
     "d": {
      "en": "- Character .JSON name.",
      "zh": "角色 .JSON 名称。"
     }
    },
    {
     "n": "type",
     "d": {
      "en": "- Character type: \"bf\", \"dad\" or \"gf\".",
      "zh": "角色类型：\"bf\"、\"dad\" 或 \"gf\"。"
     }
    }
   ],
   "desc": {
    "en": "Precaches a character, best used in conjunction with \"triggerEvent\" of \"Change Character\" to allow you to change characters through a Lua Script for custom mechanics.",
    "zh": "Precaches a character, best used in conjunction with \"triggerEvent\" of \"Change Character\" to allow you to change characters through a Lua Script for custom mechanics."
   },
   "cat": "precache"
  },
  {
   "name": "addHScript",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Loads an additional HScript file.",
    "zh": "加载额外的 HScript 文件（0.7.3+）。"
   },
   "sig": "addHScript(scriptFile:String, ?ignoreAlreadyRunning:Bool = false):Void",
   "ex": [
    {
     "code": "callScript('mods/scripts/disabled/test.hx')",
     "note": {
      "en": "- This will initialize the script at mods/scripts/disabled/test.hx.",
      "zh": "会初始化 mods/scripts/disabled/test.hx 脚本。"
     }
    },
    {
     "code": "callScript('scripts/disabled/test')",
     "note": {
      "en": "- Same as above, but without absolute path.",
      "zh": "同上，但不使用绝对路径。"
     }
    }
   ],
   "p": [
    {
     "n": "scriptFile",
     "d": {
      "en": "- HScript path.",
      "zh": "HScript 路径。"
     }
    }
   ],
   "desc": {
    "en": "Initializes a specific HScript found at the path.",
    "zh": "Initializes a specific HScript found at the path."
   },
   "cat": "script"
  },
  {
   "name": "addHaxeLibrary",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Imports a Haxe class into the script environment.",
    "zh": "把 Haxe 类导入脚本环境。"
   },
   "sig": "addHaxeLibrary(libName:String, ?libPackage:String = ''):Void",
   "ex": [
    {
     "code": "addHaxeLibrary('StringTools')",
     "note": {
      "en": "- Imports \"StringTools\" class.",
      "zh": "导入 \"StringTools\" 类。"
     }
    },
    {
     "code": "addHaxeLibrary('FlxMath', 'flixel.math')",
     "note": {
      "en": "- Imports \"flixel.math.FlxMath\" class.",
      "zh": "导入 \"flixel.math.FlxMath\" 类。"
     }
    }
   ],
   "p": [
    {
     "n": "libName",
     "d": {
      "en": "- Class name.",
      "zh": "类名。"
     }
    }
   ],
   "desc": {
    "en": "Imports a Haxe class to the HScript interpreter.",
    "zh": "Imports a Haxe class to the HScript interpreter."
   },
   "cat": "script"
  },
  {
   "name": "addHealth",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds to the player's health.",
    "zh": "增加玩家血量。"
   },
   "sig": "addHealth(value:Float):Void",
   "p": [
    {
     "n": "value",
     "d": {
      "en": "- How much to add.",
      "zh": "要增加的量。"
     }
    }
   ],
   "desc": {
    "en": "Adds health.",
    "zh": "Adds health."
   },
   "cat": "score"
  },
  {
   "name": "addHits",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds to the hit count.",
    "zh": "增加命中数。"
   },
   "sig": "addHits(value:Int):Void",
   "p": [
    {
     "n": "value",
     "d": {
      "en": "- How much to add.",
      "zh": "要增加的量。"
     }
    }
   ],
   "desc": {
    "en": "Adds to the Hits.",
    "zh": "Adds to the Hits."
   },
   "cat": "score"
  },
  {
   "name": "addInstance",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds a stored instance to the state.",
    "zh": "把已存实例添加到状态中。"
   },
   "sig": "addInstance(objectName:String, ?inFront:Bool = false):Void",
   "ex": [
    {
     "code": "addInstance('testIcon', true)",
     "note": {
      "en": "- Adds an instance with the tag \"testIcon\" at the top of everything.",
      "zh": "在最顶层添加标签为 \"testIcon\" 的实例。"
     }
    }
   ],
   "p": [
    {
     "n": "objectName",
     "d": {
      "en": "- Variable name of the instance.",
      "zh": "实例变量名。"
     }
    }
   ],
   "desc": {
    "en": "Adds the instance to the scene. objectName - Variable name of the instance. inFront (Optional) - If true, the instance is added at the top of everything in its camera, if false, it will be added behind all characters. Examples: addInstance('testIcon', true) - Adds an instance with the tag \"testIcon\" at the top of everything. Note: As of 1.0, this function is redundant as it does nearly the same thing as \"addLuaSprite\"",
    "zh": "Adds the instance to the scene. objectName - Variable name of the instance. inFront (Optional) - If true, the instance is added at the top of everything in its camera, if false, it will be added behind all characters. Examples: addInstance('testIcon', true) - Adds an instance with the tag \"testIcon\" at the top of everything. Note: As of 1.0, this function is redundant as it does nearly the same thing as \"addLuaSprite\""
   },
   "cat": "reflection"
  },
  {
   "name": "addLuaScript",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Loads an additional Lua script.",
    "zh": "加载额外的 Lua 脚本。"
   },
   "sig": "addLuaScript(luaFile:String, ?ignoreAlreadyRunning:Bool = false):Void",
   "ex": [
    {
     "code": "callScript('mods/scripts/disabled/test.lua')",
     "note": {
      "en": "- This will initialize the script at mods/scripts/disabled/test.lua.",
      "zh": "会初始化 mods/scripts/disabled/test.lua 脚本。"
     }
    },
    {
     "code": "callScript('scripts/disabled/test')",
     "note": {
      "en": "- Same as above, but without absolute path.",
      "zh": "同上，但不使用绝对路径。"
     }
    }
   ],
   "p": [
    {
     "n": "luaFile",
     "d": {
      "en": "- Lua Script path.",
      "zh": "Lua 脚本路径。"
     }
    }
   ],
   "desc": {
    "en": "Initializes a specific Lua Script found at the path.",
    "zh": "Initializes a specific Lua Script found at the path."
   },
   "cat": "script"
  },
  {
   "name": "addLuaSprite",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds a Lua-created sprite to the state.",
    "zh": "把 Lua 精灵添加到状态。"
   },
   "sig": "addLuaSprite(tag:String, ?inFront:Bool = false):Void",
   "ex": [
    {
     "code": "addLuaSprite('mySprite', true)",
     "note": {
      "en": "- Adds a Lua Sprite with the tag \"mySprite\" at the top of everything.",
      "zh": "在最顶层添加标签为 \"mySprite\" 的 Lua Sprite。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sprite nametag.",
      "zh": "Lua Sprite 标签名。"
     }
    }
   ],
   "cat": "spritesheet"
  },
  {
   "name": "addLuaText",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds a Lua text object to the state.",
    "zh": "把 Lua 文本添加到状态。"
   },
   "sig": "addLuaText(tag:String):Void",
   "ex": [
    {
     "code": "addLuaText('myText')",
     "note": {
      "en": "- Adds to the scene a Lua Text created with makeLuaText('myText', 'This is a Test').",
      "zh": "把用 makeLuaText('myText', 'This is a Test') 创建的 Lua Text 添加到场景中。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Text nametag.",
      "zh": "Lua Text 标签名。"
     }
    }
   ],
   "desc": {
    "en": "Adds a previously created Lua Text to the top of the scene.",
    "zh": "Adds a previously created Lua Text to the top of the scene."
   },
   "cat": "text"
  },
  {
   "name": "addMisses",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds to the miss count.",
    "zh": "增加漏键数。"
   },
   "sig": "addMisses(value:Int):Void",
   "p": [
    {
     "n": "value",
     "d": {
      "en": "- How much to add.",
      "zh": "要增加的量。"
     }
    }
   ],
   "desc": {
    "en": "Adds to the Misses.",
    "zh": "Adds to the Misses."
   },
   "cat": "score"
  },
  {
   "name": "addOffset",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds an animation offset to a character.",
    "zh": "给角色动画添加偏移。"
   },
   "sig": "addOffset(tag:String, name:String, x:Float, y:Float):Bool",
   "ex": [
    {
     "code": "addOffset('mySprite', 'idle', 50, 38)",
     "note": {
      "en": "- Add offsets (X: 50, Y: 38) to \"idle\" animation.",
      "zh": "给 \"idle\" 动画添加偏移（X: 50, Y: 38）。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "name",
     "d": {
      "en": "- Animation name.",
      "zh": "动画名称。"
     }
    },
    {
     "n": "x",
     "d": {
      "en": "- Offset X.",
      "zh": "X 偏移。"
     }
    },
    {
     "n": "y",
     "d": {
      "en": "- Offset Y.",
      "zh": "Y 偏移。"
     }
    }
   ],
   "desc": {
    "en": "Adds an offset for the animation, offsets change automatically when you use \"playAnim\". Returns true if the operation was successful.",
    "zh": "Adds an offset for the animation, offsets change automatically when you use \"playAnim\". Returns true if the operation was successful."
   },
   "cat": "spritesheet"
  },
  {
   "name": "addScore",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds to the score.",
    "zh": "增加分数。"
   },
   "sig": "addScore(value:Int):Void",
   "p": [
    {
     "n": "value",
     "d": {
      "en": "- How much to add.",
      "zh": "要增加的量。"
     }
    }
   ],
   "desc": {
    "en": "Adds to the Score.",
    "zh": "Adds to the Score."
   },
   "cat": "score"
  },
  {
   "name": "addToGroup",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds a Lua-created object to a group/array.",
    "zh": "把 Lua 创建的对象加入 Group/数组（1.0.4）。"
   },
   "sig": "addToGroup(group:String, tag:String, ?index:Int = -1):Void",
   "ex": [
    {
     "code": "addToGroup('uiGroup', 'mySprite')",
     "note": {
      "en": "- Adds Lua Object \"mySprite\" to the top of UI Group.",
      "zh": "把 Lua 对象 \"mySprite\" 添加到 UI 组的顶部。"
     }
    },
    {
     "code": "addToGroup('uiGroup', 'mySprite', 0)",
     "note": {
      "en": "- Adds Lua Object \"mySprite\" to the bottom of UI Group.",
      "zh": "把 Lua 对象 \"mySprite\" 添加到 UI 组的底部。"
     }
    }
   ],
   "p": [
    {
     "n": "group",
     "d": {
      "en": "- Variable name of the FlxTypedGroup/FlxSpriteGroup/Array.\n\t\t\t\ttag - Variable name of the instance or Lua Object nametag.",
      "zh": "组/精灵组/数组的变量名。tag — 实例变量名或 Lua 对象标签名。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "addWiggleEffect",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Attaches a WiggleEffect shader to a Lua sprite or animated sprite, keyed by its tag. Returns false when no sprite has that tag.",
    "zh": "给指定 tag 的 Lua 精灵或动画精灵挂上 WiggleEffect 着色器。没有该 tag 的精灵时返回 false。"
   },
   "sig": "addWiggleEffect(tag:String, ?spd:Float = 2.25, ?freq:Float = 5, ?amp:Float = 0.1, ?type:String = 'FLAG'):Bool",
   "cat": "seiun"
  },
  {
   "name": "anyGamepadJustPressed",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether any gamepad just pressed a button.",
    "zh": "任意手柄是否刚按下某键。"
   },
   "sig": "anyGamepadJustPressed(button:String):Bool",
   "ex": [
    {
     "code": "anyGamepadJustPressed('DPAD_LEFT')",
     "note": {
      "en": "- Pressed Arrow Left in any gamepad.",
      "zh": "在任何手柄上按了左方向键。"
     }
    },
    {
     "code": "anyGamepadJustPressed('X')",
     "note": {
      "en": "- Pressed X in any gamepad.",
      "zh": "在任何手柄上按了 X。"
     }
    }
   ],
   "p": [
    {
     "n": "button",
     "d": {
      "en": "- Click here for the full list of buttons.",
      "zh": "点击这里查看完整按键列表。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a specific gamepad button just got pressed in any controllers.",
    "zh": "Returns whether a specific gamepad button just got pressed in any controllers."
   },
   "cat": "input"
  },
  {
   "name": "anyGamepadPressed",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether any gamepad holds a button.",
    "zh": "任意手柄是否按住某键。"
   },
   "sig": "anyGamepadPressed(button:String):Bool",
   "p": [
    {
     "n": "button",
     "d": {
      "en": "- Click here for the full list of buttons.",
      "zh": "点击这里查看完整按键列表。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a specific gamepad button is being pressed in any controllers.",
    "zh": "Returns whether a specific gamepad button is being pressed in any controllers."
   },
   "cat": "input"
  },
  {
   "name": "anyGamepadReleased",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether any gamepad just released a button.",
    "zh": "任意手柄是否刚松开某键。"
   },
   "sig": "anyGamepadReleased(button:String):Bool",
   "p": [
    {
     "n": "button",
     "d": {
      "en": "- Click here for the full list of buttons.",
      "zh": "点击这里查看完整按键列表。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a specific gamepad button was just released in any controllers.",
    "zh": "Returns whether a specific gamepad button was just released in any controllers."
   },
   "cat": "input"
  },
  {
   "name": "callMethod",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Calls a method on the current instance or a stored variable.",
    "zh": "调用当前实例或已存变量的方法。"
   },
   "sig": "callMethod(funcToRun:String, ?args:Array<Dynamic> = null):Dynamic",
   "ex": [
    {
     "code": "callMethod('KillNotes')",
     "note": {
      "en": "- Clear all notes.",
      "zh": "清除所有音符。"
     }
    },
    {
     "code": "callMethod('boyfriend.isAnimationNull')",
     "note": {
      "en": "- Returns \"true\" or \"false\" about if the Player's Animation is null.",
      "zh": "返回玩家的动画是否为 null（\"true\" 或 \"false\"）。"
     }
    },
    {
     "code": "callMethod('iconP1.changeIcon', {'bf-old'})",
     "note": {
      "en": "- Change Player's icon to \"bf-old\".",
      "zh": "把玩家图标改为 \"bf-old\"。"
     }
    }
   ],
   "p": [
    {
     "n": "funcToRun",
     "d": {
      "en": "- Name of the function you want to run.",
      "zh": "要运行的函数名。"
     }
    }
   ],
   "desc": {
    "en": "Calls a function and returns its value.",
    "zh": "Calls a function and returns its value."
   },
   "cat": "reflection"
  },
  {
   "name": "callMethodFromClass",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Calls a static method on a Haxe class.",
    "zh": "调用 Haxe 类的静态方法。"
   },
   "sig": "callMethodFromClass(classVar:String, funcToRun:String, ?args:Array<Dynamic> = null):Dynamic",
   "ex": [
    {
     "code": "callMethodFromClass('backend.CoolUtil', 'browserLoad', {'https://ko-fi.com/shadowmario'})",
     "note": {
      "en": "- Opens my Ko-Fi page in browser, give me money.",
      "zh": "在浏览器中打开我的 Ko-Fi 页面，请投喂。"
     }
    }
   ],
   "p": [
    {
     "n": "classVar",
     "d": {
      "en": "- Class variable based on the source folder structure.",
      "zh": "基于源码目录结构的类变量。"
     }
    },
    {
     "n": "funcToRun",
     "d": {
      "en": "- Name of the function you want to run.",
      "zh": "要运行的函数名。"
     }
    }
   ],
   "desc": {
    "en": "Calls a function inside a Class and returns its value.",
    "zh": "Calls a function inside a Class and returns its value."
   },
   "cat": "reflection"
  },
  {
   "name": "callOnHScript",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Calls a function on all HScripts.",
    "zh": "调用所有 HScript 中的函数。"
   },
   "sig": "callOnHScript(funcName:String, ?args:Array<Dynamic> = null, ?ignoreStops:Bool = false, ?ignoreSelf:Bool = true, ?excludeScripts:Array<String> = null, ?excludeValues:Array<Dynamic> = null):Dynamic",
   "desc": {
    "en": "Structurally identical to \"callOnScripts\", but it does not call the function in Lua Scripts.",
    "zh": "Structurally identical to \"callOnScripts\", but it does not call the function in Lua Scripts."
   },
   "cat": "script"
  },
  {
   "name": "callOnLuas",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Calls a function on all Lua scripts.",
    "zh": "调用所有 Lua 脚本中的函数。"
   },
   "sig": "callOnLuas(funcName:String, ?args:Array<Dynamic> = null, ?ignoreStops:Bool = false, ?ignoreSelf:Bool = true, ?excludeScripts:Array<String> = null, ?excludeValues:Array<Dynamic> = null):Dynamic",
   "desc": {
    "en": "Structurally identical to \"callOnScripts\", but it does not call the function in HScripts.",
    "zh": "Structurally identical to \"callOnScripts\", but it does not call the function in HScripts."
   },
   "cat": "script"
  },
  {
   "name": "callOnScripts",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Calls a function on all scripts.",
    "zh": "调用所有脚本中的函数。"
   },
   "sig": "callOnScripts(funcName:String, ?args:Array<Dynamic> = null, ?ignoreStops:Bool = false, ?ignoreSelf:Bool = true, ?excludeScripts:Array<String> = null, ?excludeValues:Array<Dynamic> = null):Dynamic",
   "ex": [
    {
     "code": "callOnScripts('customFunction', {1})",
     "note": {
      "en": "- This will call customFunction(1) on all Lua Scripts/HScript.",
      "zh": "会在所有 Lua 脚本/HScript 上调用 customFunction(1)。"
     }
    }
   ],
   "p": [
    {
     "n": "funcName",
     "d": {
      "en": "- Function name to call.",
      "zh": "要调用的函数名。"
     }
    }
   ],
   "desc": {
    "en": "Calls a function in all Lua Scripts and HScript running. Returns the value returned in the function, unless you add this value to \"excludeValues\".",
    "zh": "Calls a function in all Lua Scripts and HScript running. Returns the value returned in the function, unless you add this value to \"excludeValues\"."
   },
   "cat": "script"
  },
  {
   "name": "callScript",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Calls a function in another Lua script.",
    "zh": "调用另一个 Lua 脚本中的函数。"
   },
   "sig": "callScript(luaFile:String, funcName:String, ?args:Array<Dynamic> = null):Dynamic",
   "ex": [
    {
     "code": "callScript('mods/scripts/test.lua', 'customFunction', {0, 999})",
     "note": {
      "en": "- This will call customFunction(0, 999) in the script at mods/scripts/test.lua.",
      "zh": "会在 mods/scripts/test.lua 脚本中调用 customFunction(0, 999)。"
     }
    },
    {
     "code": "callScript('scripts/test', 'customFunction', {0, 999})",
     "note": {
      "en": "- Same as above, but without absolute path.",
      "zh": "同上，但不使用绝对路径。"
     }
    }
   ],
   "p": [
    {
     "n": "luaFile",
     "d": {
      "en": "- Lua Script path.",
      "zh": "Lua 脚本路径。"
     }
    },
    {
     "n": "funcName",
     "d": {
      "en": "- Function name to call.",
      "zh": "要调用的函数名。"
     }
    }
   ],
   "desc": {
    "en": "Calls a function only in a specific Lua Script. Returns the value returned by the function called (Could be literally anything depending on context).",
    "zh": "Calls a function only in a specific Lua Script. Returns the value returned by the function called (Could be literally anything depending on context)."
   },
   "cat": "script"
  },
  {
   "name": "cameraFade",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Fades a camera in/out with a color.",
    "zh": "相机淡入/淡出。"
   },
   "sig": "cameraFade(camera:String, color:String, duration:Float, forceReset:Bool, ?fadeOut:Bool = false):Void",
   "ex": [
    {
     "code": "cameraFade('game', 'FFFFFF', 0.35, true)",
     "note": {
      "en": "- Fade in to white in 0.35 seconds.",
      "zh": "0.35 秒内淡入白色。"
     }
    },
    {
     "code": "cameraFade('game', 'FFFFFF', 0.35, true, true)",
     "note": {
      "en": "- Fade out to white in 0.35 seconds.",
      "zh": "0.35 秒内淡出到白色。"
     }
    }
   ],
   "p": [
    {
     "n": "camera",
     "d": {
      "en": "- Can be \"game\", \"hud\" or \"other\".",
      "zh": "可以是 \"game\"、\"hud\" 或 \"other\"。"
     }
    },
    {
     "n": "color",
     "d": {
      "en": "- Color hexadecimal string or color name.",
      "zh": "颜色十六进制字符串或颜色名称。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- How much time the shake lasts for (in seconds).",
      "zh": "震动持续时间（秒）。"
     }
    },
    {
     "n": "forceReset",
     "d": {
      "en": "- If false, won't flash if there's still a previous flash active.",
      "zh": "若为 false，前一次闪光未结束时不会再次闪光。"
     }
    }
   ],
   "desc": {
    "en": "Flashes an identified camera.",
    "zh": "Flashes an identified camera."
   },
   "cat": "camera"
  },
  {
   "name": "cameraFlash",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Flashes a camera with a color.",
    "zh": "用颜色闪屏。"
   },
   "sig": "cameraFlash(camera:String, color:String, duration:Float, forceReset:Bool):Void",
   "ex": [
    {
     "code": "cameraFlash('game', 'FFFFFF', 0.5, true)",
     "note": {
      "en": "- Flashbangs you, lasts for 0.5 seconds, color #FFFFFF (White).",
      "zh": "闪白效果，持续 0.5 秒，颜色 #FFFFFF（白色）。"
     }
    },
    {
     "code": "cameraFlash('game', 'red', 0.25, true)",
     "note": {
      "en": "- Flashes red, lasts for 0.25 seconds.",
      "zh": "闪烁红色，持续 0.25 秒。"
     }
    }
   ],
   "p": [
    {
     "n": "camera",
     "d": {
      "en": "- Can be \"game\", \"hud\" or \"other\".",
      "zh": "可以是 \"game\"、\"hud\" 或 \"other\"。"
     }
    },
    {
     "n": "color",
     "d": {
      "en": "- Color hexadecimal string or color name.",
      "zh": "颜色十六进制字符串或颜色名称。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- How much time the shake lasts for (in seconds).",
      "zh": "震动持续时间（秒）。"
     }
    },
    {
     "n": "forceReset",
     "d": {
      "en": "- If false, won't flash if there's still a previous flash active.",
      "zh": "若为 false，前一次闪光未结束时不会再次闪光。"
     }
    }
   ],
   "desc": {
    "en": "Flashes an identified camera.",
    "zh": "Flashes an identified camera."
   },
   "cat": "camera"
  },
  {
   "name": "cameraSetTarget",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Moves the camera target to a character.",
    "zh": "把相机目标切到指定角色。"
   },
   "sig": "cameraSetTarget(character:String):Void",
   "ex": [
    {
     "code": "cameraSetTarget('opponent')",
     "note": {
      "en": "- Sets camera follow point to Opponent.",
      "zh": "把镜头跟随点设为对手。"
     }
    }
   ],
   "p": [
    {
     "n": "character",
     "d": {
      "en": "- Can be \"bf\", \"gf\", or \"dad\" (\"opponent\" alternatively).",
      "zh": "可以是 \"bf\"、\"gf\" 或 \"dad\"（也可用 \"opponent\"）。"
     }
    }
   ],
   "desc": {
    "en": "Changes the Follow Point to target a character.",
    "zh": "Changes the Follow Point to target a character."
   },
   "cat": "camera"
  },
  {
   "name": "cameraShake",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Shakes a camera.",
    "zh": "抖动相机。"
   },
   "sig": "cameraShake(camera:String, intensity:Float, duration:Float):Void",
   "ex": [
    {
     "code": "cameraShake('game', 0.025, 0.35)",
     "note": {
      "en": "- Shakes Game Camera for 0.35 seconds, intensity 0.025.",
      "zh": "游戏镜头震动 0.35 秒，强度 0.025。"
     }
    }
   ],
   "p": [
    {
     "n": "camera",
     "d": {
      "en": "- Can be \"game\", \"hud\" or \"other\".",
      "zh": "可以是 \"game\"、\"hud\" 或 \"other\"。"
     }
    },
    {
     "n": "intensity",
     "d": {
      "en": "- Shake intensity.",
      "zh": "震动强度。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- How much time the shake lasts for (in seconds).",
      "zh": "震动持续时间（秒）。"
     }
    }
   ],
   "desc": {
    "en": "Shakes an identified camera.",
    "zh": "Shakes an identified camera."
   },
   "cat": "camera"
  },
  {
   "name": "cancelTimer",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Cancels a timer by tag.",
    "zh": "按 tag 取消计时器。"
   },
   "sig": "cancelTimer(tmrTag:String):Void",
   "ex": [
    {
     "code": "cancelTimer('myTimer')",
     "note": {
      "en": "- Cancels the timer created with runTimer('myTimer', 5.0).",
      "zh": "取消用 runTimer('myTimer', 5.0) 创建的计时器。"
     }
    }
   ],
   "p": [
    {
     "n": "tmrTag",
     "d": {
      "en": "- Timer's Lua name tag.",
      "zh": "计时器的 Lua 名称标签。"
     }
    }
   ],
   "desc": {
    "en": "Cancels a Timer created with \"runTimer\".",
    "zh": "Cancels a Timer created with \"runTimer\"."
   },
   "cat": "timer"
  },
  {
   "name": "cancelTween",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Cancels a tween by tag.",
    "zh": "按 tag 取消补间。"
   },
   "sig": "cancelTween(twnTag:String):Void",
   "ex": [
    {
     "code": "cancelTween('myTween')",
     "note": {
      "en": "- Cancels the tween created with the Tween tag \"myTween\".",
      "zh": "取消标签为 \"myTween\" 的补间。"
     }
    }
   ],
   "p": [
    {
     "n": "twnTag",
     "d": {
      "en": "- Tween's tag.",
      "zh": "补间标签。"
     }
    }
   ],
   "desc": {
    "en": "Cancels a Tween created with any of the Tween functions.",
    "zh": "Cancels a Tween created with any of the Tween functions."
   },
   "cat": "tween"
  },
  {
   "name": "changeDiscordClientID",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Changes Discord Rich Presence's Application ID, necessary to change the \"Psych Engine\" Logo from the RPC.",
    "zh": "更改 Discord Rich Presence 的应用 ID，用于更换 RPC 显示的“Psych Engine”标志。"
   },
   "sig": "changeDiscordClientID(?newID:String):Void",
   "ex": [
    {
     "code": "changeDiscordClientID()",
     "note": {
      "en": "- Set Discord Client ID to Psych Engine's default.",
      "zh": "把 Discord 客户端 ID 设为 Psych Engine 默认值。"
     }
    },
    {
     "code": "changeDiscordClientID('843895042442657792')",
     "note": {
      "en": "- Set Discord Client ID to Mind Games Mod's.",
      "zh": "把 Discord 客户端 ID 设为 Mind Games 模组的。"
     }
    }
   ],
   "desc": {
    "en": "Changes Discord Rich Presence's Application ID, necessary to change the \"Psych Engine\" Logo from the RPC.",
    "zh": "Changes Discord Rich Presence's Application ID, necessary to change the \"Psych Engine\" Logo from the RPC."
   },
   "note": {
    "en": "Available in Psych 0.7.3/1.0.4; not implemented in SeiunEngine.",
    "zh": "Psych 0.7.3/1.0.4 有；SeiunEngine 未实现。"
   },
   "cat": "discord"
  },
  {
   "name": "changeDiscordPresence",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Updates the Discord rich presence.",
    "zh": "更新 Discord 状态（0.7.3+）。"
   },
   "sig": "changeDiscordPresence(details:String = 'In the Menus', ?state:String, ?smallImageKey:String, ?hasStartTimestamp:Bool, ?endTimestamp:Float, ?largeImageKey:String):Void",
   "ex": [
    {
     "code": "changeDiscordPresence('Waiting...')",
     "note": {
      "en": "- Change RPC to \"Waiting...\", with no subtitles or anything.",
      "zh": "把 RPC 改为 \"Waiting...\"，不带任何副标题等。"
     }
    },
    {
     "code": "changeDiscordPresence('Counting Down...', 'Three. Two. One. GO!', 'gf', true, 3000)",
     "note": {
      "en": "- Counts down 3 seconds (3000ms)",
      "zh": "倒数 3 秒（3000 毫秒）。"
     }
    }
   ],
   "p": [
    {
     "n": "details",
     "d": {
      "en": "- Title of the Rich Presence.",
      "zh": "Rich Presence 的标题。"
     }
    }
   ],
   "desc": {
    "en": "Change Discord Rich Presence current details, allows you to also set up a timestamp for a timer.",
    "zh": "Change Discord Rich Presence current details, allows you to also set up a timestamp for a timer."
   },
   "cat": "discord"
  },
  {
   "name": "changeMania",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: changes the mania with optional tween.",
    "zh": "SeiunEngine 专属：切换键位数，可带过渡。"
   },
   "sig": "changeMania(k:Int, ?skipTween:Dynamic = false, ?animStyle:Dynamic = null):Bool",
   "cat": "uncategorized"
  },
  {
   "name": "changePresence",
   "v": {
    "063": true,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Updates the Discord rich presence.",
    "zh": "更新 Discord 状态。"
   },
   "cat": "discord"
  },
  {
   "name": "characterDance",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Makes a character dance.",
    "zh": "让角色跳舞。"
   },
   "sig": "characterDance(character:String):Void",
   "p": [
    {
     "n": "character",
     "d": {
      "en": "- \"bf\", \"dad\" or \"gf\".",
      "zh": "角色类型：\"bf\"、\"dad\" 或 \"gf\"。"
     }
    }
   ],
   "desc": {
    "en": "Makes a character play their idle animation if possible. This is different from \"playAnim\" because it cycles through \"danceLeft\" and \"danceRight\" automatically for characters.",
    "zh": "Makes a character play their idle animation if possible. This is different from \"playAnim\" because it cycles through \"danceLeft\" and \"danceRight\" automatically for characters."
   },
   "cat": "character"
  },
  {
   "name": "characterPlayAnim",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Plays a character animation (deprecated).",
    "zh": "播放角色动画（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "checkFileExists",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Checks whether a file exists.",
    "zh": "检查文件是否存在。"
   },
   "sig": "checkFileExists(file:String, ?absolute:Bool = false):Bool",
   "ex": [
    {
     "code": "checkFileExists('data/myFile.json')",
     "note": {
      "en": "- Checks for \"mods/My-Mod/data/myFile.json\".",
      "zh": "检查 \"mods/My-Mod/data/myFile.json\" 是否存在。"
     }
    },
    {
     "code": "checkFileExists('mods/My-Mod/data/myFile.json', true)",
     "note": {
      "en": "- Same as above but with absolute path.",
      "zh": "同上，但使用绝对路径。"
     }
    }
   ],
   "p": [
    {
     "n": "file",
     "d": {
      "en": "- File name path",
      "zh": "文件路径。"
     }
    }
   ],
   "desc": {
    "en": "Returns true if the file input exists.",
    "zh": "Returns true if the file input exists."
   },
   "cat": "file"
  },
  {
   "name": "close",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Closes the current Lua script.",
    "zh": "关闭当前 Lua 脚本。"
   },
   "sig": "close():Bool",
   "desc": {
    "en": "Stops this script.",
    "zh": "Stops this script."
   },
   "cat": "script"
  },
  {
   "name": "closeCustomSubstate",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Closes the custom substate.",
    "zh": "关闭自定义子状态。"
   },
   "sig": "closeCustomSubstate():Void",
   "desc": {
    "en": "Closes the custom substate.",
    "zh": "Closes the custom substate."
   },
   "cat": "substate"
  },
  {
   "name": "closeModSubState",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: closes the mod substate.",
    "zh": "SeiunEngine 专属：关闭模组子状态。"
   },
   "sig": "closeModSubState():Bool",
   "cat": "substate"
  },
  {
   "name": "createInstance",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Creates a Haxe class instance and stores it in variables.",
    "zh": "创建 Haxe 类实例并存入 variables。"
   },
   "sig": "createInstance(variableToSave:String, classVar:String, ?args:Array<Dynamic> = null):Bool",
   "ex": [
    {
     "code": "createInstance('testIcon', 'objects.HealthIcon', {'gf'})",
     "note": {
      "en": "- Creates a GF Health Icon.",
      "zh": "创建 GF 血条图标。"
     }
    }
   ],
   "p": [
    {
     "n": "variableToSave",
     "d": {
      "en": "- Variable name to save the created instance to.",
      "zh": "保存所创建实例的变量名。"
     }
    },
    {
     "n": "classVar",
     "d": {
      "en": "- Class variable based on the source folder structure.",
      "zh": "基于源码目录结构的类变量。"
     }
    }
   ],
   "desc": {
    "en": "Creates an instance of a Class and saves it to a lua variable nametag that allows you to use setProperty and other functions on it. Returns \"true\" or \"false\" for if it was created successfully.",
    "zh": "Creates an instance of a Class and saves it to a lua variable nametag that allows you to use setProperty and other functions on it. Returns \"true\" or \"false\" for if it was created successfully."
   },
   "cat": "reflection"
  },
  {
   "name": "debugPrint",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Prints a message to the debug text.",
    "zh": "向调试文本输出消息。"
   },
   "sig": "debugPrint(text:Dynamic, ?color:String = 'WHITE'):Void",
   "ex": [
    {
     "code": "debugPrint('Hello World!')",
     "note": {
      "en": "- Shows \"Hello World!\" at the top left corner of the screen.",
      "zh": "在屏幕左上角显示 \"Hello World!\"。"
     }
    },
    {
     "code": "debugPrint('ERROR MESSAGE: Boo!', 'FF0000')",
     "note": {
      "en": "- Shows a red text at the top left corner of the screen.",
      "zh": "在屏幕左上角显示红色文本。"
     }
    }
   ],
   "p": [
    {
     "n": "text",
     "d": {
      "en": "- Text to display.",
      "zh": "要显示的文本。"
     }
    }
   ],
   "desc": {
    "en": "Shows a colorable text at the top left corner of the screen that fades out after 5 seconds, used for quick debugging purposes.",
    "zh": "Shows a colorable text at the top left corner of the screen that fades out after 5 seconds, used for quick debugging purposes."
   },
   "cat": "uncategorized"
  },
  {
   "name": "deleteFile",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Deletes a file.",
    "zh": "删除文件。"
   },
   "sig": "deleteFile(file:String, ?ignoreModFolders:Bool = false, ?absolute:Bool = false):Bool",
   "ex": [
    {
     "code": "deleteFile('data/textFile.txt')",
     "note": {
      "en": "- Deletes file \"mods/My-Mod/data/textFile.txt\".",
      "zh": "删除文件 \"mods/My-Mod/data/textFile.txt\"。"
     }
    },
    {
     "code": "deleteFile('mods/My-Mod/data/textFile.txt', _, true)",
     "note": {
      "en": "- Same as above but with absolute path.",
      "zh": "同上，但使用绝对路径。"
     }
    }
   ],
   "p": [
    {
     "n": "file",
     "d": {
      "en": "- File name path",
      "zh": "文件路径。"
     }
    }
   ],
   "desc": {
    "en": "Returns true if the file existed and was deleted successfully.",
    "zh": "Returns true if the file existed and was deleted successfully."
   },
   "cat": "file"
  },
  {
   "name": "directoryFileList",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Lists files in a directory.",
    "zh": "列出目录中的文件。"
   },
   "sig": "directoryFileList(folder:String):Array<String>",
   "p": [
    {
     "n": "folder",
     "d": {
      "en": "- Absolute folder path.",
      "zh": "绝对文件夹路径。"
     }
    }
   ],
   "desc": {
    "en": "Returns a table with the name of all files inside a mentioned path.",
    "zh": "Returns a table with the name of all files inside a mentioned path."
   },
   "cat": "file"
  },
  {
   "name": "doTweenAlpha",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Tweens an object's alpha.",
    "zh": "补间对象透明度。"
   },
   "sig": "doTweenAlpha(twnTag:String, objTag:String, value:Dynamic, duration:Float, ?ease:String = 'linear'):String",
   "ex": [
    {
     "code": "doTweenAlpha('mySpriteTween', 'mySprite', 0.25, 0.5, 'quadOut')",
     "note": {
      "en": "- Starts a tween on the Alpha of \"mySprite\" Lua Sprite.",
      "zh": "对 \"mySprite\" Lua Sprite 的透明度启动补间。"
     }
    }
   ],
   "p": [
    {
     "n": "twnTag",
     "d": {
      "en": "- Tween tag for the \"onTweenCompleted\" function, it should be unique or it will overwrite the previous one with the same name.",
      "zh": "用于 onTweenCompleted 回调的补间标签，必须唯一，否则会覆盖同名补间。"
     }
    },
    {
     "n": "objTag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Target value at the end of the tween, ranges from 0 to 1.",
      "zh": "补间结束时的目标值，范围为 0 到 1。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- Tween duration.",
      "zh": "补间时长。"
     }
    }
   ],
   "desc": {
    "en": "Starts a simple tween to change the Sprite's Alpha and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag.",
    "zh": "Starts a simple tween to change the Sprite's Alpha and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag."
   },
   "cat": "tween"
  },
  {
   "name": "doTweenAngle",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Tweens an object's angle.",
    "zh": "补间对象角度。"
   },
   "sig": "doTweenAngle(twnTag:String, objTag:String, value:Dynamic, duration:Float, ?ease:String = 'linear'):String",
   "ex": [
    {
     "code": "doTweenAngle('mySpriteTween', 'mySprite', 90, 0.5, 'quadOut')",
     "note": {
      "en": "- Starts a tween on Angle of \"mySprite\" Lua Sprite to set it to 90°.",
      "zh": "对 \"mySprite\" Lua Sprite 的角度启动补间，设为 90°。"
     }
    }
   ],
   "p": [
    {
     "n": "twnTag",
     "d": {
      "en": "- Tween tag for the \"onTweenCompleted\" function, it should be unique or it will overwrite the previous one with the same name.",
      "zh": "用于 onTweenCompleted 回调的补间标签，必须唯一，否则会覆盖同名补间。"
     }
    },
    {
     "n": "objTag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Target value at the end of the tween.",
      "zh": "补间结束时的目标值。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- Tween duration.",
      "zh": "补间时长。"
     }
    }
   ],
   "desc": {
    "en": "Starts a simple tween to change the Sprite's Angle and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag.",
    "zh": "Starts a simple tween to change the Sprite's Angle and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag."
   },
   "cat": "tween"
  },
  {
   "name": "doTweenColor",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Tweens an object's color.",
    "zh": "补间对象颜色。"
   },
   "sig": "doTweenColor(twnTag:String, objTag:String, targetColor:String, duration:Float, ?ease:String = 'linear'):String",
   "ex": [
    {
     "code": "doTweenColor('mySpriteTween', 'mySprite', 'FF0000', 0.5, 'sineOut')",
     "note": {
      "en": "- Starts a tween on \"mySprite\" Lua Sprite to make it red.",
      "zh": "对 \"mySprite\" Lua Sprite 启动补间使其变红。"
     }
    },
    {
     "code": "doTweenColor('mySpriteTween', 'mySprite', 'blue', 0.5, 'sineOut')",
     "note": {
      "en": "- Starts a tween on \"mySprite\" Lua Sprite to make it blue.",
      "zh": "对 \"mySprite\" Lua Sprite 启动补间使其变蓝。"
     }
    }
   ],
   "p": [
    {
     "n": "twnTag",
     "d": {
      "en": "- Tween tag for the \"onTweenCompleted\" function, it should be unique or it will overwrite the previous one with the same name.",
      "zh": "用于 onTweenCompleted 回调的补间标签，必须唯一，否则会覆盖同名补间。"
     }
    },
    {
     "n": "objTag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "targetColor",
     "d": {
      "en": "- Color hexadecimal string or color name.",
      "zh": "颜色十六进制字符串或颜色名称。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- Tween duration.",
      "zh": "补间时长。"
     }
    }
   ],
   "desc": {
    "en": "Starts a simple tween to change the Sprite's Color and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag.",
    "zh": "Starts a simple tween to change the Sprite's Color and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag."
   },
   "cat": "tween"
  },
  {
   "name": "doTweenX",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Tweens an object's X.",
    "zh": "补间对象 X。"
   },
   "sig": "doTweenX(twnTag:String, objTag:String, value:Dynamic, duration:Float, ?ease:String = 'linear'):String",
   "ex": [
    {
     "code": "doTweenX('mySpriteTween', 'mySprite', 1000, 0.5, 'quadOut')",
     "note": {
      "en": "- Starts a tween on the X Position of \"mySprite\" Lua Sprite.",
      "zh": "对 \"mySprite\" Lua Sprite 的 X 位置启动补间。"
     }
    }
   ],
   "p": [
    {
     "n": "twnTag",
     "d": {
      "en": "- Tween tag for the \"onTweenCompleted\" function, it should be unique or it will overwrite the previous one with the same name.",
      "zh": "用于 onTweenCompleted 回调的补间标签，必须唯一，否则会覆盖同名补间。"
     }
    },
    {
     "n": "objTag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Target value at the end of the tween.",
      "zh": "补间结束时的目标值。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- Tween duration.",
      "zh": "补间时长。"
     }
    }
   ],
   "desc": {
    "en": "Starts a simple tween to change the Sprite's X and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag.",
    "zh": "Starts a simple tween to change the Sprite's X and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag."
   },
   "cat": "tween"
  },
  {
   "name": "doTweenY",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Tweens an object's Y.",
    "zh": "补间对象 Y。"
   },
   "sig": "doTweenY(twnTag:String, objTag:String, value:Dynamic, duration:Float, ?ease:String = 'linear'):String",
   "ex": [
    {
     "code": "doTweenY('mySpriteTween', 'mySprite', 500, 0.5, 'quadOut')",
     "note": {
      "en": "- Starts a tween on the Y Position of \"mySprite\" Lua Sprite.",
      "zh": "对 \"mySprite\" Lua Sprite 的 Y 位置启动补间。"
     }
    }
   ],
   "p": [
    {
     "n": "twnTag",
     "d": {
      "en": "- Tween tag for the \"onTweenCompleted\" function, it should be unique or it will overwrite the previous one with the same name.",
      "zh": "用于 onTweenCompleted 回调的补间标签，必须唯一，否则会覆盖同名补间。"
     }
    },
    {
     "n": "objTag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Target value at the end of the tween.",
      "zh": "补间结束时的目标值。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- Tween duration.",
      "zh": "补间时长。"
     }
    }
   ],
   "desc": {
    "en": "Starts a simple tween to change the Sprite's Y and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag.",
    "zh": "Starts a simple tween to change the Sprite's Y and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag."
   },
   "cat": "tween"
  },
  {
   "name": "doTweenZoom",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Tweens a camera's zoom.",
    "zh": "补间相机缩放。"
   },
   "sig": "doTweenZoom(twnTag:String, camera:String, value:Dynamic, duration:Float, ?ease:String = 'linear'):String",
   "ex": [
    {
     "code": "doTweenZoom('testZoomTween', 'game', 1.5, 0.5, 'linear')",
     "note": {
      "en": "",
      "zh": ""
     }
    }
   ],
   "p": [
    {
     "n": "twnTag",
     "d": {
      "en": "- Tween tag for the \"onTweenCompleted\" function, it should be unique or it will overwrite the previous one with the same name.",
      "zh": "用于 onTweenCompleted 回调的补间标签，必须唯一，否则会覆盖同名补间。"
     }
    },
    {
     "n": "camera",
     "d": {
      "en": "- Can be \"game\", \"hud\" or \"other\".",
      "zh": "可以是 \"game\"、\"hud\" 或 \"other\"。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Target value at the end of the tween.",
      "zh": "补间结束时的目标值。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- Tween duration.",
      "zh": "补间时长。"
     }
    }
   ],
   "desc": {
    "en": "Starts a simple tween to change the Camera's Zoom and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag.",
    "zh": "Starts a simple tween to change the Camera's Zoom and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag."
   },
   "cat": "tween"
  },
  {
   "name": "doesLuaSpriteExist",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine alias of luaSpriteExists(): whether a Lua sprite with this tag exists.",
    "zh": "luaSpriteExists() 的 SeiunEngine 别名：该 tag 的 Lua 精灵是否存在。"
   },
   "sig": "doesLuaSpriteExist(tag:String):Bool",
   "cat": "seiun"
  },
  {
   "name": "doesLuaTextExist",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine alias of luaTextExists(): whether a Lua text with this tag exists.",
    "zh": "luaTextExists() 的 SeiunEngine 别名：该 tag 的 Lua 文本是否存在。"
   },
   "sig": "doesLuaTextExist(tag:String):Bool",
   "cat": "seiun"
  },
  {
   "name": "endSong",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Ends the song and goes to the results screen.",
    "zh": "结束歌曲并进入结算界面。"
   },
   "sig": "Usage: endSong()",
   "desc": {
    "en": "Ends the song, can be cancelled through the Lua/HScript callback \"onEndSong\" to make cutscenes.",
    "zh": "Ends the song, can be cancelled through the Lua/HScript callback \"onEndSong\" to make cutscenes."
   },
   "cat": "playstate"
  },
  {
   "name": "eraseSaveData",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Erases a save file.",
    "zh": "清除存档（0.7.3+）。"
   },
   "sig": "eraseSaveData(save:String):Void",
   "ex": [
    {
     "code": "eraseSaveData('my_mod_savedata')",
     "note": {
      "en": "- Erases \"my_mod_savedata.sol\".",
      "zh": "擦除 \"my_mod_savedata.sol\"。"
     }
    }
   ],
   "p": [
    {
     "n": "save",
     "d": {
      "en": "- Save Data Name.",
      "zh": "存档数据名称。"
     }
    }
   ],
   "desc": {
    "en": "Erases the save file specified.",
    "zh": "Erases the save file specified."
   },
   "cat": "savedata"
  },
  {
   "name": "exitSong",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Leaves the song and returns to Freeplay/Story.",
    "zh": "退出歌曲，返回自由/故事模式。"
   },
   "sig": "exitSong(?skipTransition:Bool = false):Void",
   "desc": {
    "en": "Quits the Song and goes back to Freeplay/Story Mode based on where you started.",
    "zh": "Quits the Song and goes back to Freeplay/Story Mode based on where you started."
   },
   "cat": "playstate"
  },
  {
   "name": "flushSaveData",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Flushes a save file to disk.",
    "zh": "把存档写入磁盘。"
   },
   "sig": "flushSaveData(save:String):Void",
   "ex": [
    {
     "code": "flushSaveData('my_mod_savedata')",
     "note": {
      "en": "- Saves \"my_mod_savedata.sol\".",
      "zh": "保存 \"my_mod_savedata.sol\"。"
     }
    }
   ],
   "p": [
    {
     "n": "save",
     "d": {
      "en": "- Save Data Name, make it unique to avoid overwriting!",
      "zh": "存档数据名称，请保持唯一以免被覆盖！"
     }
    }
   ],
   "desc": {
    "en": "Flushes (Saves) the Save Data, recommended to call this on \"function onDestroy\" in your Lua Script to avoid any changes from being lost.",
    "zh": "Flushes (Saves) the Save Data, recommended to call this on \"function onDestroy\" in your Lua Script to avoid any changes from being lost."
   },
   "cat": "savedata"
  },
  {
   "name": "fpsGlitch",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Shows text on the old FPS counter for duration seconds, then restores the normal reading.",
    "zh": "在旧版 FPS 计数器上显示指定文字，持续 duration 秒后恢复正常显示。"
   },
   "sig": "fpsGlitch(text:String, color:Int, duration:Float):Void",
   "cat": "seiun"
  },
  {
   "name": "gamepadAnalogX",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a gamepad analog stick X.",
    "zh": "返回手柄摇杆 X。"
   },
   "sig": "gamepadAnalogX(id:Int, ?leftStick:Bool = true):Float",
   "ex": [
    {
     "code": "gamepadAnalogX(0)",
     "note": {
      "en": "- Returns Left Analog X of controller #1.",
      "zh": "返回手柄 #1 的左摇杆 X。"
     }
    },
    {
     "code": "gamepadAnalogX(1, false)",
     "note": {
      "en": "- Returns Right X Analog of controller #2.",
      "zh": "返回手柄 #2 的右摇杆 X。"
     }
    }
   ],
   "p": [
    {
     "n": "id",
     "d": {
      "en": "- Controller ID, by detection order.",
      "zh": "手柄 ID，按检测顺序编号。"
     }
    },
    {
     "n": "button",
     "d": {
      "en": "- Left or Right analog? Default is Left (true).",
      "zh": "左摇杆还是右摇杆？默认为左（true）。"
     }
    }
   ],
   "desc": {
    "en": "Returns the Analog X value in a specific controller, ranges from -1 to 1.",
    "zh": "Returns the Analog X value in a specific controller, ranges from -1 to 1."
   },
   "cat": "input"
  },
  {
   "name": "gamepadAnalogY",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a gamepad analog stick Y.",
    "zh": "返回手柄摇杆 Y。"
   },
   "sig": "gamepadAnalogY(id:Int, ?leftStick:Bool = true):Float",
   "p": [
    {
     "n": "id",
     "d": {
      "en": "- Controller ID, by detection order.",
      "zh": "手柄 ID，按检测顺序编号。"
     }
    },
    {
     "n": "button",
     "d": {
      "en": "- Left or Right analog? Default is Left (true).",
      "zh": "左摇杆还是右摇杆？默认为左（true）。"
     }
    }
   ],
   "desc": {
    "en": "Returns the Analog Y value in a specific controller, ranges from -1 to 1.",
    "zh": "Returns the Analog Y value in a specific controller, ranges from -1 to 1."
   },
   "cat": "input"
  },
  {
   "name": "gamepadJustPressed",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether a specific gamepad just pressed a button.",
    "zh": "指定手柄是否刚按下某键。"
   },
   "sig": "gamepadJustPressed(id:Int, button:String):Bool",
   "ex": [
    {
     "code": "gamepadJustPressed(0, 'DPAD_LEFT')",
     "note": {
      "en": "- Pressed Arrow Left in controller #1.",
      "zh": "在手柄 #1 上按了左方向键。"
     }
    },
    {
     "code": "gamepadJustPressed(1, 'X')",
     "note": {
      "en": "- Pressed X in in controller #2.",
      "zh": "在手柄 #2 上按了 X。"
     }
    }
   ],
   "p": [
    {
     "n": "id",
     "d": {
      "en": "- Controller ID, by detection order.",
      "zh": "手柄 ID，按检测顺序编号。"
     }
    },
    {
     "n": "button",
     "d": {
      "en": "- Click here for the full list of buttons.",
      "zh": "点击这里查看完整按键列表。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a specific gamepad button just got pressed in a specific controller.",
    "zh": "Returns whether a specific gamepad button just got pressed in a specific controller."
   },
   "cat": "input"
  },
  {
   "name": "gamepadPressed",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether a specific gamepad holds a button.",
    "zh": "指定手柄是否按住某键。"
   },
   "sig": "gamepadPressed(id:Int, button:String):Bool",
   "p": [
    {
     "n": "id",
     "d": {
      "en": "- Controller ID, by detection order.",
      "zh": "手柄 ID，按检测顺序编号。"
     }
    },
    {
     "n": "button",
     "d": {
      "en": "- Click here for the full list of buttons.",
      "zh": "点击这里查看完整按键列表。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a specific gamepad button is being pressed in a specific controller.",
    "zh": "Returns whether a specific gamepad button is being pressed in a specific controller."
   },
   "cat": "input"
  },
  {
   "name": "gamepadReleased",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether a specific gamepad just released a button.",
    "zh": "指定手柄是否刚松开某键。"
   },
   "sig": "gamepadReleased(id:Int, button:String):Bool",
   "p": [
    {
     "n": "id",
     "d": {
      "en": "- Controller ID, by detection order.",
      "zh": "手柄 ID，按检测顺序编号。"
     }
    },
    {
     "n": "button",
     "d": {
      "en": "- Click here for the full list of buttons.",
      "zh": "点击这里查看完整按键列表。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a specific gamepad button was just released in a specific controller.",
    "zh": "Returns whether a specific gamepad button was just released in a specific controller."
   },
   "cat": "input"
  },
  {
   "name": "getAchievementScore",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns an achievement's score.",
    "zh": "返回成就分数。"
   },
   "sig": "getAchievementScore(name:String):Float",
   "ex": [
    {
     "code": "getAchievementScore('roadkill_enthusiast')",
     "note": {
      "en": "- Will Return the current score of \"Roadkill Enthusiast\".",
      "zh": "返回 \"Roadkill Enthusiast\" 的当前分数。"
     }
    }
   ],
   "p": [
    {
     "n": "name",
     "d": {
      "en": "- Achievement internal name.",
      "zh": "成就内部名称。"
     }
    }
   ],
   "desc": {
    "en": "Returns the score for Achievements with counters (like \"Roadkill Enthusiast\"). Returns -1 and throws an error if the Achievement couldn't be found.",
    "zh": "Returns the score for Achievements with counters (like \"Roadkill Enthusiast\"). Returns -1 and throws an error if the Achievement couldn't be found."
   },
   "cat": "achievements"
  },
  {
   "name": "getCameraFollowX",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns the camera follow X.",
    "zh": "返回相机跟随点 X（1.0.4）。"
   },
   "sig": "Usage: getCameraFollowX()",
   "desc": {
    "en": "Returns Game Camera's follow point X, float value.",
    "zh": "Returns Game Camera's follow point X, float value."
   },
   "cat": "camera"
  },
  {
   "name": "getCameraFollowY",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns the camera follow Y.",
    "zh": "返回相机跟随点 Y（1.0.4）。"
   },
   "sig": "Usage: getCameraFollowY()",
   "desc": {
    "en": "Returns Game Camera's follow point Y, float value.",
    "zh": "Returns Game Camera's follow point Y, float value."
   },
   "cat": "camera"
  },
  {
   "name": "getCameraScrollX",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns the camera scroll X.",
    "zh": "返回相机滚动 X（1.0.4）。"
   },
   "sig": "Usage: getCameraScrollX()",
   "desc": {
    "en": "Returns Game Camera's current scroll X, float value.",
    "zh": "Returns Game Camera's current scroll X, float value."
   },
   "cat": "camera"
  },
  {
   "name": "getCameraScrollY",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns the camera scroll Y.",
    "zh": "返回相机滚动 Y（1.0.4）。"
   },
   "sig": "Usage: getCameraScrollY()",
   "desc": {
    "en": "Returns Game Camera's current scroll Y, float value.",
    "zh": "Returns Game Camera's current scroll Y, float value."
   },
   "cat": "camera"
  },
  {
   "name": "getCharacterX",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a character's group X.",
    "zh": "返回角色组 X。"
   },
   "sig": "getCharacterX(character:String):Float",
   "p": [
    {
     "n": "character",
     "d": {
      "en": "- \"bf\", \"dad\" or \"gf\".",
      "zh": "角色类型：\"bf\"、\"dad\" 或 \"gf\"。"
     }
    }
   ],
   "desc": {
    "en": "Returns a Character Group's X, this will affect all character positions, even if you use \"Change Character\" event.",
    "zh": "Returns a Character Group's X, this will affect all character positions, even if you use \"Change Character\" event."
   },
   "cat": "character"
  },
  {
   "name": "getCharacterY",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a character's group Y.",
    "zh": "返回角色组 Y。"
   },
   "sig": "getCharacterY(character:String):Float",
   "p": [
    {
     "n": "character",
     "d": {
      "en": "- \"bf\", \"dad\" or \"gf\".",
      "zh": "角色类型：\"bf\"、\"dad\" 或 \"gf\"。"
     }
    }
   ],
   "desc": {
    "en": "Returns a Character Group's Y, this will affect all character positions, even if you use \"Change Character\" event.",
    "zh": "Returns a Character Group's Y, this will affect all character positions, even if you use \"Change Character\" event."
   },
   "cat": "character"
  },
  {
   "name": "getColorFromHex",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns an int color from a hex string.",
    "zh": "从十六进制字符串返回颜色整数。"
   },
   "sig": "getColorFromHex(color:String):Int",
   "ex": [
    {
     "code": "getColorFromHex('7F7F7F')",
     "note": {
      "en": "- Returns gray color.",
      "zh": "返回灰色。"
     }
    },
    {
     "code": "getColorFromHex('FF0000')",
     "note": {
      "en": "- Returns red color.",
      "zh": "返回红色。"
     }
    }
   ],
   "p": [
    {
     "n": "color",
     "d": {
      "en": "- Color hexadecimal string or color name.",
      "zh": "颜色十六进制字符串或颜色名称。"
     }
    }
   ],
   "desc": {
    "en": "Turns a color hexadecimal into an Integer value usable in \"setProperty\" and other functions. This differs from FlxColor because it doesn't accept color names and doesn't require a \"#\" before the value.",
    "zh": "Turns a color hexadecimal into an Integer value usable in \"setProperty\" and other functions. This differs from FlxColor because it doesn't accept color names and doesn't require a \"#\" before the value."
   },
   "cat": "uncategorized"
  },
  {
   "name": "getColorFromName",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns an int color from a color name.",
    "zh": "从颜色名称返回颜色整数。"
   },
   "sig": "getColorFromName(color:String):Int",
   "p": [
    {
     "n": "color",
     "d": {
      "en": "- Color hexadecimal string or color name.",
      "zh": "颜色十六进制字符串或颜色名称。"
     }
    }
   ],
   "desc": {
    "en": "Identical function and usage to FlxColor.",
    "zh": "Identical function and usage to FlxColor."
   },
   "cat": "uncategorized"
  },
  {
   "name": "getColorFromString",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns an int color from a string (hex or name).",
    "zh": "从字符串（hex 或名称）返回颜色整数。"
   },
   "sig": "getColorFromString(color:String):Int",
   "p": [
    {
     "n": "color",
     "d": {
      "en": "- Color hexadecimal string or color name.",
      "zh": "颜色十六进制字符串或颜色名称。"
     }
    }
   ],
   "desc": {
    "en": "Identical function and usage to FlxColor.",
    "zh": "Identical function and usage to FlxColor."
   },
   "cat": "uncategorized"
  },
  {
   "name": "getDataFromSave",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Reads a field from a save file.",
    "zh": "读取存档字段。"
   },
   "sig": "getDataFromSave(save:String, field:String, ?defaultValue:Dynamic = null):Dynamic",
   "ex": [
    {
     "code": "getDataFromSave('my_mod_savedata', 'score', 0)",
     "note": {
      "en": "- Returns \"score\" from \"my_mod_savedata.sol\", in case it's missing, it will use 0.",
      "zh": "从 \"my_mod_savedata.sol\" 返回 \"score\"，若缺失则返回 0。"
     }
    }
   ],
   "p": [
    {
     "n": "save",
     "d": {
      "en": "- Save Data Name.",
      "zh": "存档数据名称。"
     }
    },
    {
     "n": "field",
     "d": {
      "en": "- Field/Property to get from the Save Data loaded.",
      "zh": "要从已加载的存档数据中获取的字段/属性。"
     }
    }
   ],
   "desc": {
    "en": "Returns a field data from the Save file specified.",
    "zh": "Returns a field data from the Save file specified."
   },
   "cat": "savedata"
  },
  {
   "name": "getFileTranslation",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a translated asset path.",
    "zh": "返回翻译后的资源路径。"
   },
   "sig": "getFileTranslation(key:String):String",
   "ex": [
    {
     "code": "getFileTranslation('images/mainmenu/menu_story_mode')",
     "note": {
      "en": "- If your game is in Portuguese, it should return \"images/pt-BR/mainmenu/menu_story_mode\".",
      "zh": "若游戏为葡萄牙语，应返回 \"images/pt-BR/mainmenu/menu_story_mode\"。"
     }
    }
   ],
   "p": [
    {
     "n": "key",
     "d": {
      "en": "- Original asset path for English (Default) language.",
      "zh": "英语（默认）语言的原始资源路径。"
     }
    }
   ],
   "desc": {
    "en": "Returns the translation key for assets path.",
    "zh": "Returns the translation key for assets path."
   },
   "cat": "translations"
  },
  {
   "name": "getFpsStyle",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Returns \"old\" or \"new\" for the FPS counter style currently in use.",
    "zh": "返回当前 FPS 计数器样式：\"old\" 或 \"new\"。"
   },
   "sig": "getFpsStyle():String",
   "cat": "seiun"
  },
  {
   "name": "getGlobalFromScript",
   "v": {
    "063": true,
    "073": true,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Reads a global from another script.",
    "zh": "读取另一个脚本的全局变量。"
   },
   "cat": "script"
  },
  {
   "name": "getGlobals",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": false
   },
   "cat": "script",
   "d": {
    "en": "Commented out in every engine source; not actually callable.",
    "zh": "在所有引擎源码中都被注释掉了，实际不可调用。"
   }
  },
  {
   "name": "getGraphicMidpointX",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns an object's graphic midpoint X.",
    "zh": "返回对象贴图中心点 X。"
   },
   "sig": "getGraphicMidpointX(tag:String):Float",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "getGraphicMidpointY",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns an object's graphic midpoint Y.",
    "zh": "返回对象贴图中心点 Y。"
   },
   "sig": "getGraphicMidpointY(tag:String):Float",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "getHaxeVar",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Reads a variable from the Haxe environment.",
    "zh": "读取 Haxe 环境变量。"
   },
   "sig": "getHaxeVar(varName:String):Dynamic",
   "cat": "script"
  },
  {
   "name": "getHealth",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns the player's health.",
    "zh": "返回玩家血量。"
   },
   "sig": "Usage: getHealth()",
   "cat": "score"
  },
  {
   "name": "getHits",
   "v": {
    "063": true,
    "073": true,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Returns the hit count.",
    "zh": "返回命中数。"
   },
   "cat": "script"
  },
  {
   "name": "getLanguage",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: returns a translated string by key.",
    "zh": "SeiunEngine 专属：按 key 返回本地化文本。"
   },
   "sig": "getLanguage(key:String, ?defaultText:String):Dynamic",
   "cat": "translations"
  },
  {
   "name": "getMania",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: returns the current mania (key count).",
    "zh": "SeiunEngine 专属：返回当前键位数。"
   },
   "sig": "getMania():Int",
   "cat": "uncategorized"
  },
  {
   "name": "getMidpointX",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns an object's midpoint X.",
    "zh": "返回对象中心点 X。"
   },
   "sig": "getMidpointX(tag:String):Float",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "getMidpointY",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns an object's midpoint Y.",
    "zh": "返回对象中心点 Y。"
   },
   "sig": "getMidpointY(tag:String):Float",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "getMisses",
   "v": {
    "063": true,
    "073": true,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Returns the miss count.",
    "zh": "返回漏键数。"
   },
   "cat": "script"
  },
  {
   "name": "getModSetting",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Reads a mod setting from data/settings.json.",
    "zh": "读取模组 data/settings.json 设置（0.7.3+）。"
   },
   "sig": "getModSetting(saveTag:String, ?modName:String = null):Dynamic",
   "ex": [
    {
     "code": "getModSetting('testbool')",
     "note": {
      "en": "- Returns the value from \"testbool\" setting, which is a boolean, returning either true or false.",
      "zh": "返回 \"testbool\" 设置的值，它是布尔值，返回 true 或 false。"
     }
    },
    {
     "code": "getModSetting('testnumber')",
     "note": {
      "en": "- Returns the value from \"testnumber\" setting, which is an integer, returning a number.",
      "zh": "返回 \"testnumber\" 设置的值，它是整数，返回一个数字。"
     }
    },
    {
     "code": "getModSetting('testkey')",
     "note": {
      "en": "- Returns the keys from \"testkey\", which is a table value with Gamepad and Keyboard inputs, check this snippet for using it properly.",
      "zh": "返回 \"testkey\" 的按键，它是包含手柄与键盘输入的表格，请查看该片段了解正确用法。"
     }
    }
   ],
   "p": [
    {
     "n": "saveTag",
     "d": {
      "en": "- In settings.json, this is the \"save\" key in your Custom Setting.",
      "zh": "在 settings.json 中，这是你的自定义设置的 \"save\" 键。"
     }
    }
   ],
   "desc": {
    "en": "Returns the value saved for a Mod Setting from a properly configured \"settings.json\".",
    "zh": "Returns the value saved for a Mod Setting from a properly configured \"settings.json\"."
   },
   "cat": "uncategorized"
  },
  {
   "name": "getMouseX",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns the mouse X on a camera.",
    "zh": "返回鼠标在相机上的 X。"
   },
   "sig": "getMouseX(camera:String = 'game'):Float",
   "ex": [
    {
     "code": "getMouseX()",
     "note": {
      "en": "- Mouse X on Game Camera.",
      "zh": "游戏镜头上的鼠标 X。"
     }
    },
    {
     "code": "getMouseX('hud')",
     "note": {
      "en": "- Mouse X on HUD Camera.",
      "zh": "HUD 镜头上的鼠标 X。"
     }
    }
   ],
   "p": [
    {
     "n": "camera",
     "d": {
      "en": "- Can be \"game\", \"hud\" or \"other\".",
      "zh": "可以是 \"game\"、\"hud\" 或 \"other\"。"
     }
    }
   ],
   "desc": {
    "en": "Returns Mouse's Screen X from a Camera.",
    "zh": "Returns Mouse's Screen X from a Camera."
   },
   "cat": "input"
  },
  {
   "name": "getMouseY",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns the mouse Y on a camera.",
    "zh": "返回鼠标在相机上的 Y。"
   },
   "sig": "getMouseY(camera:String = 'game'):Float",
   "p": [
    {
     "n": "camera",
     "d": {
      "en": "- Can be \"game\", \"hud\" or \"other\".",
      "zh": "可以是 \"game\"、\"hud\" 或 \"other\"。"
     }
    }
   ],
   "desc": {
    "en": "Returns Mouse's Screen Y from a Camera.",
    "zh": "Returns Mouse's Screen Y from a Camera."
   },
   "cat": "input"
  },
  {
   "name": "getObjectOrder",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns an object's index in a group/array.",
    "zh": "返回对象在 Group/数组中的下标。"
   },
   "sig": "getObjectOrder(tag:String, ?group:String = null):Int",
   "ex": [
    {
     "code": "getObjectOrder('boyfriendGroup')",
     "note": {
      "en": "- Returns the object layer of the Player's Character Group.",
      "zh": "返回玩家角色组的对象层级。"
     }
    },
    {
     "code": "getObjectOrder('scoreTxt', 'uiGroup')",
     "note": {
      "en": "- Returns the object layer of the Score Text in its group.",
      "zh": "返回分数文本在其组中的对象层级。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "getPixelColor",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns the pixel color at a position on an object.",
    "zh": "读取对象上某像素的颜色。"
   },
   "sig": "getPixelColor(tag:String, x:Int, y:Int):Int",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    },
    {
     "n": "x",
     "d": {
      "en": "- Pixel X of the Graphic.",
      "zh": "图形的像素 X。"
     }
    },
    {
     "n": "y",
     "d": {
      "en": "- Pixel Y of the Graphic.",
      "zh": "图形的像素 Y。"
     }
    }
   ],
   "desc": {
    "en": "Gets the color of a pixel in a Sprite's Graphic. Returns the color's integer value, if invalid, it returns black. tag - Variable name of the instance or Lua Object nametag. x - Pixel X of the Graphic. y - Pixel Y of the Graphic. Note: Sprites will require to have their GPU Caching turned off for it to work.",
    "zh": "Gets the color of a pixel in a Sprite's Graphic. Returns the color's integer value, if invalid, it returns black. tag - Variable name of the instance or Lua Object nametag. x - Pixel X of the Graphic. y - Pixel Y of the Graphic. Note: Sprites will require to have their GPU Caching turned off for it to work."
   },
   "cat": "reflection"
  },
  {
   "name": "getPlayer",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Returns a player's entry in the room state by session id.",
    "zh": "按会话 ID 返回某玩家在房间状态中的条目。"
   },
   "sig": "getPlayer(playerSID:String):Dynamic",
   "cat": "online"
  },
  {
   "name": "getPlayerAccuracy",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Returns a player's accuracy as a percentage.",
    "zh": "返回某玩家的准确率（百分比）。"
   },
   "sig": "getPlayerAccuracy(playerSID:String):Float",
   "cat": "online"
  },
  {
   "name": "getPlayerRating",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Returns a player's rating letter (for example \"S\").",
    "zh": "返回某玩家的评级字母（例如 \"S\"）。"
   },
   "sig": "getPlayerRating(playerSID:String):String",
   "cat": "online"
  },
  {
   "name": "getPlayerSelf",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Returns the local player's entry in the room state.",
    "zh": "返回本地玩家在房间状态中的条目。"
   },
   "sig": "getPlayerSelf():Dynamic",
   "cat": "online"
  },
  {
   "name": "getPlayerSelfSID",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Returns the local player's session id.",
    "zh": "返回本地玩家的会话 ID。"
   },
   "sig": "getPlayerSelfSID():String",
   "cat": "online"
  },
  {
   "name": "getProperty",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Gets a property from the current instance, supports dot paths and maps.",
    "zh": "获取当前实例的属性，支持点路径与 Map。"
   },
   "sig": "getProperty(variable:String, ?allowMaps:Bool = false):Dynamic",
   "ex": [
    {
     "code": "getProperty('dad.scale.x')",
     "note": {
      "en": "- Can return \"1.0\", for example.",
      "zh": "例如可能返回 \"1.0\"。"
     }
    },
    {
     "code": "getProperty('singAnimations[0]')",
     "note": {
      "en": "- Normally returns \"singLEFT\".",
      "zh": "通常返回 \"singLEFT\"。"
     }
    },
    {
     "code": "getProperty('boyfriend.animOffsets.idle', true)",
     "note": {
      "en": "- Can return a table of \"{0, 0}\", for example.",
      "zh": "例如可能返回 \"{0, 0}\" 表格。"
     }
    }
   ],
   "p": [
    {
     "n": "variable",
     "d": {
      "en": "- Variable or Property.",
      "zh": "变量或属性。"
     }
    }
   ],
   "desc": {
    "en": "Returns the value of a property or variable inside PlayState, a variable saved through \"setVar\" or a Lua Sprite/Text.",
    "zh": "Returns the value of a property or variable inside PlayState, a variable saved through \"setVar\" or a Lua Sprite/Text."
   },
   "cat": "reflection"
  },
  {
   "name": "getPropertyAdvanced",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": false
   },
   "cat": "script",
   "d": {
    "en": "Commented out in every engine source; not actually callable.",
    "zh": "在所有引擎源码中都被注释掉了，实际不可调用。"
   }
  },
  {
   "name": "getPropertyFromClass",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Gets a static property from a Haxe class.",
    "zh": "获取 Haxe 类的静态属性。"
   },
   "sig": "getPropertyFromClass(classVar:String, variable:String, ?allowMaps:Bool = false):Dynamic",
   "ex": [
    {
     "code": "getPropertyFromClass('backend.ClientPrefs', 'data.downScroll')",
     "note": {
      "en": "- Will return the current Downscroll option value, either \"true\" or \"false\".",
      "zh": "返回当前下落模式选项值，\"true\" 或 \"false\"。"
     }
    },
    {
     "code": "getPropertyFromClass('states.PlayState', 'SONG.player1')",
     "note": {
      "en": "- Will return the Player character's name from the Chart, which is a string.",
      "zh": "从谱面返回玩家角色名称，为字符串。"
     }
    }
   ],
   "p": [
    {
     "n": "classVar",
     "d": {
      "en": "- Class variable based on the source folder structure.",
      "zh": "基于源码目录结构的类变量。"
     }
    },
    {
     "n": "variable",
     "d": {
      "en": "- Variable or Property.",
      "zh": "变量或属性。"
     }
    }
   ],
   "desc": {
    "en": "Returns the value of a property inside a class.",
    "zh": "Returns the value of a property inside a class."
   },
   "cat": "reflection"
  },
  {
   "name": "getPropertyFromGroup",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Gets a property from a group/array member.",
    "zh": "获取 Group/数组某个成员的属性。"
   },
   "sig": "getPropertyFromGroup(variable:String, index:Int, property:Dynamic, ?allowMaps:Bool = false):Dynamic",
   "ex": [
    {
     "code": "getPropertyFromGroup('playerStrums', 1, 'animation.curAnim.name')",
     "note": {
      "en": "- Will return the current animation name of the Player's Down Note.",
      "zh": "返回玩家下方向音符当前的动画名。"
     }
    },
    {
     "code": "getPropertyFromGroup('unspawnNotes', 0, 'extraData.testVar', true)",
     "note": {
      "en": "- Lua equivalent of unspawnNotes[0].extraData.get('testVar').",
      "zh": "相当于 unspawnNotes[0].extraData.get('testVar') 的 Lua 写法。"
     }
    }
   ],
   "p": [
    {
     "n": "variable",
     "d": {
      "en": "- Group variable.",
      "zh": "分组变量。"
     }
    },
    {
     "n": "index",
     "d": {
      "en": "- Index of a member of the group you put in the previous argument.",
      "zh": "上一个参数指定的组中成员的索引。"
     }
    },
    {
     "n": "property",
     "d": {
      "en": "- Property of the selected member of the group.",
      "zh": "所选组成员（对象）的属性。"
     }
    }
   ],
   "desc": {
    "en": "Returns the value of a property of a member inside a FlxTypedGroup/FlxSpriteGroup.",
    "zh": "Returns the value of a property of a member inside a FlxTypedGroup/FlxSpriteGroup."
   },
   "cat": "reflection"
  },
  {
   "name": "getPropertyLuaSprite",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Gets a property from a Lua sprite (deprecated).",
    "zh": "读取 Lua 精灵属性（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "getRandomBool",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a random boolean with a chance percent.",
    "zh": "按概率返回随机布尔。"
   },
   "sig": "getRandomBool(?chance:Float = 50):Bool",
   "ex": [
    {
     "code": "getRandomBool(75)",
     "note": {
      "en": "- 75% chance of being true.",
      "zh": "有 75% 的概率为 true。"
     }
    }
   ],
   "p": [
    {
     "n": "chance",
     "d": {
      "en": "- Ranges from 0 to 100. Defaults to 50%",
      "zh": "范围为 0 到 100，默认为 50%。"
     }
    }
   ],
   "desc": {
    "en": "Randomizer that returns either \"true\" or \"false\".",
    "zh": "Randomizer that returns either \"true\" or \"false\"."
   },
   "cat": "uncategorized"
  },
  {
   "name": "getRandomFloat",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a random float in a range, with exclusions.",
    "zh": "在范围内返回随机浮点，可排除指定值。"
   },
   "sig": "getRandomFloat(min:Float, ?max:Float = 1, ?exclude:String = ''):Float",
   "ex": [
    {
     "code": "getRandomFloat(-45, 45)",
     "note": {
      "en": "- Chooses a random number between -45 and 45.",
      "zh": "在 -45 到 45 之间选一个随机数。"
     }
    },
    {
     "code": "getRandomFloat(-1.5, 1.5, '0'",
     "note": {
      "en": ") - Chooses a random number between -1.5 and 1.5 that aren't 0.",
      "zh": ") - 在 -1.5 到 1.5 之间选一个非 0 的随机数。"
     }
    }
   ],
   "p": [
    {
     "n": "min",
     "d": {
      "en": "- Minimal number to randomize.",
      "zh": "随机的最小值。"
     }
    }
   ],
   "desc": {
    "en": "Randomizer that returns a float value.",
    "zh": "Randomizer that returns a float value."
   },
   "cat": "uncategorized"
  },
  {
   "name": "getRandomInt",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a random integer in a range, with exclusions.",
    "zh": "在范围内返回随机整数，可排除指定值。"
   },
   "sig": "getRandomInt(min:Int, ?max:Int = FlxMath.MAX_VALUE_INT, ?exclude:String = ''):Int",
   "ex": [
    {
     "code": "getRandomInt(1, 5)",
     "note": {
      "en": "- Chooses a random number between 1 and 5.",
      "zh": "在 1 到 5 之间选一个随机数。"
     }
    },
    {
     "code": "getRandomInt(1, 8, '3, 4'",
     "note": {
      "en": ") - Chooses a random number between 1 and 8 that aren't 3 or 4.",
      "zh": ") - 在 1 到 8 之间选一个非 3 或 4 的随机数。"
     }
    }
   ],
   "p": [
    {
     "n": "min",
     "d": {
      "en": "- Minimal number to randomize.",
      "zh": "随机的最小值。"
     }
    }
   ],
   "desc": {
    "en": "Randomizer that returns an integer value.",
    "zh": "Randomizer that returns an integer value."
   },
   "cat": "uncategorized"
  },
  {
   "name": "getRoomState",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Returns the live room state: players, song, folder, diff, modDir, modURL, isPrivate, isStarted and anarchyMode. Prefer this over the deprecated getState* getters.",
    "zh": "返回当前房间状态对象：players、song、folder、diff、modDir、modURL、isPrivate、isStarted、anarchyMode。优先用它代替已弃用的 getState* 系列。"
   },
   "sig": "getRoomState():Dynamic",
   "cat": "online"
  },
  {
   "name": "getRunningScripts",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns the list of running Lua scripts.",
    "zh": "返回正在运行的 Lua 脚本列表。"
   },
   "sig": "Usage: getRunningScripts()",
   "desc": {
    "en": "Returns a table with the path of all Lua Scripts running.",
    "zh": "Returns a table with the path of all Lua Scripts running."
   },
   "cat": "script"
  },
  {
   "name": "getScore",
   "v": {
    "063": true,
    "073": true,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Returns the score.",
    "zh": "返回分数。"
   },
   "cat": "script"
  },
  {
   "name": "getScreenPositionX",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns an object's screen X.",
    "zh": "返回对象屏幕坐标 X。"
   },
   "sig": "getScreenPositionX(tag:String, ?camera:String = 'game'):Float",
   "ex": [
    {
     "code": "getScreenPositionX('mySprite')",
     "note": {
      "en": "- Object position on Game Camera.",
      "zh": "对象在游戏镜头上的位置。"
     }
    },
    {
     "code": "getScreenPositionX('mySprite', 'hud')",
     "note": {
      "en": "- Object position on HUD Camera.",
      "zh": "对象在 HUD 镜头上的位置。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "getScreenPositionY",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns an object's screen Y.",
    "zh": "返回对象屏幕坐标 Y。"
   },
   "sig": "getScreenPositionY(tag:String, ?camera:String = 'game'):Float",
   "ex": [
    {
     "code": "getScreenPositionY('mySprite')",
     "note": {
      "en": "- Object position on Game Camera.",
      "zh": "对象在游戏镜头上的位置。"
     }
    },
    {
     "code": "getScreenPositionY('mySprite', 'hud')",
     "note": {
      "en": "- Object position on HUD Camera.",
      "zh": "对象在 HUD 镜头上的位置。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "getShaderBool",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Reads a bool shader parameter.",
    "zh": "读取着色器布尔参数。"
   },
   "sig": "getShaderBool(tag:String, prop:String):Bool",
   "ex": [
    {
     "code": "getShaderBool('mySprite', 'iVar')",
     "note": {
      "en": "- Returns the value of an uniform variable named \"iVar\" from a Lua Sprite named \"mySprite\".",
      "zh": "从名为 \"mySprite\" 的 Lua Sprite 返回名为 \"iVar\" 的 uniform 变量的值。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "prop",
     "d": {
      "en": "- Uniform variable name.",
      "zh": "Uniform 变量名。"
     }
    }
   ],
   "desc": {
    "en": "Returns an \"uniform bool\" shader variable's value.",
    "zh": "Returns an \"uniform bool\" shader variable's value."
   },
   "cat": "shaders"
  },
  {
   "name": "getShaderBoolArray",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Reads a bool array shader parameter.",
    "zh": "读取着色器布尔数组参数。"
   },
   "sig": "getShaderBoolArray(tag:String, prop:String):Array<Bool>",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "prop",
     "d": {
      "en": "- Uniform variable name.",
      "zh": "Uniform 变量名。"
     }
    }
   ],
   "desc": {
    "en": "Returns an \"uniform bool\" shader variable's array values.",
    "zh": "Returns an \"uniform bool\" shader variable's array values."
   },
   "cat": "shaders"
  },
  {
   "name": "getShaderFloat",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Reads a float shader parameter.",
    "zh": "读取着色器浮点参数。"
   },
   "sig": "getShaderFloat(tag:String, prop:String):Float",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "prop",
     "d": {
      "en": "- Uniform variable name.",
      "zh": "Uniform 变量名。"
     }
    }
   ],
   "desc": {
    "en": "Returns an \"uniform float\" shader variable's value.",
    "zh": "Returns an \"uniform float\" shader variable's value."
   },
   "cat": "shaders"
  },
  {
   "name": "getShaderFloatArray",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Reads a float array shader parameter.",
    "zh": "读取着色器浮点数组参数。"
   },
   "sig": "getShaderFloatArray(tag:String, prop:String):Array<Float>",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "prop",
     "d": {
      "en": "- Uniform variable name.",
      "zh": "Uniform 变量名。"
     }
    }
   ],
   "desc": {
    "en": "Returns an \"uniform float\", \"uniform vec2\", \"uniform vec3\" or \"uniform vec4\" shader variable's array values.",
    "zh": "Returns an \"uniform float\", \"uniform vec2\", \"uniform vec3\" or \"uniform vec4\" shader variable's array values."
   },
   "cat": "shaders"
  },
  {
   "name": "getShaderInt",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Reads an int shader parameter.",
    "zh": "读取着色器整数参数。"
   },
   "sig": "getShaderInt(tag:String, prop:String):Int",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "prop",
     "d": {
      "en": "- Uniform variable name.",
      "zh": "Uniform 变量名。"
     }
    }
   ],
   "desc": {
    "en": "Returns an \"uniform int\" shader variable's value.",
    "zh": "Returns an \"uniform int\" shader variable's value."
   },
   "cat": "shaders"
  },
  {
   "name": "getShaderIntArray",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Reads an int array shader parameter.",
    "zh": "读取着色器整数数组参数。"
   },
   "sig": "getShaderIntArray(tag:String, prop:String):Array<Int>",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "prop",
     "d": {
      "en": "- Uniform variable name.",
      "zh": "Uniform 变量名。"
     }
    }
   ],
   "desc": {
    "en": "Returns an \"uniform int\" shader variable's array values.",
    "zh": "Returns an \"uniform int\" shader variable's array values."
   },
   "cat": "shaders"
  },
  {
   "name": "getSongPosition",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns the current song position in milliseconds.",
    "zh": "返回当前歌曲时间（毫秒）。"
   },
   "sig": "Usage: getSongPosition()",
   "desc": {
    "en": "Returns the current song position, in milliseconds.",
    "zh": "Returns the current song position, in milliseconds."
   },
   "cat": "playstate"
  },
  {
   "name": "getSoundPitch",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a sound's pitch.",
    "zh": "返回声音音调。"
   },
   "sig": "getSoundPitch(tag:String):Float",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sound nametag, use \"null\" for the Music from \"playMusic\".",
      "zh": "Lua 声音标签名，要指向 playMusic 播放的音乐时用 \"null\"。"
     }
    }
   ],
   "desc": {
    "en": "Returns a Lua Sound's pitch shift, if missing, it returns 1.",
    "zh": "Returns a Lua Sound's pitch shift, if missing, it returns 1."
   },
   "cat": "sound"
  },
  {
   "name": "getSoundTime",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a sound's play time (ms).",
    "zh": "返回声音播放时间（毫秒）。"
   },
   "sig": "getSoundTime(tag:String):Float",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sound nametag, use \"null\" for the Music from \"playMusic\".",
      "zh": "Lua 声音标签名，要指向 playMusic 播放的音乐时用 \"null\"。"
     }
    }
   ],
   "desc": {
    "en": "Returns a Lua Sound's time position, if missing, it returns 0.",
    "zh": "Returns a Lua Sound's time position, if missing, it returns 0."
   },
   "cat": "sound"
  },
  {
   "name": "getSoundVolume",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a sound's volume.",
    "zh": "返回声音音量。"
   },
   "sig": "getSoundVolume(tag:String):Float",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sound nametag, use \"null\" for the Music from \"playMusic\".",
      "zh": "Lua 声音标签名，要指向 playMusic 播放的音乐时用 \"null\"。"
     }
    }
   ],
   "desc": {
    "en": "Returns a Lua Sound's volume, if missing, it returns 0.",
    "zh": "Returns a Lua Sound's volume, if missing, it returns 0."
   },
   "cat": "sound"
  },
  {
   "name": "getStateDiff",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Deprecated: the room's difficulty. Use getRoomState().diff.",
    "zh": "已弃用：房间的难度。请用 getRoomState().diff。"
   },
   "sig": "getStateDiff():String",
   "cat": "online"
  },
  {
   "name": "getStateFolder",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Deprecated: the room's song folder. Use getRoomState().folder.",
    "zh": "已弃用：房间的歌曲文件夹。请用 getRoomState().folder。"
   },
   "sig": "getStateFolder():String",
   "cat": "online"
  },
  {
   "name": "getStateIsPrivate",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Deprecated: whether the room is private. Use getRoomState().isPrivate.",
    "zh": "已弃用：房间是否为私有。请用 getRoomState().isPrivate。"
   },
   "sig": "getStateIsPrivate():Bool",
   "cat": "online"
  },
  {
   "name": "getStateIsStarted",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Deprecated: whether the room has started. Use getRoomState().isStarted.",
    "zh": "已弃用：房间是否已开始。请用 getRoomState().isStarted。"
   },
   "sig": "getStateIsStarted():Bool",
   "cat": "online"
  },
  {
   "name": "getStateModDir",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Deprecated: the room's mod directory. Use getRoomState().modDir.",
    "zh": "已弃用：房间的模组目录。请用 getRoomState().modDir。"
   },
   "sig": "getStateModDir():String",
   "cat": "online"
  },
  {
   "name": "getStateModURL",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Deprecated: the room's mod download URL. Use getRoomState().modURL.",
    "zh": "已弃用：房间的模组下载地址。请用 getRoomState().modURL。"
   },
   "sig": "getStateModURL():String",
   "cat": "online"
  },
  {
   "name": "getStateName",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: returns the current state class name.",
    "zh": "SeiunEngine 专属：返回当前状态类名。"
   },
   "sig": "getStateName():String",
   "cat": "substate"
  },
  {
   "name": "getStateSong",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Deprecated: the room's song name. Use getRoomState().song.",
    "zh": "已弃用：房间的歌曲名。请用 getRoomState().song。"
   },
   "sig": "getStateSong():String",
   "cat": "online"
  },
  {
   "name": "getSubStateName",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: returns the current substate class name.",
    "zh": "SeiunEngine 专属：返回当前子状态类名。"
   },
   "sig": "getSubStateName():String",
   "cat": "substate"
  },
  {
   "name": "getTextFont",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a text object's font path.",
    "zh": "返回文本字体路径。"
   },
   "sig": "getTextFont(tag:String):String",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Text instance variable/Lua Text nametag.",
      "zh": "文本实例变量/Lua Text 标签名。"
     }
    }
   ],
   "desc": {
    "en": "Returns the Text's font path. Throws an error if the text object is missing and returns null.",
    "zh": "Returns the Text's font path. Throws an error if the text object is missing and returns null."
   },
   "cat": "text"
  },
  {
   "name": "getTextFromFile",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Reads a text file (mod folders → assets).",
    "zh": "读取文本文件（模组目录 → assets）。"
   },
   "sig": "getTextFromFile(path:String, ?ignoreModFolders:Bool = false):String",
   "ex": [
    {
     "code": "getTextFromFile('data/textFile.txt')",
     "note": {
      "en": "- Will try to load \"mods/My-Mod/data/textFile.txt\".",
      "zh": "会尝试加载 \"mods/My-Mod/data/textFile.txt\"。"
     }
    }
   ],
   "p": [
    {
     "n": "file",
     "d": {
      "en": "- File name path.",
      "zh": "文件路径。"
     }
    }
   ],
   "desc": {
    "en": "Loads a File as text and returns its content. If the file couldn't be found, it will return null.",
    "zh": "Loads a File as text and returns its content. If the file couldn't be found, it will return null."
   },
   "cat": "file"
  },
  {
   "name": "getTextSize",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a text object's font size.",
    "zh": "返回文本字号。"
   },
   "sig": "getTextSize(tag:String):Int",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Text instance variable/Lua Text nametag.",
      "zh": "文本实例变量/Lua Text 标签名。"
     }
    }
   ],
   "desc": {
    "en": "Returns the Text's font size. Throws an error if the text object is missing and returns -1.",
    "zh": "Returns the Text's font size. Throws an error if the text object is missing and returns -1."
   },
   "cat": "text"
  },
  {
   "name": "getTextString",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a text object's string.",
    "zh": "返回文本内容。"
   },
   "sig": "getTextString(tag:String):String",
   "ex": [
    {
     "code": "getTextString('myText')",
     "note": {
      "en": "- Returns the Text string from a Lua Text named \"myText\".",
      "zh": "从名为 \"myText\" 的 Lua Text 返回文本字符串。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Text instance variable/Lua Text nametag.",
      "zh": "文本实例变量/Lua Text 标签名。"
     }
    }
   ],
   "desc": {
    "en": "Returns the Text's string. Throws an error if the text object is missing and returns null.",
    "zh": "Returns the Text's string. Throws an error if the text object is missing and returns null."
   },
   "cat": "text"
  },
  {
   "name": "getTextWidth",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a text object's field width.",
    "zh": "返回文本域宽度。"
   },
   "sig": "getTextWidth(tag:String):Int",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Text instance variable/Lua Text nametag.",
      "zh": "文本实例变量/Lua Text 标签名。"
     }
    }
   ],
   "desc": {
    "en": "Returns the Text's max width. Throws an error if the text object is missing and returns 0.",
    "zh": "Returns the Text's max width. Throws an error if the text object is missing and returns 0."
   },
   "cat": "text"
  },
  {
   "name": "getTranslationPhrase",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns a translated phrase by key.",
    "zh": "按 key 返回翻译文本。"
   },
   "sig": "getTranslationPhrase(key:String, ?defaultPhrase:String, ?args:Array<Dynamic> = null):String",
   "ex": [
    {
     "code": "getTranslationPhrase('This is a Test')",
     "note": {
      "en": "- This will load translation phrase \"this_is_a_test\".",
      "zh": "会加载翻译短语 \"this_is_a_test\"。"
     }
    },
    {
     "code": "getTranslationPhrase('test_phrase', 'This is a Test')",
     "note": {
      "en": "- This will load translation phrase \"test_phrase\", if missing, it will use \"This is a Test\".",
      "zh": "会加载翻译短语 \"test_phrase\"，若缺失则使用 \"This is a Test\"。"
     }
    },
    {
     "code": "getTranslationPhrase('test_phrase', 'Test: {1}', {someVariableHere})",
     "note": {
      "en": "- This will load translation phrase \"this_is_a_test\", and replace \"{1}\", \"{2}\"... with the values inside the table in its order.",
      "zh": "会加载翻译短语 \"this_is_a_test\"，并按顺序用表格中的值替换 \"{1}\"、\"{2}\" 等。"
     }
    }
   ],
   "p": [
    {
     "n": "key",
     "d": {
      "en": "- Translation key name.",
      "zh": "翻译键名。"
     }
    }
   ],
   "desc": {
    "en": "Returns the translation key for phrases.",
    "zh": "Returns the translation key for phrases."
   },
   "cat": "translations"
  },
  {
   "name": "getVar",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Reads a value from the script variables.",
    "zh": "读取脚本变量表中的值（0.7.3+）。"
   },
   "sig": "getVar(varName:String):Dynamic",
   "ex": [
    {
     "code": "getVar('storedValue')",
     "note": {
      "en": "- Returns the value saved from using \"setVar\".",
      "zh": "返回用 \"setVar\" 保存的值。"
     }
    }
   ],
   "p": [
    {
     "n": "varName",
     "d": {
      "en": "- Variable name to get.",
      "zh": "要获取的变量名。"
     }
    }
   ],
   "desc": {
    "en": "Returns the named stored variable.",
    "zh": "Returns the named stored variable."
   },
   "cat": "script"
  },
  {
   "name": "hasRoomPerms",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Whether the local player may change room settings (owner or granted permission).",
    "zh": "本地玩家是否有权修改房间设置（房主或被授予权限）。"
   },
   "sig": "hasRoomPerms():Bool",
   "cat": "online"
  },
  {
   "name": "initLuaShader",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Loads a GLSL shader pair (frag/vert).",
    "zh": "加载 GLSL 着色器（frag/vert）。"
   },
   "sig": "initLuaShader(name:String):Bool",
   "ex": [
    {
     "code": "initLuaShader('pixelate')",
     "note": {
      "en": "- Preloads \"mods/My-Mod/shaders/pixelate.frag\".",
      "zh": "预加载 \"mods/My-Mod/shaders/pixelate.frag\"。"
     }
    }
   ],
   "p": [
    {
     "n": "name",
     "d": {
      "en": "- Shader .vert/.frag name, don't include the extension!",
      "zh": "着色器 .vert/.frag 名称，不要包含扩展名！"
     }
    }
   ],
   "desc": {
    "en": "Preloads a Shader .vert/.frag inside \"shaders/\" folder, might be good for intensive shaders but it's generally not needed. Returns \"true\" if the operation was successful.",
    "zh": "Preloads a Shader .vert/.frag inside \"shaders/\" folder, might be good for intensive shaders but it's generally not needed. Returns \"true\" if the operation was successful."
   },
   "cat": "shaders"
  },
  {
   "name": "initSaveData",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Initializes a save file.",
    "zh": "初始化存档文件。"
   },
   "sig": "initSaveData(save:String, ?folder:String = 'psychenginemods'):Void",
   "ex": [
    {
     "code": "initSaveData('my_mod_savedata')",
     "note": {
      "en": "- Initializes \"my_mod_savedata.sol\".",
      "zh": "初始化 \"my_mod_savedata.sol\"。"
     }
    }
   ],
   "p": [
    {
     "n": "save",
     "d": {
      "en": "- Save Data Name, make it unique to avoid overwriting!",
      "zh": "存档数据名称，请保持唯一以免被覆盖！"
     }
    }
   ],
   "desc": {
    "en": "Initializes a Save Data.",
    "zh": "Initializes a Save Data."
   },
   "cat": "savedata"
  },
  {
   "name": "insertToCustomSubstate",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Inserts an object into the custom substate.",
    "zh": "把对象插入自定义子状态。"
   },
   "sig": "insertToCustomSubstate(tag:String, ?pos:Int = -1):Bool",
   "ex": [
    {
     "code": "insertToCustomSubstate('mySprite')",
     "note": {
      "en": "- Insert Lua Sprite with tag \"mySprite\" at the top.",
      "zh": "把标签为 \"mySprite\" 的 Lua Sprite 插入到顶部。"
     }
    },
    {
     "code": "insertToCustomSubstate('mySprite', 0)",
     "note": {
      "en": "- Insert Lua Sprite with tag \"mySprite\" at the bottom.",
      "zh": "把标签为 \"mySprite\" 的 Lua Sprite 插入到底部。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Object tag to add.",
      "zh": "要添加的 Lua 对象标签。"
     }
    }
   ],
   "desc": {
    "en": "Inserts a Lua Sprite into the currently active Custom Substate.",
    "zh": "Inserts a Lua Sprite into the currently active Custom Substate."
   },
   "cat": "substate"
  },
  {
   "name": "instanceArg",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Encodes an instance reference for use as a function argument.",
    "zh": "把实例引用编码为函数参数。"
   },
   "sig": "instanceArg(instanceName:String, ?classVar:String = null):String",
   "ex": [
    {
     "code": "callMethod('spawnNoteSplashOnNote', {instanceArg('notes.members[0]')})",
     "note": {
      "en": "- Will spawn a Note splash in the first note on screen.",
      "zh": "会在屏幕上的第一个音符处生成音符溅射。"
     }
    },
    {
     "code": "setVar('leftStrum', instanceArg('playerStrums.members[0]'))",
     "note": {
      "en": "- Creates a shortcut to Player's Left Note.",
      "zh": "创建玩家左侧音符的快捷引用。"
     }
    }
   ],
   "p": [
    {
     "n": "instanceName",
     "d": {
      "en": "- Self explanatory.",
      "zh": "顾名思义。"
     }
    }
   ],
   "desc": {
    "en": "Meant to be used with \"callMethod\", \"callMethodFromClass\", \"createInstance\", \"setProperty\", \"setPropertyFromGroup\", \"setPropertyFromClass\" and \"setVar\". Formats a String in a specific way to tell the previously mentioned functions that the string is meant to be an instance.",
    "zh": "Meant to be used with \"callMethod\", \"callMethodFromClass\", \"createInstance\", \"setProperty\", \"setPropertyFromGroup\", \"setPropertyFromClass\" and \"setVar\". Formats a String in a specific way to tell the previously mentioned functions that the string is meant to be an instance."
   },
   "cat": "reflection"
  },
  {
   "name": "isAchievementUnlocked",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Checks whether an achievement is unlocked.",
    "zh": "检查成就是否已解锁。"
   },
   "sig": "isAchievementUnlocked(name:String):Dynamic",
   "p": [
    {
     "n": "name",
     "d": {
      "en": "- Achievement internal name.",
      "zh": "成就内部名称。"
     }
    }
   ],
   "desc": {
    "en": "Checks if achievement is unlocked and returns true/false for it. Returns null and throws an error if achievement doesn't exist.",
    "zh": "Checks if achievement is unlocked and returns true/false for it. Returns null and throws an error if achievement doesn't exist."
   },
   "cat": "achievements"
  },
  {
   "name": "isAnarchyMode",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Whether the room runs in anarchy mode (players act without host authority).",
    "zh": "房间是否处于无政府模式（玩家不受房主权威约束）。"
   },
   "sig": "isAnarchyMode():Bool",
   "cat": "online"
  },
  {
   "name": "isRoomConnected",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Whether the client is currently connected to a room.",
    "zh": "客户端当前是否已连上房间。"
   },
   "sig": "isRoomConnected():Bool",
   "cat": "online"
  },
  {
   "name": "isRoomOwner",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Whether the local player owns the room.",
    "zh": "本地玩家是否为房主。"
   },
   "sig": "isRoomOwner():Bool",
   "cat": "online"
  },
  {
   "name": "isRunning",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Checks whether a Lua script is running.",
    "zh": "检查 Lua 脚本是否在运行。"
   },
   "sig": "isRunning(scriptFile:String):Bool",
   "ex": [
    {
     "code": "isRunning('mods/scripts/test.lua')",
     "note": {
      "en": "- For Lua Scripts.",
      "zh": "用于 Lua 脚本。"
     }
    },
    {
     "code": "isRunning('mods/scripts/test.hx')",
     "note": {
      "en": "- For HScript.",
      "zh": "用于 HScript。"
     }
    },
    {
     "code": "isRunning('scripts/test')",
     "note": {
      "en": "- Without absolute path, it could end up detecting any of both.",
      "zh": "不写绝对路径时，可能检测到其中任意一个。"
     }
    }
   ],
   "p": [
    {
     "n": "scriptFile",
     "d": {
      "en": "- Lua Script/HScript path.",
      "zh": "Lua 脚本/HScript 路径。"
     }
    }
   ],
   "desc": {
    "en": "Checks if a specific Lua Script/HScript is running.",
    "zh": "Checks if a specific Lua Script/HScript is running."
   },
   "cat": "script"
  },
  {
   "name": "isSwapSides",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "The inverse of playsAsBF(): true when the local player is on the opponent side.",
    "zh": "playsAsBF() 的反面：本地玩家在对手侧时为 true。"
   },
   "sig": "isSwapSides():Bool",
   "cat": "online"
  },
  {
   "name": "keyJustPressed",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether a gameplay key was just pressed (left/down/up/right or name).",
    "zh": "方向键或指定按键是否刚按下。"
   },
   "sig": "keyJustPressed(button:String):Bool",
   "ex": [
    {
     "code": "keyJustPressed('up')",
     "note": {
      "en": "- Pressed Up Note button.",
      "zh": "按了上方向音符键。"
     }
    },
    {
     "code": "keyJustPressed('ui_up')",
     "note": {
      "en": "- Pressed Menu Up button, this is a different keybind from Up Note despite the default keys being the same.",
      "zh": "按了菜单上按钮，它与上方向音符是不同键位，尽管默认按键相同。"
     }
    }
   ],
   "p": [
    {
     "n": "button",
     "d": {
      "en": "- Buttons: \"left\", \"down\", \"up\", \"right\", \"ui_left\", \"ui_down\", \"ui_up\", \"ui_right\", \"accept\", \"back\", \"pause\", \"reset\", \"volume_mute\", \"volume_up_down\", \"debug_1\", \"debug_2\".",
      "zh": "按键：\"left\"、\"down\"、\"up\"、\"right\"、\"ui_left\"、\"ui_down\"、\"ui_up\"、\"ui_right\"、\"accept\"、\"back\"、\"pause\"、\"reset\"、\"volume_mute\"、\"volume_up_down\"、\"debug_1\"、\"debug_2\"。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a keybind button just got pressed on a controller or keyboard.",
    "zh": "Returns whether a keybind button just got pressed on a controller or keyboard."
   },
   "cat": "input"
  },
  {
   "name": "keyPressed",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether a gameplay key is held.",
    "zh": "方向键或指定按键是否按住。"
   },
   "sig": "keyPressed(button:String):Bool",
   "p": [
    {
     "n": "button",
     "d": {
      "en": "- Same as \"keyJustPressed\".",
      "zh": "同 \"keyJustPressed\"。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a keybind button is being held on a controller or keyboard.",
    "zh": "Returns whether a keybind button is being held on a controller or keyboard."
   },
   "cat": "input"
  },
  {
   "name": "keyReleased",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether a gameplay key was just released.",
    "zh": "方向键或指定按键是否刚松开。"
   },
   "sig": "keyReleased(button:String):Bool",
   "p": [
    {
     "n": "button",
     "d": {
      "en": "- Same as \"keyJustPressed\".",
      "zh": "同 \"keyJustPressed\"。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a keybind button was just released on a controller or keyboard.",
    "zh": "Returns whether a keybind button was just released on a controller or keyboard."
   },
   "cat": "input"
  },
  {
   "name": "keyboardJustPressed",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether a keyboard key was just pressed.",
    "zh": "键盘按键是否刚按下。"
   },
   "sig": "keyboardJustPressed(button:String):Bool",
   "ex": [
    {
     "code": "keyboardJustPressed('ENTER')",
     "note": {
      "en": "- Pressed Enter in your keyboard.",
      "zh": "在键盘上按了 Enter。"
     }
    },
    {
     "code": "keyboardJustPressed('F5')",
     "note": {
      "en": "- Pressed F5 in your keyboard.",
      "zh": "在键盘上按了 F5。"
     }
    }
   ],
   "p": [
    {
     "n": "button",
     "d": {
      "en": "- Click here for the full list of buttons.",
      "zh": "点击这里查看完整按键列表。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a specific keyboard button just got pressed.",
    "zh": "Returns whether a specific keyboard button just got pressed."
   },
   "cat": "input"
  },
  {
   "name": "keyboardPressed",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether a keyboard key is held.",
    "zh": "键盘按键是否按住。"
   },
   "sig": "keyboardPressed(button:String):Bool",
   "p": [
    {
     "n": "button",
     "d": {
      "en": "- Click here for the full list of buttons.",
      "zh": "点击这里查看完整按键列表。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a specific keyboard button is being pressed.",
    "zh": "Returns whether a specific keyboard button is being pressed."
   },
   "cat": "input"
  },
  {
   "name": "keyboardReleased",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether a keyboard key was just released.",
    "zh": "键盘按键是否刚松开。"
   },
   "sig": "keyboardReleased(button:String):Bool",
   "p": [
    {
     "n": "button",
     "d": {
      "en": "- Click here for the full list of buttons.",
      "zh": "点击这里查看完整按键列表。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a specific keyboard button was just released.",
    "zh": "Returns whether a specific keyboard button was just released."
   },
   "cat": "input"
  },
  {
   "name": "listPlayers",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Returns the session id of every player in the room.",
    "zh": "返回房间里所有玩家的会话 ID。"
   },
   "sig": "listPlayers():Array<String>",
   "cat": "online"
  },
  {
   "name": "listPlayersBySide",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Returns the session ids of the players on one side: true = BF side, false = opponent side.",
    "zh": "返回某一侧玩家的会话 ID：true = BF 侧，false = 对手侧。"
   },
   "sig": "listPlayersBySide(isBf:Bool):Array<String>",
   "cat": "online"
  },
  {
   "name": "loadAnimateAtlas",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Loads an Adobe Animate atlas onto a FlxAnimate sprite.",
    "zh": "给 FlxAnimate 精灵加载 Animate 图集（0.7.3+）。"
   },
   "sig": "loadAnimateAtlas(tag:String, folderOrImg:String, ?spriteJson:String = null, ?animationJson:String = null):Void",
   "ex": [
    {
     "code": "loadAnimateAtlas('mySprite', 'characters/atlasTest')",
     "note": {
      "en": "- Loads the Atlas folder mods/My-Mod/images/characters/atlasTest.",
      "zh": "加载 Atlas 文件夹 mods/My-Mod/images/characters/atlasTest。"
     }
    },
    {
     "code": "loadAnimateAtlas('mySprite', 'characters/atlasTest/spritemap1', 'characters/atlasTest/spritemap1', 'characters/atlasTest/Animation')",
     "note": {
      "en": "- This will load the following Animate Atlas files consecutively: mods/My-Mod/images/characters/spritemap1.png,  mods/My-Mod/images/characters/spritemap1.json, mods/My-Mod/images/characters/Animation.json.",
      "zh": "会依次加载以下 Animate Atlas 文件：mods/My-Mod/images/characters/spritemap1.png、mods/My-Mod/images/characters/spritemap1.json、mods/My-Mod/images/characters/Animation.json。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua FlxAnimate Sprite nametag.",
      "zh": "Lua FlxAnimate Sprite 标签名。"
     }
    },
    {
     "n": "folderOrImg",
     "d": {
      "en": "- Spritemap .PNG file path.",
      "zh": "Spritemap .PNG 文件路径。"
     }
    }
   ],
   "desc": {
    "en": "Creates a Lua FlxAnimate Sprite.",
    "zh": "Creates a Lua FlxAnimate Sprite."
   },
   "cat": "flxanimate"
  },
  {
   "name": "loadFrames",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Loads a sparrow/packer/texture atlas onto an object.",
    "zh": "给对象加载 sparrow/packer/texture 图集。"
   },
   "sig": "loadFrames(tag:String, image:String, ?spriteType:String = 'auto'):Void Loads a specific image and .XML/.JSON/.TXT to a Lua Sprite.",
   "ex": [
    {
     "code": "loadFrames('mySprite', 'logoBumpin')",
     "note": {
      "en": "- Loads assets/shared/images/logoBumpin to the Lua Sprite with tag \"mySprite\", using its .PNG and .XML files.",
      "zh": "把 assets/shared/images/logoBumpin 加载到标签为 \"mySprite\" 的 Lua Sprite，使用其 .PNG 和 .XML 文件。"
     }
    },
    {
     "code": "loadFrames('mySprite', 'aseprite-test', 'aseprite')",
     "note": {
      "en": "- Loads mods/My-Mod/images/aseprite-test, using its .PNG and .JSON files.",
      "zh": "加载 mods/My-Mod/images/aseprite-test，使用其 .PNG 和 .JSON 文件。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "image",
     "d": {
      "en": "- Image to display, don't include the extension!",
      "zh": "要显示的图片，不要包含扩展名！"
     }
    }
   ],
   "desc": {
    "en": "Loads a specific image and .XML/.JSON/.TXT to a Lua Sprite.",
    "zh": "Loads a specific image and .XML/.JSON/.TXT to a Lua Sprite."
   },
   "cat": "spritesheet"
  },
  {
   "name": "loadGraphic",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Loads an image onto an object.",
    "zh": "给对象加载图片。"
   },
   "sig": "loadGraphic(tag:String, image:String = null, ?gridX:Int = 0, ?gridY:Int = 0):Void",
   "ex": [
    {
     "code": "loadGraphic('mySprite', 'funkay')",
     "note": {
      "en": "- Sets graphic of the Lua Sprite named \"mySprite\" to assets/shared/images/funkay.png.",
      "zh": "把名为 \"mySprite\" 的 Lua Sprite 的图形设为 assets/shared/images/funkay.png。"
     }
    },
    {
     "code": "loadGraphic('mySprite', 'icons/icon-bf', 150, 150)",
     "note": {
      "en": "- Loads BF's Health Icon sprite on a Lua Sprite as a 150x150 grid.",
      "zh": "在 Lua Sprite 上以 150x150 网格加载 BF 血条图标。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "image",
     "d": {
      "en": "- Image to display, don't include the extension!",
      "zh": "要显示的图片，不要包含扩展名！"
     }
    }
   ],
   "desc": {
    "en": "Loads an image to a Lua Sprite, this image can be divided into frames in a consistently sized grid that doesn't require a .XML/.JSON/.TXT, which can be used as animation through \"addAnimation\".",
    "zh": "Loads an image to a Lua Sprite, this image can be divided into frames in a consistently sized grid that doesn't require a .XML/.JSON/.TXT, which can be used as animation through \"addAnimation\"."
   },
   "cat": "spritesheet"
  },
  {
   "name": "loadLanguage",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: switches the language.",
    "zh": "SeiunEngine 专属：切换语言。"
   },
   "sig": "loadLanguage(?lang:String):Dynamic",
   "cat": "translations"
  },
  {
   "name": "loadModTextFile",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Reads a text file through the mod search path (current mod first, then global mods) and returns its contents, or null when not found.",
    "zh": "沿模组搜索路径读取文本文件（先当前模组，再全局模组），返回内容；找不到时返回 null。"
   },
   "sig": "loadModTextFile(path:String):String",
   "cat": "file"
  },
  {
   "name": "loadMultipleFrames",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Merges multiple atlases onto an object.",
    "zh": "把多个图集合并加载到对象（1.0.4）。"
   },
   "sig": "loadMultipleFrames(tag:String, images:Array<String>):Void Loads multiple spritesheets to a Lua Sprite.",
   "ex": [
    {
     "code": "loadMultipleFrames('mySprite', {'spritesheet1', 'spritesheet2', 'spritesheet3'})",
     "note": {
      "en": "- Loads 3 spritesheets in a single Lua Sprite named \"mySprite\".",
      "zh": "在名为 \"mySprite\" 的单个 Lua Sprite 中加载 3 个精灵表。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "images",
     "d": {
      "en": "- Table with spritesheet list, don't include the extension in the file names!",
      "zh": "精灵表列表，文件名不要包含扩展名！"
     }
    }
   ],
   "desc": {
    "en": "Loads multiple spritesheets to a Lua Sprite.",
    "zh": "Loads multiple spritesheets to a Lua Sprite."
   },
   "cat": "spritesheet"
  },
  {
   "name": "loadSong",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Loads and switches to another song.",
    "zh": "加载并切换到另一首歌曲。"
   },
   "sig": "loadSong(?name:String = null, ?difficultyNum:Int = -1):Void",
   "desc": {
    "en": "Loads the chart for a song.",
    "zh": "Loads the chart for a song."
   },
   "cat": "playstate"
  },
  {
   "name": "luaSoundExists",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Checks whether a Lua sound exists.",
    "zh": "检查 Lua 声音是否存在。"
   },
   "sig": "luaSoundExists(tag:String):Bool",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sound nametag.",
      "zh": "Lua 声音标签名。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a Lua Sound with a specific tag exists.",
    "zh": "Returns whether a Lua Sound with a specific tag exists."
   },
   "cat": "sound"
  },
  {
   "name": "luaSpriteAddAnimationByIndices",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds an animation to a Lua sprite by indices (deprecated).",
    "zh": "给 Lua 精灵按帧序号添加动画（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "luaSpriteAddAnimationByPrefix",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Adds an animation to a Lua sprite (deprecated).",
    "zh": "给 Lua 精灵按前缀添加动画（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "luaSpriteExists",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Checks whether a Lua sprite exists.",
    "zh": "检查 Lua 精灵是否存在。"
   },
   "sig": "luaSpriteExists(tag:String):Bool",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sprite nametag.",
      "zh": "Lua Sprite 标签名。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a Lua Sprite with a specific tag exists.",
    "zh": "Returns whether a Lua Sprite with a specific tag exists."
   },
   "cat": "spritesheet"
  },
  {
   "name": "luaSpriteMakeGraphic",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Makes a solid graphic on a Lua sprite (deprecated).",
    "zh": "给 Lua 精灵生成纯色贴图（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "luaSpritePlayAnimation",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Plays a Lua sprite animation (deprecated).",
    "zh": "播放 Lua 精灵动画（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "luaTextExists",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Checks whether a Lua text object exists.",
    "zh": "检查 Lua 文本是否存在。"
   },
   "sig": "luaTextExists(tag:String):Bool",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Text nametag.",
      "zh": "Lua Text 标签名。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether a Lua Text with a specific tag exists.",
    "zh": "Returns whether a Lua Text with a specific tag exists."
   },
   "cat": "text"
  },
  {
   "name": "makeAnimatedLuaSprite",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Creates an animated sprite from an atlas.",
    "zh": "从图集创建动画精灵。"
   },
   "sig": "makeAnimatedLuaSprite(tag:String, ?image:String = null, ?x:Float = 0, ?y:Float = 0, ?spriteType:String = 'auto'):Void Creates an animated Lua Sprite with a specific image and .XML/.JSON/.TXT, then store it as the name input in \"tag\".",
   "ex": [
    {
     "code": "makeAnimatedLuaSprite('mySprite', 'logoBumpin')",
     "note": {
      "en": "- Create a Lua Sprite with tag \"mySprite\" displaying assets/shared/images/logoBumpin, using its .PNG and .XML files.",
      "zh": "创建标签为 \"mySprite\" 的 Lua Sprite，显示 assets/shared/images/logoBumpin，使用其 .PNG 和 .XML 文件。"
     }
    },
    {
     "code": "makeAnimatedLuaSprite('mySprite', 'aseprite-test', 0, 0, 'aseprite')",
     "note": {
      "en": "- Create a Lua Sprite with tag \"mySprite\" displaying mods/My-Mod/images/aseprite-test, using its .PNG and .JSON files.",
      "zh": "创建标签为 \"mySprite\" 的 Lua Sprite，显示 mods/My-Mod/images/aseprite-test，使用其 .PNG 和 .JSON 文件。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sprite nametag to save.",
      "zh": "要保存的 Lua Sprite 标签名。"
     }
    }
   ],
   "desc": {
    "en": "Creates an animated Lua Sprite with a specific image and .XML/.JSON/.TXT, then store it as the name input in \"tag\".",
    "zh": "Creates an animated Lua Sprite with a specific image and .XML/.JSON/.TXT, then store it as the name input in \"tag\"."
   },
   "cat": "spritesheet"
  },
  {
   "name": "makeFlxAnimateSprite",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Creates a FlxAnimate sprite from an Adobe Animate atlas.",
    "zh": "从 Adobe Animate 图集创建 FlxAnimate 精灵（0.7.3+）。"
   },
   "sig": "makeFlxAnimateSprite(tag:String, ?x:Float = 0, ?y:Float = 0, ?loadFolder:String = null):Void",
   "ex": [
    {
     "code": "makeFlxAnimateSprite('mySprite')",
     "note": {
      "en": "- Creates an Atlas sprite with no Animate Atlas loaded, which can be loaded later on with \"loadAnimateAtlas\".",
      "zh": "创建未加载 Animate Atlas 的 Atlas 精灵，之后可用 \"loadAnimateAtlas\" 加载。"
     }
    },
    {
     "code": "makeFlxAnimateSprite('mySprite', 500, 300, 'characters/atlasTest')",
     "note": {
      "en": "- Loads the Atlas folder mods/My-Mod/images/characters/atlasTest.",
      "zh": "加载 Atlas 文件夹 mods/My-Mod/images/characters/atlasTest。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua FlxAnimate Sprite nametag.",
      "zh": "Lua FlxAnimate Sprite 标签名。"
     }
    }
   ],
   "desc": {
    "en": "Creates a Lua FlxAnimate Sprite.",
    "zh": "Creates a Lua FlxAnimate Sprite."
   },
   "cat": "flxanimate"
  },
  {
   "name": "makeGraphic",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Creates a solid-color graphic on an object.",
    "zh": "给对象生成纯色贴图。"
   },
   "sig": "makeGraphic(tag:String, ?width:Int = 256, ?height:Int = 256, ?color:String = 'FFFFFF'):Void",
   "ex": [
    {
     "code": "makeGraphic('mySprite', 500, 500, 'FF0000')",
     "note": {
      "en": "- Turns Lua Sprite with tag \"mySprite\" into a 500x500 red square.",
      "zh": "把标签为 \"mySprite\" 的 Lua Sprite 变成 500x500 的红色方块。"
     }
    },
    {
     "code": "makeGraphic('mySprite', 1000, 200, 'green')",
     "note": {
      "en": "- Turns Lua Sprite with tag \"mySprite\" into a 1000x200 green square.",
      "zh": "把标签为 \"mySprite\" 的 Lua Sprite 变成 1000x200 的绿色方块。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "width",
     "d": {
      "en": "- Graphic width in pixels. Defaults to 256.",
      "zh": "图形宽度（像素），默认为 256。"
     }
    },
    {
     "n": "height",
     "d": {
      "en": "- Graphic height in pixels. Defaults to 256.",
      "zh": "图形高度（像素），默认为 256。"
     }
    }
   ],
   "desc": {
    "en": "Generates a solid color square as graphic for a Lua Sprite.",
    "zh": "Generates a solid color square as graphic for a Lua Sprite."
   },
   "cat": "spritesheet"
  },
  {
   "name": "makeLuaSprite",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Creates a sprite and stores it under a tag.",
    "zh": "创建精灵并存入指定 tag。"
   },
   "sig": "makeLuaSprite(tag:String, ?image:String = null, ?x:Float = 0, ?y:Float = 0):Void",
   "ex": [
    {
     "code": "makeLuaSprite('mySprite', 'funkay')",
     "note": {
      "en": "- Create a Lua Sprite with tag \"mySprite\" displaying image assets/shared/images/funkay.png.",
      "zh": "创建标签为 \"mySprite\" 的 Lua Sprite，显示图片 assets/shared/images/funkay.png。"
     }
    },
    {
     "code": "makeLuaSprite('mySprite', 'myStage/myImage')",
     "note": {
      "en": "- Create a Lua Sprite with tag \"mySprite\" displaying image mods/My-Mod/images/myStage/myImage.png.",
      "zh": "创建标签为 \"mySprite\" 的 Lua Sprite，显示图片 mods/My-Mod/images/myStage/myImage.png。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sprite nametag to save.",
      "zh": "要保存的 Lua Sprite 标签名。"
     }
    }
   ],
   "desc": {
    "en": "Creates a Lua Sprite with a specific image and store it as the name input in \"tag\".",
    "zh": "Creates a Lua Sprite with a specific image and store it as the name input in \"tag\"."
   },
   "cat": "spritesheet"
  },
  {
   "name": "makeLuaText",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Creates a text object and stores it under a tag.",
    "zh": "创建文本对象并存入 tag。"
   },
   "sig": "makeLuaText(tag:String, ?text:String = '', ?width:Int = 0, ?x:Float = 0, ?y:Float = 0):Void",
   "ex": [
    {
     "code": "makeLuaText('myText', 'This is a Test')",
     "note": {
      "en": "- Create a simple text displaying \"This is a Test\".",
      "zh": "创建显示 \"This is a Test\" 的简单文本。"
     }
    },
    {
     "code": "makeLuaText('myText', 'Hello World!', 300, 400, 320)",
     "note": {
      "en": "Creates a text displaying \"Hello World!\" with a defined width, X and Y.",
      "zh": "创建显示 \"Hello World!\" 的文本，并指定宽度、X 和 Y。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Text nametag to save.",
      "zh": "要保存的 Lua Text 标签名。"
     }
    }
   ],
   "desc": {
    "en": "Creates a Lua Text and store it as the name input in \"tag\".",
    "zh": "Creates a Lua Text and store it as the name input in \"tag\"."
   },
   "cat": "text"
  },
  {
   "name": "mouseClicked",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether a mouse button was clicked.",
    "zh": "鼠标按键是否被点击。"
   },
   "sig": "mouseClicked(button:String = 'left'):Bool",
   "ex": [
    {
     "code": "mouseClicked()",
     "note": {
      "en": "- Checks for Left click.",
      "zh": "检查是否点击左键。"
     }
    },
    {
     "code": "mouseClicked('right')",
     "note": {
      "en": "- Checks for Right click.",
      "zh": "检查是否点击右键。"
     }
    }
   ],
   "p": [
    {
     "n": "button",
     "d": {
      "en": "- Can be: \"left\", \"middle\" or \"right\". Defaults to \"left\"",
      "zh": "可以是：\"left\"、\"middle\" 或 \"right\"，默认为 \"left\"。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether the Mouse button just got clicked in this frame.",
    "zh": "Returns whether the Mouse button just got clicked in this frame."
   },
   "cat": "input"
  },
  {
   "name": "mousePressed",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether a mouse button is held.",
    "zh": "鼠标按键是否按住。"
   },
   "sig": "mousePressed(button:String = 'left'):Bool",
   "p": [
    {
     "n": "button",
     "d": {
      "en": "- Can be: \"left\", \"middle\" or \"right\". Defaults to \"left\"",
      "zh": "可以是：\"left\"、\"middle\" 或 \"right\"，默认为 \"left\"。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether the Mouse button is being held currently.",
    "zh": "Returns whether the Mouse button is being held currently."
   },
   "cat": "input"
  },
  {
   "name": "mouseReleased",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether a mouse button was released.",
    "zh": "鼠标按键是否松开。"
   },
   "sig": "mouseReleased(button:String = 'left'):Bool",
   "p": [
    {
     "n": "button",
     "d": {
      "en": "- Can be: \"left\", \"middle\" or \"right\". Defaults to \"left\"",
      "zh": "可以是：\"left\"、\"middle\" 或 \"right\"，默认为 \"left\"。"
     }
    }
   ],
   "desc": {
    "en": "Returns whether the Mouse button was just released in this frame.",
    "zh": "Returns whether the Mouse button was just released in this frame."
   },
   "cat": "input"
  },
  {
   "name": "musicFadeIn",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Fades the music in (deprecated).",
    "zh": "淡入音乐（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "musicFadeOut",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Fades the music out (deprecated).",
    "zh": "淡出音乐（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "noteTweenAlpha",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Tweens a strum note's alpha.",
    "zh": "补间轨道 Note 的透明度。"
   },
   "sig": "noteTweenAlpha(twnTag:String, note:Int, value:Dynamic, duration:Float, ?ease:String = 'linear'):String",
   "ex": [
    {
     "code": "noteTweenAlpha('mySpriteTween', 2, 0.25, 0.5, 'quadOut')",
     "note": {
      "en": "- Lowers opacity of the Opponent's Up note.",
      "zh": "降低对手上方向音符的不透明度。"
     }
    },
    {
     "code": "noteTweenAlpha('mySpriteTween', 7, 0.25, 0.5, 'quadOut')",
     "note": {
      "en": "- Lowers opacity of the Player's Right note.",
      "zh": "降低玩家右方向音符的不透明度。"
     }
    }
   ],
   "p": [
    {
     "n": "twnTag",
     "d": {
      "en": "- Tween tag for the \"onTweenCompleted\" function, it should be unique or it will overwrite the previous one with the same name.",
      "zh": "用于 onTweenCompleted 回调的补间标签，必须唯一，否则会覆盖同名补间。"
     }
    },
    {
     "n": "note",
     "d": {
      "en": "- Strum Note ID (0-3 = Opponent, 4-7 = Player).",
      "zh": "轨道音符 ID（0-3 = 对手，4-7 = 玩家）。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Target value at the end of the tween, ranges from 0 to 1.",
      "zh": "补间结束时的目标值，范围为 0 到 1。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- Tween duration.",
      "zh": "补间时长。"
     }
    }
   ],
   "desc": {
    "en": "Starts a simple tween to change a Strum Note's Alpha and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag.",
    "zh": "Starts a simple tween to change a Strum Note's Alpha and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag."
   },
   "cat": "tween"
  },
  {
   "name": "noteTweenAngle",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Tweens a strum note's angle.",
    "zh": "补间轨道 Note 的角度。"
   },
   "sig": "noteTweenAngle(twnTag:String, note:Int, value:Dynamic, duration:Float, ?ease:String = 'linear'):String",
   "ex": [
    {
     "code": "noteTweenAngle('mySpriteTween', 2, 90, 0.5, 'quadOut')",
     "note": {
      "en": "- Moves the Opponent's Up note.",
      "zh": "移动对手的上方向音符。"
     }
    },
    {
     "code": "noteTweenAngle('mySpriteTween', 7, 150, 0.5, 'quadOut')",
     "note": {
      "en": "- Moves the Player's Right note.",
      "zh": "移动玩家的右方向音符。"
     }
    }
   ],
   "p": [
    {
     "n": "twnTag",
     "d": {
      "en": "- Tween tag for the \"onTweenCompleted\" function, it should be unique or it will overwrite the previous one with the same name.",
      "zh": "用于 onTweenCompleted 回调的补间标签，必须唯一，否则会覆盖同名补间。"
     }
    },
    {
     "n": "note",
     "d": {
      "en": "- Strum Note ID (0-3 = Opponent, 4-7 = Player).",
      "zh": "轨道音符 ID（0-3 = 对手，4-7 = 玩家）。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Target value at the end of the tween.",
      "zh": "补间结束时的目标值。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- Tween duration.",
      "zh": "补间时长。"
     }
    }
   ],
   "desc": {
    "en": "Starts a simple tween to change a Strum Note's Angle and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag.",
    "zh": "Starts a simple tween to change a Strum Note's Angle and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag."
   },
   "cat": "tween"
  },
  {
   "name": "noteTweenDirection",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Tweens a strum note's direction.",
    "zh": "补间轨道 Note 的方向。"
   },
   "sig": "noteTweenDirection(twnTag:String, note:Int, value:Dynamic, duration:Float, ?ease:String = 'linear'):String",
   "ex": [
    {
     "code": "noteTweenDirection('mySpriteTween', 2, 180, 0.5, 'quadOut')",
     "note": {
      "en": "- Makes notes come sideways from the Opponent's Up note.",
      "zh": "让音符从对手上方向音符侧向飞出。"
     }
    },
    {
     "code": "noteTweenDirection('mySpriteTween', 7, 0, 0.5, 'quadOut')",
     "note": {
      "en": "- Makes notes come sideways from the Player's Right note.",
      "zh": "让音符从玩家右方向音符侧向飞出。"
     }
    }
   ],
   "p": [
    {
     "n": "twnTag",
     "d": {
      "en": "- Tween tag for the \"onTweenCompleted\" function, it should be unique or it will overwrite the previous one with the same name.",
      "zh": "用于 onTweenCompleted 回调的补间标签，必须唯一，否则会覆盖同名补间。"
     }
    },
    {
     "n": "note",
     "d": {
      "en": "- Strum Note ID (0-3 = Opponent, 4-7 = Player).",
      "zh": "轨道音符 ID（0-3 = 对手，4-7 = 玩家）。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Target value at the end of the tween, in degrees.",
      "zh": "补间结束时的目标值（角度制）。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- Tween duration.",
      "zh": "补间时长。"
     }
    }
   ],
   "desc": {
    "en": "Starts a simple tween to change a Strum Note's Direction and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag.",
    "zh": "Starts a simple tween to change a Strum Note's Direction and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag."
   },
   "cat": "tween"
  },
  {
   "name": "noteTweenX",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Tweens a strum note's X.",
    "zh": "补间轨道 Note 的 X。"
   },
   "sig": "noteTweenX(twnTag:String, note:Int, value:Dynamic, duration:Float, ?ease:String = 'linear'):String",
   "ex": [
    {
     "code": "noteTweenX('mySpriteTween', 2, 600, 0.5, 'quadOut')",
     "note": {
      "en": "- Moves the Opponent's Up note.",
      "zh": "移动对手的上方向音符。"
     }
    },
    {
     "code": "noteTweenX('mySpriteTween', 7, 600, 0.5, 'quadOut')",
     "note": {
      "en": "- Moves the Player's Right note.",
      "zh": "移动玩家的右方向音符。"
     }
    }
   ],
   "p": [
    {
     "n": "twnTag",
     "d": {
      "en": "- Tween tag for the \"onTweenCompleted\" function, it should be unique or it will overwrite the previous one with the same name.",
      "zh": "用于 onTweenCompleted 回调的补间标签，必须唯一，否则会覆盖同名补间。"
     }
    },
    {
     "n": "note",
     "d": {
      "en": "- Strum Note ID (0-3 = Opponent, 4-7 = Player).",
      "zh": "轨道音符 ID（0-3 = 对手，4-7 = 玩家）。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Target value at the end of the tween.",
      "zh": "补间结束时的目标值。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- Tween duration.",
      "zh": "补间时长。"
     }
    }
   ],
   "desc": {
    "en": "Starts a simple tween to change a Strum Note's X and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag.",
    "zh": "Starts a simple tween to change a Strum Note's X and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag."
   },
   "cat": "tween"
  },
  {
   "name": "noteTweenY",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Tweens a strum note's Y.",
    "zh": "补间轨道 Note 的 Y。"
   },
   "sig": "noteTweenY(twnTag:String, note:Int, value:Dynamic, duration:Float, ?ease:String = 'linear'):String",
   "ex": [
    {
     "code": "noteTweenY('mySpriteTween', 2, 300, 0.5, 'quadOut')",
     "note": {
      "en": "- Moves the Opponent's Up note.",
      "zh": "移动对手的上方向音符。"
     }
    },
    {
     "code": "noteTweenY('mySpriteTween', 7, 300, 0.5, 'quadOut')",
     "note": {
      "en": "- Moves the Player's Right note.",
      "zh": "移动玩家的右方向音符。"
     }
    }
   ],
   "p": [
    {
     "n": "twnTag",
     "d": {
      "en": "- Tween tag for the \"onTweenCompleted\" function, it should be unique or it will overwrite the previous one with the same name.",
      "zh": "用于 onTweenCompleted 回调的补间标签，必须唯一，否则会覆盖同名补间。"
     }
    },
    {
     "n": "note",
     "d": {
      "en": "- Strum Note ID (0-3 = Opponent, 4-7 = Player).",
      "zh": "轨道音符 ID（0-3 = 对手，4-7 = 玩家）。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Target value at the end of the tween.",
      "zh": "补间结束时的目标值。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- Tween duration.",
      "zh": "补间时长。"
     }
    }
   ],
   "desc": {
    "en": "Starts a simple tween to change a Strum Note's Y and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag.",
    "zh": "Starts a simple tween to change a Strum Note's Y and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag."
   },
   "cat": "tween"
  },
  {
   "name": "objectPlayAnimation",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Plays an animation on a Lua object (deprecated).",
    "zh": "在 Lua 对象上播放动画（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "objectsOverlap",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Checks whether two objects overlap.",
    "zh": "检测两个对象是否重叠。"
   },
   "sig": "objectsOverlap(obj1:String, obj2:String):Bool",
   "ex": [
    {
     "code": "objectsOverlap('mySprite1', 'mySprite2')",
     "note": {
      "en": "- Checks if two Lua Sprites are colliding against each other's hitboxes.",
      "zh": "检查两个 Lua Sprite 的碰撞盒是否互相碰撞。"
     }
    }
   ],
   "p": [
    {
     "n": "obj1",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag of the first object.",
      "zh": "第一个对象的实例变量名或 Lua 对象标签名。"
     }
    },
    {
     "n": "obj2",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag of the second object.",
      "zh": "第二个对象的实例变量名或 Lua 对象标签名。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "openCustomSubstate",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Opens a custom substate, optionally pausing the game.",
    "zh": "打开自定义子状态，可选暂停游戏。"
   },
   "sig": "openCustomSubstate(name:String, ?pauseGame:Bool = false):Void",
   "ex": [
    {
     "code": "openCustomSubstate('custom_substate')",
     "note": {
      "en": "- Opens a substate.",
      "zh": "打开一个子状态。"
     }
    },
    {
     "code": "openCustomSubstate('custom_pause_menu', true)",
     "note": {
      "en": "- Pauses game and open a substate.",
      "zh": "暂停游戏并打开子状态。"
     }
    }
   ],
   "p": [
    {
     "n": "name",
     "d": {
      "en": "- Identifier used for the Lua/HScript callbacks.",
      "zh": "用于 Lua/HScript 回调的标识符。"
     }
    }
   ],
   "desc": {
    "en": "Opens an empty custom substate.",
    "zh": "Opens an empty custom substate."
   },
   "cat": "substate"
  },
  {
   "name": "openModSubState",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: opens a mod-defined substate from data/states/.",
    "zh": "SeiunEngine 专属：打开 data/states/ 定义的模组子状态。"
   },
   "sig": "openModSubState(stateName:String, ?data:Dynamic = null):Bool",
   "cat": "substate"
  },
  {
   "name": "parseTextConfig",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Parses key=value text into a map. Blank lines and lines starting with # are skipped; an optional prefix is prepended to every key.",
    "zh": "把 key=value 文本解析成映射表。空行和以 # 开头的行会跳过；可给所有键加统一前缀。"
   },
   "sig": "parseTextConfig(content:String, ?prefix:String = null):Dynamic",
   "cat": "file"
  },
  {
   "name": "pauseSound",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Pauses a sound.",
    "zh": "暂停声音。"
   },
   "sig": "pauseSound(tag:String):Void",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sound nametag, use \"null\" for the Music from \"playMusic\".",
      "zh": "Lua 声音标签名，要指向 playMusic 播放的音乐时用 \"null\"。"
     }
    }
   ],
   "desc": {
    "en": "Pauses a Lua Sound with a specific tag.",
    "zh": "Pauses a Lua Sound with a specific tag."
   },
   "cat": "sound"
  },
  {
   "name": "playAnim",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Plays an animation on an object or character.",
    "zh": "在对象/角色上播放动画。"
   },
   "sig": "playAnim(tag:String, name:String, ?forced:Bool = false, ?reverse:Bool = false, ?startFrame:Int = 0):Bool",
   "ex": [
    {
     "code": "playAnim('mySprite', 'idle', true)",
     "note": {
      "en": "- Forces \"mySprite\" to play the \"idle\" animation.",
      "zh": "强制 \"mySprite\" 播放 \"idle\" 动画。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "name",
     "d": {
      "en": "- Animation name.",
      "zh": "动画名称。"
     }
    }
   ],
   "desc": {
    "en": "Plays animation on a Sprite and updates offsets set with \"addOffset\". Returns true if the operation was successful.",
    "zh": "Plays animation on a Sprite and updates offsets set with \"addOffset\". Returns true if the operation was successful."
   },
   "cat": "spritesheet"
  },
  {
   "name": "playMusic",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Plays a music track (looping).",
    "zh": "播放音乐（循环）。"
   },
   "sig": "playMusic(music:String, ?volume:Float = 1, ?loop:Bool = false):Void",
   "ex": [
    {
     "code": "playMusic('breakfast')",
     "note": {
      "en": "- Plays \"assets/shared/music/breakfast.ogg\".",
      "zh": "播放 \"assets/shared/music/breakfast.ogg\"。"
     }
    }
   ],
   "p": [
    {
     "n": "music",
     "d": {
      "en": "- Music path inside \"music/\" folder, don't include the extension!",
      "zh": "\"music/\" 文件夹内的音乐路径，不要包含扩展名！"
     }
    }
   ],
   "desc": {
    "en": "Plays a music, used for Pre/Post Song cutscenes.",
    "zh": "Plays a music, used for Pre/Post Song cutscenes."
   },
   "cat": "sound"
  },
  {
   "name": "playSound",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Plays a sound, optionally looping, with a callback.",
    "zh": "播放音效，可循环，可带完成回调。"
   },
   "sig": "playSound(sound:String, ?volume:Float = 1, ?tag:String = null, ?loop:Bool = false):String",
   "ex": [
    {
     "code": "playSound('confirmMenu', 0.4)",
     "note": {
      "en": "- Plays \"assets/shared/sounds/confirmMenu.ogg\".",
      "zh": "播放 \"assets/shared/sounds/confirmMenu.ogg\"。"
     }
    },
    {
     "code": "playSound('custom_sound', 0.4, 'mySound')",
     "note": {
      "en": "- Plays \"mods/My-Mod/sounds/custom_sound.ogg\" and save it to \"mySound\" tag.",
      "zh": "播放 \"mods/My-Mod/sounds/custom_sound.ogg\" 并保存到 \"mySound\" 标签。"
     }
    }
   ],
   "p": [
    {
     "n": "sound",
     "d": {
      "en": "- Sound path inside \"sounds/\" folder, don't include the extension!",
      "zh": "\"sounds/\" 文件夹内的声音路径，不要包含扩展名！"
     }
    }
   ],
   "desc": {
    "en": "Plays a sound, set a Tag to be able to use any functions on it. Calls function \"onSoundFinished(tag)\" when it finishes if \"tag\" isn't null. Returns the Sound's formatted Tag if tag isn't null, otherwise returns null.",
    "zh": "Plays a sound, set a Tag to be able to use any functions on it. Calls function \"onSoundFinished(tag)\" when it finishes if \"tag\" isn't null. Returns the Sound's formatted Tag if tag isn't null, otherwise returns null."
   },
   "cat": "sound"
  },
  {
   "name": "playsAsBF",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Whether the local player is playing the BF (right) side.",
    "zh": "本地玩家是否在打 BF（右侧）。"
   },
   "sig": "playsAsBF():Bool",
   "cat": "online"
  },
  {
   "name": "precacheImage",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Preloads an image.",
    "zh": "预加载图片。"
   },
   "sig": "precacheImage(file:String, ?allowGPU:Bool = true):Void",
   "ex": [
    {
     "code": "precacheImage('myImage')",
     "note": {
      "en": "- Precaches \"mods/My-Mod/images/myImage.png\".",
      "zh": "预加载 \"mods/My-Mod/images/myImage.png\"。"
     }
    },
    {
     "code": "precacheImage('myImage', false)",
     "note": {
      "en": "- The same as above, but it disables GPU Caching, this is necessary for specific shaders or it might display as a black box.",
      "zh": "同上，但关闭 GPU 缓存；某些着色器需要这样，否则可能显示为黑块。"
     }
    }
   ],
   "p": [
    {
     "n": "file",
     "d": {
      "en": "- File name path, don't include the extension!",
      "zh": "文件路径，不要包含扩展名！"
     }
    }
   ],
   "desc": {
    "en": "Precaches a file in \"images/\" folder.",
    "zh": "Precaches a file in \"images/\" folder."
   },
   "cat": "precache"
  },
  {
   "name": "precacheMusic",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Preloads a music track.",
    "zh": "预加载音乐。"
   },
   "sig": "precacheMusic(file:String):Void",
   "ex": [
    {
     "code": "precacheMusic('myMusic')",
     "note": {
      "en": "- Precaches \"mods/My-Mod/music/myMusic.ogg\".",
      "zh": "预加载 \"mods/My-Mod/music/myMusic.ogg\"。"
     }
    }
   ],
   "p": [
    {
     "n": "file",
     "d": {
      "en": "- File name path, don't include the extension!",
      "zh": "文件路径，不要包含扩展名！"
     }
    }
   ],
   "desc": {
    "en": "Precaches a file in \"music/\" folder.",
    "zh": "Precaches a file in \"music/\" folder."
   },
   "cat": "precache"
  },
  {
   "name": "precacheSound",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Preloads a sound.",
    "zh": "预加载音效。"
   },
   "sig": "precacheSound(file:String):Void",
   "ex": [
    {
     "code": "precacheMusic('mySound')",
     "note": {
      "en": "- Precaches \"mods/My-Mod/sounds/mySound.ogg\".",
      "zh": "预加载 \"mods/My-Mod/sounds/mySound.ogg\"。"
     }
    }
   ],
   "p": [
    {
     "n": "file",
     "d": {
      "en": "- File name path, don't include the extension!",
      "zh": "文件路径，不要包含扩展名！"
     }
    }
   ],
   "desc": {
    "en": "Precaches a file in \"sounds/\" folder.",
    "zh": "Precaches a file in \"sounds/\" folder."
   },
   "cat": "precache"
  },
  {
   "name": "removeFromGroup",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Removes an object from a group/array, optionally destroying it.",
    "zh": "从 Group/数组移除对象，可选销毁。"
   },
   "sig": "removeFromGroup(group:String, ?index:Int = -1, ?tag:String = null, ?destroy:Bool = true):Void",
   "ex": [
    {
     "code": "removeFromGroup('groupName', _, 'mySprite')",
     "note": {
      "en": "- Removes Object named \"mySprite\" from the UI Group.",
      "zh": "从 UI 组中移除名为 \"mySprite\" 的对象。"
     }
    },
    {
     "code": "removeFromGroup('groupName', 0)",
     "note": {
      "en": "- Removes the object at the bottom of the UI Group.",
      "zh": "移除 UI 组底部的对象。"
     }
    }
   ],
   "p": [
    {
     "n": "group",
     "d": {
      "en": "- Variable name of the FlxTypedGroup/FlxSpriteGroup/Array.\n\t\t\t\tindex (Optional) - Position in the group, ignored if \"tag\" is not null, defaults to -1.",
      "zh": "组/精灵组/数组的变量名。index（可选）— 组中的位置，若 \"tag\" 不为 null 则忽略，默认为 -1。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "removeHScript",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Stops a running HScript.",
    "zh": "停止正在运行的 HScript（0.7.3+）。"
   },
   "sig": "removeHScript(scriptFile:String):Bool",
   "ex": [
    {
     "code": "removeHScript('mods/scripts/test.hx')",
     "note": {
      "en": "- Stops HScript at mods/scripts/test.hx.",
      "zh": "停止 mods/scripts/test.hx 处的 HScript。"
     }
    },
    {
     "code": "removeHScript('scripts/test')",
     "note": {
      "en": "- Same as above, but without absolute path.",
      "zh": "同上，但不使用绝对路径。"
     }
    }
   ],
   "p": [
    {
     "n": "scriptFile",
     "d": {
      "en": "- HScript path.",
      "zh": "HScript 路径。"
     }
    }
   ],
   "desc": {
    "en": "Stops a specific HScript running. Returns true if the Script was found and was running.",
    "zh": "Stops a specific HScript running. Returns true if the Script was found and was running."
   },
   "cat": "script"
  },
  {
   "name": "removeLuaScript",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Stops a running Lua script.",
    "zh": "停止正在运行的 Lua 脚本。"
   },
   "sig": "removeLuaScript(luaFile:String):Bool",
   "ex": [
    {
     "code": "removeLuaScript('mods/scripts/test.lua')",
     "note": {
      "en": "- Stops the Lua script at mods/scripts/test.lua.",
      "zh": "停止 mods/scripts/test.lua 处的 Lua 脚本。"
     }
    },
    {
     "code": "removeLuaScript('scripts/test')",
     "note": {
      "en": "- Same as above, but without absolute path.",
      "zh": "同上，但不使用绝对路径。"
     }
    }
   ],
   "p": [
    {
     "n": "luaFile",
     "d": {
      "en": "- Lua Script path.",
      "zh": "Lua 脚本路径。"
     }
    }
   ],
   "desc": {
    "en": "Stops a specific Lua Script running. Returns true if the Script was found and was running.",
    "zh": "Stops a specific Lua Script running. Returns true if the Script was found and was running."
   },
   "cat": "script"
  },
  {
   "name": "removeLuaSprite",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Removes a Lua sprite, optionally destroying it.",
    "zh": "移除 Lua 精灵，可选销毁。"
   },
   "sig": "removeLuaSprite(tag:String, ?destroy:Bool = true, ?group:String = null):Void",
   "ex": [
    {
     "code": "removeLuaSprite('mySprite')",
     "note": {
      "en": "- Removes the Lua Sprite with the tag \"mySprite\".",
      "zh": "移除标签为 \"mySprite\" 的 Lua Sprite。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sprite nametag.",
      "zh": "Lua Sprite 标签名。"
     }
    }
   ],
   "cat": "spritesheet"
  },
  {
   "name": "removeLuaText",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Removes a Lua text object, optionally destroying it.",
    "zh": "移除 Lua 文本，可选销毁。"
   },
   "sig": "removeLuaText(tag:String, ?destroy:Bool = true):Void",
   "ex": [
    {
     "code": "removeLuaText('myText')",
     "note": {
      "en": "- Removes a Lua Text created with makeLuaText('myText', 'This is a Test').",
      "zh": "移除用 makeLuaText('myText', 'This is a Test') 创建的 Lua Text。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Text nametag.",
      "zh": "Lua Text 标签名。"
     }
    },
    {
     "n": "destroy",
     "d": {
      "en": "(Optional) - If enabled, clears the text object from memory once removed, do not disable unless you know what you're doing.",
      "zh": "（可选）若启用，文本对象被移除后会从内存清除；除非你知道自己在做什么，否则不要关闭。"
     }
    }
   ],
   "desc": {
    "en": "Removes a previously added Lua Text.",
    "zh": "Removes a previously added Lua Text."
   },
   "cat": "text"
  },
  {
   "name": "removeSpriteShader",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Removes the shader from an object.",
    "zh": "移除对象着色器。"
   },
   "sig": "removeSpriteShader(tag:String):Bool",
   "ex": [
    {
     "code": "removeSpriteShader('mySprite')",
     "note": {
      "en": "- Removes Shader from the Lua Sprite with tag \"mySprite\".",
      "zh": "从标签为 \"mySprite\" 的 Lua Sprite 上移除着色器。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    }
   ],
   "desc": {
    "en": "Sets a Sprite's Shader to a .frag/.vert file inside \"shaders/\" folder. Returns \"true\" if the operation was successful.",
    "zh": "Sets a Sprite's Shader to a .frag/.vert file inside \"shaders/\" folder. Returns \"true\" if the operation was successful."
   },
   "cat": "shaders"
  },
  {
   "name": "removeVar",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Removes a value from the script variables.",
    "zh": "删除脚本变量表中的值。"
   },
   "cat": "script"
  },
  {
   "name": "removeWiggleEffect",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Removes the wiggle shader from a tagged sprite and forgets the tag.",
    "zh": "移除该 tag 精灵上的抖动着色器并注销这个 tag。"
   },
   "sig": "removeWiggleEffect(tag:String):Bool",
   "cat": "seiun"
  },
  {
   "name": "resetOldPause",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Drops the script override and goes back to the pause-menu setting from ClientPrefs.",
    "zh": "取消脚本覆盖，恢复 ClientPrefs 里的暂停菜单设置。"
   },
   "sig": "resetOldPause():Void",
   "cat": "seiun"
  },
  {
   "name": "restartSong",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Restarts the current song.",
    "zh": "重新开始当前歌曲。"
   },
   "sig": "restartSong(?skipTransition:Bool = false):Void",
   "desc": {
    "en": "Restarts the Song, pretty self explanatory.",
    "zh": "Restarts the Song, pretty self explanatory."
   },
   "cat": "playstate"
  },
  {
   "name": "resumeSound",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Resumes a paused sound.",
    "zh": "恢复播放声音。"
   },
   "sig": "resumeSound(tag:String):Void",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sound nametag, use \"null\" for the Music from \"playMusic\".",
      "zh": "Lua 声音标签名，要指向 playMusic 播放的音乐时用 \"null\"。"
     }
    }
   ],
   "desc": {
    "en": "Resumes a Lua Sound with a specific tag.",
    "zh": "Resumes a Lua Sound with a specific tag."
   },
   "cat": "sound"
  },
  {
   "name": "runHaxeCode",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs arbitrary Haxe code.",
    "zh": "执行任意 Haxe 代码。"
   },
   "sig": "runHaxeCode(codeToRun:String, ?varsToBring:Any = null, ?funcToRun:String = null, ?funcArgs:Array<Dynamic> = null):Dynamic",
   "ex": [
    {
     "code": "runHaxeCode('game.boyfriend.color = FlxColor.RED;'",
     "note": {
      "en": ") - Simple HScript code to make the Player get red.",
      "zh": ") - 让玩家变红的简单 HScript 代码。"
     }
    },
    {
     "code": "runHaxeCode('game.boyfriend.scale.y = myValue;'",
     "note": {
      "en": ", {myValue = 1.5}) - Brings \"myValue\" to the Haxe Code and use it to change Player's Scale Y.",
      "zh": ", {myValue = 1.5}) - 把 \"myValue\" 传入 Haxe 代码，用它改变玩家的 Y 缩放。"
     }
    }
   ],
   "p": [
    {
     "n": "codeToRun",
     "d": {
      "en": "- Variable name to save.",
      "zh": "要保存的变量名。"
     }
    }
   ],
   "desc": {
    "en": "Runs HScript code inside a Lua Script by initializing a HScript Interpreter for the Lua Script.",
    "zh": "Runs HScript code inside a Lua Script by initializing a HScript Interpreter for the Lua Script."
   },
   "cat": "script"
  },
  {
   "name": "runHaxeFunction",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Calls a Haxe function defined by runHaxeCode.",
    "zh": "调用 runHaxeCode 定义的 Haxe 函数（0.7.3+）。"
   },
   "sig": "runHaxeFunction(funcToRun:String = null, ?funcArgs:Array<Dynamic> = null):Dynamic",
   "ex": [
    {
     "code": "runHaxeFunction('myFunction', {1, 999})",
     "note": {
      "en": "- Will call function myFunction(1, 999) in the Haxe Code.",
      "zh": "会在 Haxe 代码中调用函数 myFunction(1, 999)。"
     }
    }
   ],
   "p": [
    {
     "n": "funcToRun",
     "d": {
      "en": "- Function to run.",
      "zh": "要运行的函数。"
     }
    }
   ],
   "desc": {
    "en": "Calls a function inside a code ran previously with \"runHaxeCode\".",
    "zh": "Calls a function inside a code ran previously with \"runHaxeCode\"."
   },
   "cat": "script"
  },
  {
   "name": "runTimer",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs a timer by tag; onTimerCompleted fires when done.",
    "zh": "按 tag 运行计时器，完成时触发 onTimerCompleted。"
   },
   "sig": "runTimer(tmrTag:String, ?time:Float = 1.0, ?loops:Int = 1):String",
   "ex": [
    {
     "code": "runTimer('myTimer')",
     "note": {
      "en": "- Creates a timer that lasts 1 second and calls onTimerCompleted('myTimer', 1, 0) when completed.",
      "zh": "创建持续 1 秒的计时器，结束时调用 onTimerCompleted('myTimer', 1, 0)。"
     }
    },
    {
     "code": "runTimer('myTimer', 0.5, 3)",
     "note": {
      "en": "- Creates a timer that lasts a half second and repeats thrice.",
      "zh": "创建持续半秒、重复三次的计时器。"
     }
    }
   ],
   "p": [
    {
     "n": "tmrTag",
     "d": {
      "en": "- Timer tag for the \"onTimerCompleted\" function.",
      "zh": "用于 onTimerCompleted 回调的计时器标签。"
     }
    }
   ],
   "desc": {
    "en": "Starts a timer that calls \"onTimerCompleted\" when it ends. Returns the formatted Timer tag.",
    "zh": "Starts a timer that calls \"onTimerCompleted\" when it ends. Returns the formatted Timer tag."
   },
   "cat": "timer"
  },
  {
   "name": "saveFile",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Writes a text file.",
    "zh": "写入文本文件。"
   },
   "sig": "saveFile(file:String, content:String, ?absolute:Bool = false):Bool",
   "ex": [
    {
     "code": "saveFile('data/textFile.txt', 'Hello World!')",
     "note": {
      "en": "- Saves \"Hello World!\" into a text file in \"mods/My-Mod/data/textFile.txt\".",
      "zh": "把 \"Hello World!\" 保存到 \"mods/My-Mod/data/textFile.txt\" 文本文件中。"
     }
    },
    {
     "code": "saveFile('mods/My-Mod/data/textFile.txt', 'Hello World!', true)",
     "note": {
      "en": "- Same as above but with absolute path.",
      "zh": "同上，但使用绝对路径。"
     }
    }
   ],
   "p": [
    {
     "n": "file",
     "d": {
      "en": "- File name path",
      "zh": "文件路径。"
     }
    },
    {
     "n": "content",
     "d": {
      "en": "- Data to save.",
      "zh": "要保存的数据。"
     }
    }
   ],
   "desc": {
    "en": "Returns true if the file was saved successfully.",
    "zh": "Returns true if the file was saved successfully."
   },
   "cat": "file"
  },
  {
   "name": "scaleLuaSprite",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Scales a Lua sprite (deprecated).",
    "zh": "缩放 Lua 精灵（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "scaleObject",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Scales an object and updates its hitbox.",
    "zh": "缩放对象并更新碰撞盒。"
   },
   "sig": "scaleObject(tag:String, x:Float, y:Float, ?updateHitbox:Bool = true):Void",
   "ex": [
    {
     "code": "scaleObject('mySprite', 1.5, 2)",
     "note": {
      "en": "- Object gets stretched 1.5x larger horizontally and 2x larger vertically.",
      "zh": "对象水平拉伸 1.5 倍、垂直拉伸 2 倍。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    },
    {
     "n": "x",
     "d": {
      "en": "- Scale ratio X.",
      "zh": "X 缩放比例。"
     }
    },
    {
     "n": "y",
     "d": {
      "en": "- Scale ratio Y.",
      "zh": "Y 缩放比例。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "screenCenter",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Centers an object on the screen.",
    "zh": "把对象居中到屏幕。"
   },
   "sig": "screenCenter(tag:String, ?axis:String = 'xy'):Void",
   "ex": [
    {
     "code": "screenCenter('mySprite', 'x')",
     "note": {
      "en": "- Objects gets only centered horizontally.",
      "zh": "对象只在水平方向居中。"
     }
    },
    {
     "code": "screenCenter('mySprite', 'y')",
     "note": {
      "en": "- Objects gets only centered vertically.",
      "zh": "对象只在垂直方向居中。"
     }
    },
    {
     "code": "screenCenter('mySprite', 'xy')",
     "note": {
      "en": "- Objects gets centered on both axis.",
      "zh": "对象在双轴上都居中。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "send",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Legacy broadcast helper: sends a custom message carrying a title and a message. Kept for old scripts; use sendMessage instead.",
    "zh": "旧版广播助手：发送带标题和正文的自定义消息。为兼容老脚本保留，建议改用 sendMessage。"
   },
   "sig": "send(message:String, title:String):Void",
   "cat": "online"
  },
  {
   "name": "sendMessage",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Broadcasts a custom message to every player; it arrives in their onCustomMessage(type, message).",
    "zh": "向所有玩家广播自定义消息，对方在 onCustomMessage(type, message) 里收到。"
   },
   "sig": "sendMessage(type:String, message:Dynamic):Void",
   "cat": "online"
  },
  {
   "name": "sendMessageTo",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Sends a custom message to one player by session id.",
    "zh": "按会话 ID 向单个玩家发送自定义消息。"
   },
   "sig": "sendMessageTo(toSID:String, type:String, message:Dynamic):Void",
   "cat": "online"
  },
  {
   "name": "setAchievementScore",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets an achievement's score.",
    "zh": "设置成就分数。"
   },
   "sig": "setAchievementScore(name:String, ?value:Float = 0, ?saveIfNotUnlocked:Bool = true):Float",
   "ex": [
    {
     "code": "setAchievementScore('my_achievement_name', 25)",
     "note": {
      "en": "- Will set the current score of \"my_achievement_name\" to 25 and save, even if doesn't unlock the achievement.",
      "zh": "把 \"my_achievement_name\" 的当前分数设为 25 并保存，即使未解锁成就。"
     }
    },
    {
     "code": "setAchievementScore('my_achievement_name', 3, false)",
     "note": {
      "en": "- Will set the current score of \"my_achievement_name\" to 3 and save only if it unlocks the achievement",
      "zh": "把 \"my_achievement_name\" 的当前分数设为 3，且只在解锁成就时保存。"
     }
    }
   ],
   "p": [
    {
     "n": "name",
     "d": {
      "en": "- Achievement internal name.",
      "zh": "成就内部名称。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to set the score to.",
      "zh": "要设置的分数值。"
     }
    },
    {
     "n": "saveIfNotUnlocked",
     "d": {
      "en": "- Optimization, in case you constantly change the score, set to false.",
      "zh": "优化项：如果会频繁改分数，请设为 false。"
     }
    }
   ],
   "desc": {
    "en": "Sets the score for Achievements with counters (like \"Roadkill Enthusiast\") and returns its new value. Returns -1 and throws an error if the Achievement couldn't be found.",
    "zh": "Sets the score for Achievements with counters (like \"Roadkill Enthusiast\") and returns its new value. Returns -1 and throws an error if the Achievement couldn't be found."
   },
   "cat": "achievements"
  },
  {
   "name": "setBlendMode",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets an object's blend mode.",
    "zh": "设置对象混合模式。"
   },
   "sig": "setBlendMode(tag:String, ?blend:String = ''):Bool",
   "ex": [
    {
     "code": "setBlendMode('mySprite', 'add')",
     "note": {
      "en": "- Changes Blend Mode to \"ADD\".",
      "zh": "把混合模式改为 \"ADD\"。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    },
    {
     "n": "blend",
     "d": {
      "en": "- Blend mode name, leave empty for using the default blend mode.",
      "zh": "混合模式名称，留空则使用默认混合模式。"
     }
    }
   ],
   "desc": {
    "en": "Changes the Blend Mode of an object, similarly to Photoshop and other image editors. Returns whether the operation was successful. tag - Variable name of the instance or Lua Object nametag. blend - Blend mode name, leave empty for using the default blend mode. Examples: setBlendMode('mySprite', 'add') - Changes Blend Mode to \"ADD\". Note: Some blend modes like \"OVERLAY\" just seem to not work at all, this is not my fault!",
    "zh": "Changes the Blend Mode of an object, similarly to Photoshop and other image editors. Returns whether the operation was successful. tag - Variable name of the instance or Lua Object nametag. blend - Blend mode name, leave empty for using the default blend mode. Examples: setBlendMode('mySprite', 'add') - Changes Blend Mode to \"ADD\". Note: Some blend modes like \"OVERLAY\" just seem to not work at all, this is not my fault!"
   },
   "cat": "reflection"
  },
  {
   "name": "setCameraFollowPoint",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets the camera follow point.",
    "zh": "设置相机跟随点（1.0.4）。"
   },
   "sig": "setCameraFollowPoint(x:Float, y:Float):Void",
   "ex": [
    {
     "code": "setCameraFollowPoint(-150.0, 150.0)",
     "note": {
      "en": "- Camera Follow point is set to 150 units to the left and 150 units down.",
      "zh": "镜头跟随点设置为向左 150、向下 150。"
     }
    }
   ],
   "desc": {
    "en": "Set the Game Camera's follow point position.",
    "zh": "Set the Game Camera's follow point position."
   },
   "cat": "camera"
  },
  {
   "name": "setCameraScroll",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets the game camera scroll position.",
    "zh": "设置游戏相机滚动位置（1.0.4）。"
   },
   "sig": "setCameraScroll(x:Float, y:Float):Void",
   "ex": [
    {
     "code": "setCameraScroll(0.0, 0.0)",
     "note": {
      "en": "- Camera Scroll position is set to X: 0 and Y: 0.",
      "zh": "镜头滚动位置设置为 X: 0、Y: 0。"
     }
    }
   ],
   "desc": {
    "en": "Set the Game Camera's current scroll position.",
    "zh": "Set the Game Camera's current scroll position."
   },
   "cat": "camera"
  },
  {
   "name": "setCharacterX",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a character's group X.",
    "zh": "设置角色组 X。"
   },
   "sig": "setCharacterX(character:String, value:Float):Void",
   "p": [
    {
     "n": "character",
     "d": {
      "en": "- \"bf\", \"dad\" or \"gf\".",
      "zh": "角色类型：\"bf\"、\"dad\" 或 \"gf\"。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to set it to.",
      "zh": "要设置的值。"
     }
    }
   ],
   "desc": {
    "en": "Sets a Character Group's X, this will affect all character positions, even if you use \"Change Character\" event.",
    "zh": "Sets a Character Group's X, this will affect all character positions, even if you use \"Change Character\" event."
   },
   "cat": "character"
  },
  {
   "name": "setCharacterY",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a character's group Y.",
    "zh": "设置角色组 Y。"
   },
   "sig": "setCharacterY(character:String, value:Float):Void",
   "p": [
    {
     "n": "character",
     "d": {
      "en": "- \"bf\", \"dad\" or \"gf\".",
      "zh": "角色类型：\"bf\"、\"dad\" 或 \"gf\"。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to set it to.",
      "zh": "要设置的值。"
     }
    }
   ],
   "desc": {
    "en": "Sets a Character Group's Y, this will affect all character positions, even if you use \"Change Character\" event.",
    "zh": "Sets a Character Group's Y, this will affect all character positions, even if you use \"Change Character\" event."
   },
   "cat": "character"
  },
  {
   "name": "setDataFromSave",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Writes a field to a save file.",
    "zh": "写入存档字段。"
   },
   "sig": "setDataFromSave(save:String, field:String, defaultValue:Dynamic):Void",
   "ex": [
    {
     "code": "setDataFromSave('my_mod_savedata', 'score', 1000)",
     "note": {
      "en": "- Saves \"score\" to \"my_mod_savedata.sol\".",
      "zh": "把 \"score\" 保存到 \"my_mod_savedata.sol\"。"
     }
    }
   ],
   "p": [
    {
     "n": "save",
     "d": {
      "en": "- Save Data Name.",
      "zh": "存档数据名称。"
     }
    },
    {
     "n": "field",
     "d": {
      "en": "- Field/Property to get from the Save Data loaded.",
      "zh": "要从已加载的存档数据中获取的字段/属性。"
     }
    }
   ],
   "desc": {
    "en": "Sets a field data to the Save file specified.",
    "zh": "Sets a field data to the Save file specified."
   },
   "cat": "savedata"
  },
  {
   "name": "setFpsOverride",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Pins the old FPS counter to fixed text and colour; call with no arguments to clear the pin.",
    "zh": "把旧版 FPS 计数器固定显示成指定文字和颜色；不带参数调用可解除固定。"
   },
   "sig": "setFpsOverride(?text:String = null, ?color:Int = null):Void",
   "cat": "seiun"
  },
  {
   "name": "setGlobalFromScript",
   "v": {
    "063": true,
    "073": true,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Sets a global on another script.",
    "zh": "设置另一个脚本的全局变量。"
   },
   "cat": "script"
  },
  {
   "name": "setGraphicSize",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Resizes an object's graphic.",
    "zh": "调整对象贴图尺寸。"
   },
   "sig": "setGraphicSize(tag:String, x:Float, ?y:Float = 0, ?updateHitbox:Bool = true):Void",
   "ex": [
    {
     "code": "setGraphicSize('mySprite', 300, 300)",
     "note": {
      "en": "- Object will be 300 pixels wide and 300 pixels tall.",
      "zh": "对象宽 300 像素、高 300 像素。"
     }
    },
    {
     "code": "setGraphicSize('mySprite', 500)",
     "note": {
      "en": "- Object will be 500 pixels wide, height will be scaled keeping its size constraint.",
      "zh": "对象宽 500 像素，高度按比例缩放以保持尺寸约束。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    },
    {
     "n": "x",
     "d": {
      "en": "- Width in pixels.",
      "zh": "宽度（像素）。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "setHaxeVar",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Sets a variable in the Haxe environment.",
    "zh": "在 Haxe 环境设置变量。"
   },
   "sig": "setHaxeVar(varName:String, value:Dynamic):Void",
   "cat": "script"
  },
  {
   "name": "setHealth",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets the player's health.",
    "zh": "设置玩家血量。"
   },
   "sig": "setHealth(?value:Float = 1):Void",
   "p": [
    {
     "n": "value",
     "d": {
      "en": "- New health, 0 will kill you, 2 is full health.",
      "zh": "新的血量，0 会死亡，2 为满血。"
     }
    }
   ],
   "desc": {
    "en": "Sets health.",
    "zh": "Sets health."
   },
   "cat": "score"
  },
  {
   "name": "setHealthBarColors",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets the health bar colors.",
    "zh": "设置血条左右颜色。"
   },
   "sig": "setHealthBarColors(left:String, right:String):Void",
   "ex": [
    {
     "code": "setHealthBarColors('FF0000', '00FF00')",
     "note": {
      "en": "- Makes left side red and right side lime.",
      "zh": "让左侧变红、右侧变青柠色。"
     }
    },
    {
     "code": "setHealthBarColors('red', 'lime')",
     "note": {
      "en": "- Same as above, but using color names.",
      "zh": "同上，但使用颜色名称。"
     }
    }
   ],
   "p": [
    {
     "n": "left",
     "d": {
      "en": "- Color hexadecimal string or color name for the left side of the bar.",
      "zh": "条左侧的颜色十六进制字符串或颜色名称。"
     }
    },
    {
     "n": "right",
     "d": {
      "en": "- Color hexadecimal string or color name for the right side of the bar.",
      "zh": "条右侧的颜色十六进制字符串或颜色名称。"
     }
    }
   ],
   "desc": {
    "en": "Changes Health Bar colors.",
    "zh": "Changes Health Bar colors."
   },
   "cat": "playstate"
  },
  {
   "name": "setHits",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets the hit count.",
    "zh": "设置命中数。"
   },
   "sig": "setHits(value:Int):Void",
   "p": [
    {
     "n": "value",
     "d": {
      "en": "- New hits.",
      "zh": "新的命中数。"
     }
    }
   ],
   "desc": {
    "en": "Sets the Hits.",
    "zh": "Sets the Hits."
   },
   "cat": "score"
  },
  {
   "name": "setLuaSpriteCamera",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Assigns a camera to a Lua sprite (deprecated).",
    "zh": "给 Lua 精灵指定相机（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "setLuaSpriteScrollFactor",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a Lua sprite's scroll factor (deprecated).",
    "zh": "设置 Lua 精灵滚动因子（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "setMania",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: sets the mania (key count).",
    "zh": "SeiunEngine 专属：设置键位数。"
   },
   "sig": "setMania(k:Int, ?skipTween:Dynamic = false, ?animStyle:Dynamic = null):Bool",
   "cat": "uncategorized"
  },
  {
   "name": "setMisses",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets the miss count.",
    "zh": "设置漏键数。"
   },
   "sig": "setMisses(value:Int):Void",
   "p": [
    {
     "n": "value",
     "d": {
      "en": "- New misses.",
      "zh": "新的失误数。"
     }
    }
   ],
   "desc": {
    "en": "Sets the Misses.",
    "zh": "Sets the Misses."
   },
   "cat": "score"
  },
  {
   "name": "setModWindowIcon",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: changes the window icon from a mod.",
    "zh": "SeiunEngine 专属：用模组图标替换窗口图标。"
   },
   "sig": "setModWindowIcon(?modFolder:String):Void",
   "cat": "uncategorized"
  },
  {
   "name": "setNoteCharAnim",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: sets a note's character animation by lane.",
    "zh": "SeiunEngine 专属：按轨道设置 Note 角色动画。"
   },
   "sig": "setNoteCharAnim(noteIndex:Int, anim:String):Bool",
   "cat": "uncategorized"
  },
  {
   "name": "setNoteColor",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: sets a note's HSV color by lane.",
    "zh": "SeiunEngine 专属：按轨道设置 Note HSV 颜色。"
   },
   "sig": "setNoteColor(noteIndex:Int, hue:Float, sat:Float, brt:Float):Bool",
   "cat": "uncategorized"
  },
  {
   "name": "setNoteTexture",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: sets a note's texture by lane.",
    "zh": "SeiunEngine 专属：按轨道设置 Note 纹理。"
   },
   "sig": "setNoteTexture(noteIndex:Int, texture:String):Bool",
   "cat": "uncategorized"
  },
  {
   "name": "setObjectCamera",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Assigns a camera to an object.",
    "zh": "给对象指定相机。"
   },
   "sig": "setObjectCamera(tag:String, ?camera:String = 'game'):Bool",
   "ex": [
    {
     "code": "setObjectCamera('mySprite', 'hud')",
     "note": {
      "en": "- Moves Object named \"mySprite\" to HUD Camera.",
      "zh": "把名为 \"mySprite\" 的对象移到 HUD 镜头。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "setObjectOrder",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Moves an object to a new index in a group/array.",
    "zh": "把对象移动到 Group/数组的新下标。"
   },
   "sig": "setObjectOrder(tag:String, position:Int, ?group:String = null):Void",
   "ex": [
    {
     "code": "setObjectOrder('boyfriendGroup', getObjectOrder('gfGroup'))",
     "note": {
      "en": "- Sets the Player's Character Group to be a layer behind Girlfriend.",
      "zh": "把玩家角色组设为女友后面的层。"
     }
    },
    {
     "code": "setObjectOrder('iconP1', 0, 'uiGroup')",
     "note": {
      "en": "- Makes Player Icon a layer behind everything else.",
      "zh": "把玩家图标放到所有东西的后面一层。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    },
    {
     "n": "position",
     "d": {
      "en": "- New position in the Scene/group.",
      "zh": "在场景/组中的新位置。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "setOldFPS",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Switches the FPS counter to the old (0.6.3-style) one, or back.",
    "zh": "切换 FPS 计数器到旧版（0.6.3 风格）或切回新版。"
   },
   "sig": "setOldFPS(useOld:Bool):Void",
   "cat": "seiun"
  },
  {
   "name": "setOldPause",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Switches the pause menu to the old (0.6.3-style) one, or back.",
    "zh": "切换暂停菜单到旧版（0.6.3 风格）或切回新版。"
   },
   "sig": "setOldPause(useOld:Bool):Void",
   "cat": "seiun"
  },
  {
   "name": "setOnHScript",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a variable on all HScripts.",
    "zh": "给所有 HScript 设置变量。"
   },
   "sig": "setOnHScript(varName:String, value:Dynamic, ?ignoreSelf:Bool = false, ?exclusions:Array<String> = null):Void",
   "desc": {
    "en": "Structurally identical to \"setOnScripts\", but it does not insert the variable into Lua Scripts running.",
    "zh": "Structurally identical to \"setOnScripts\", but it does not insert the variable into Lua Scripts running."
   },
   "cat": "script"
  },
  {
   "name": "setOnLuas",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a variable on all Lua scripts.",
    "zh": "给所有 Lua 脚本设置变量。"
   },
   "sig": "setOnLuas(varName:String, value:Dynamic, ?ignoreSelf:Bool = false, ?exclusions:Array<String> = null):Void",
   "desc": {
    "en": "Structurally identical to \"setOnScripts\", but it does not insert the variable into HScripts running.",
    "zh": "Structurally identical to \"setOnScripts\", but it does not insert the variable into HScripts running."
   },
   "cat": "script"
  },
  {
   "name": "setOnScripts",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a variable on all scripts.",
    "zh": "给所有脚本设置变量。"
   },
   "sig": "setOnScripts(varName:String, value:Dynamic, ?ignoreSelf:Bool = false, ?exclusions:Array<String> = null):Void",
   "ex": [
    {
     "code": "setOnScripts('myCounter', 10)",
     "note": {
      "en": "- This will add a global called \"myCounter\" with value \"10\".This can be accessed in lua through if myCounter == 10 then, for example.",
      "zh": "会添加名为 \"myCounter\"、值为 \"10\" 的全局变量，可在 Lua 中通过 if myCounter == 10 then 访问。"
     }
    }
   ],
   "p": [
    {
     "n": "varName",
     "d": {
      "en": "- Variable name to save.",
      "zh": "要保存的变量名。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to save to variable.",
      "zh": "要保存到变量的值。"
     }
    }
   ],
   "desc": {
    "en": "Saves/Overwrites a global variable to all Lua Script/HScript running currently. This differs from \"setVar\" because you won't need a function like \"getVar\" to get the variable and it will not have its value shared between scripts.",
    "zh": "Saves/Overwrites a global variable to all Lua Script/HScript running currently. This differs from \"setVar\" because you won't need a function like \"getVar\" to get the variable and it will not have its value shared between scripts."
   },
   "cat": "script"
  },
  {
   "name": "setProperty",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a property on the current instance, supports dot paths and maps.",
    "zh": "设置当前实例的属性，支持点路径与 Map。"
   },
   "sig": "setProperty(variable:String, value:Dynamic, ?allowMaps:Bool = false, ?allowInstances:Bool = false):Dynamic",
   "ex": [
    {
     "code": "setProperty('boyfriend.stunned', true)",
     "note": {
      "en": "- Stuns player.",
      "zh": "眩晕玩家。"
     }
    },
    {
     "code": "setProperty('singAnimations[3]', 'singLEFT')",
     "note": {
      "en": "- Will force Right sing animation to be \"singLEFT\".",
      "zh": "强制右侧歌唱动画为 \"singLEFT\"。"
     }
    },
    {
     "code": "setProperty('boyfriend.animOffsets.idle', {-200, 100}, true)",
     "note": {
      "en": "- Changes Player's Idle offsets to X -200, Y 100.",
      "zh": "把玩家 Idle 偏移改为 X -200、Y 100。"
     }
    }
   ],
   "p": [
    {
     "n": "variable",
     "d": {
      "en": "- Variable or Property.",
      "zh": "变量或属性。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to set.",
      "zh": "要设置的值。"
     }
    }
   ],
   "desc": {
    "en": "Sets the value of a property or variable inside PlayState, a variable saved through \"setVar\" or a Lua Sprite/Text.Returns \"value\".",
    "zh": "Sets the value of a property or variable inside PlayState, a variable saved through \"setVar\" or a Lua Sprite/Text.Returns \"value\"."
   },
   "cat": "reflection"
  },
  {
   "name": "setPropertyAdvanced",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": false
   },
   "cat": "script",
   "d": {
    "en": "Commented out in every engine source; not actually callable.",
    "zh": "在所有引擎源码中都被注释掉了，实际不可调用。"
   }
  },
  {
   "name": "setPropertyFromClass",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a static property on a Haxe class.",
    "zh": "设置 Haxe 类的静态属性。"
   },
   "sig": "setPropertyFromClass(classVar:String, variable:String, value:Dynamic, ?allowMaps:Bool = false, ?allowInstances:Bool = false):Dynamic",
   "ex": [
    {
     "code": "setPropertyFromClass('states.PlayState', 'SONG.player1', 'pico-playable')",
     "note": {
      "en": "- Force set Player character to \"pico-playable\".",
      "zh": "强制把玩家角色设为 \"pico-playable\"。"
     }
    }
   ],
   "p": [
    {
     "n": "classVar",
     "d": {
      "en": "- Class variable based on the source folder structure.",
      "zh": "基于源码目录结构的类变量。"
     }
    },
    {
     "n": "variable",
     "d": {
      "en": "- Variable or Property.",
      "zh": "变量或属性。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to set.",
      "zh": "要设置的值。"
     }
    }
   ],
   "desc": {
    "en": "Sets the value of a property inside a class. Returns \"value\".",
    "zh": "Sets the value of a property inside a class. Returns \"value\"."
   },
   "cat": "reflection"
  },
  {
   "name": "setPropertyFromGroup",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a property on a group/array member.",
    "zh": "设置 Group/数组某个成员的属性。"
   },
   "sig": "setPropertyFromGroup(variable:String, index:Int, property:Dynamic, value:Dynamic, ?allowMaps:Bool = false, ?allowInstances:Bool = false):Dynamic",
   "ex": [
    {
     "code": "setPropertyFromGroup('playerStrums', 2, 'visible', false)",
     "note": {
      "en": "- Hides Player's Up note.",
      "zh": "隐藏玩家的上方向音符。"
     }
    },
    {
     "code": "setPropertyFromGroup('unspawnNotes', 0, 'extraData.testVar', true, true)",
     "note": {
      "en": "- Lua equivalent of unspawnNotes[0].extraData.set('testVar', true).",
      "zh": "相当于 unspawnNotes[0].extraData.set('testVar', true) 的 Lua 写法。"
     }
    }
   ],
   "p": [
    {
     "n": "variable",
     "d": {
      "en": "- Group variable.",
      "zh": "分组变量。"
     }
    },
    {
     "n": "index",
     "d": {
      "en": "- Index of a member of the group you put in the previous argument.",
      "zh": "上一个参数指定的组中成员的索引。"
     }
    },
    {
     "n": "property",
     "d": {
      "en": "- Property of the selected member of the group.",
      "zh": "所选组成员（对象）的属性。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to set.",
      "zh": "要设置的值。"
     }
    }
   ],
   "desc": {
    "en": "Sets the value of a property of a member inside a FlxTypedGroup/FlxSpriteGroup. Returns \"value\".",
    "zh": "Sets the value of a property of a member inside a FlxTypedGroup/FlxSpriteGroup. Returns \"value\"."
   },
   "cat": "reflection"
  },
  {
   "name": "setPropertyLuaSprite",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a property on a Lua sprite (deprecated).",
    "zh": "设置 Lua 精灵属性（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "setRatingFC",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets the FC state.",
    "zh": "设置 FC 状态。"
   },
   "sig": "setRatingFC(value:String):Void",
   "p": [
    {
     "n": "value",
     "d": {
      "en": "- Sets Rating FC string.",
      "zh": "设置评级 FC 字符串。"
     }
    }
   ],
   "desc": {
    "en": "Changes Rating FC (Clear, SDCB, FC, GFC, SFC).",
    "zh": "Changes Rating FC (Clear, SDCB, FC, GFC, SFC)."
   },
   "cat": "score"
  },
  {
   "name": "setRatingName",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets the rating name.",
    "zh": "设置评级名。"
   },
   "sig": "setRatingName(value:String):Void",
   "p": [
    {
     "n": "value",
     "d": {
      "en": "- Sets Rating name.",
      "zh": "设置评级名称。"
     }
    }
   ],
   "desc": {
    "en": "Changes Rating Name (Good, Meh, Shit, etc.)",
    "zh": "Changes Rating Name (Good, Meh, Shit, etc.)"
   },
   "cat": "score"
  },
  {
   "name": "setRatingPercent",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets the rating percent.",
    "zh": "设置评级百分比。"
   },
   "sig": "setRatingPercent(value:Float):Void",
   "p": [
    {
     "n": "value",
     "d": {
      "en": "- Sets Rating percent (normally ranges from 0 to 1).",
      "zh": "设置评级百分比（通常为 0 到 1）。"
     }
    }
   ],
   "desc": {
    "en": "Changes Rating Percentage.",
    "zh": "Changes Rating Percentage."
   },
   "cat": "score"
  },
  {
   "name": "setScore",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets the score.",
    "zh": "设置分数。"
   },
   "sig": "setScore(value:Int):Void",
   "p": [
    {
     "n": "value",
     "d": {
      "en": "- New score.",
      "zh": "新的分数。"
     }
    }
   ],
   "desc": {
    "en": "Sets the Score.",
    "zh": "Sets the Score."
   },
   "cat": "score"
  },
  {
   "name": "setScrollFactor",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets an object's scroll factor.",
    "zh": "设置对象的滚动因子。"
   },
   "sig": "setScrollFactor(tag:String, scrollX:Float, scrollY:Float):Void",
   "ex": [
    {
     "code": "setScrollFactor('mySprite', 0, 0)",
     "note": {
      "en": "- Object will look like it's immobile/never gets displaced.",
      "zh": "对象看起来像固定不动/永不移位。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    },
    {
     "n": "scrollX",
     "d": {
      "en": "- 1 = Normal parallax.",
      "zh": "1 = 正常视差。"
     }
    },
    {
     "n": "scrollY",
     "d": {
      "en": "- 1 = Normal parallax.",
      "zh": "1 = 正常视差。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "setShaderBool",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a bool shader parameter.",
    "zh": "设置着色器布尔参数。"
   },
   "sig": "setShaderBool(tag:String, prop:String, value:Bool):Bool",
   "ex": [
    {
     "code": "setShaderBool('mySprite', 'iVar', true)",
     "note": {
      "en": "- Sets the value of an uniform variable named \"iVar\" from a Lua Sprite named \"mySprite\" to \"true\".",
      "zh": "把名为 \"mySprite\" 的 Lua Sprite 中名为 \"iVar\" 的 uniform 变量设为 \"true\"。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "prop",
     "d": {
      "en": "- Uniform variable name.",
      "zh": "Uniform 变量名。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to set.",
      "zh": "要设置的值。"
     }
    }
   ],
   "desc": {
    "en": "Sets an \"uniform bool\" shader variable's value. Returns \"true\" if the operation was successful.",
    "zh": "Sets an \"uniform bool\" shader variable's value. Returns \"true\" if the operation was successful."
   },
   "cat": "shaders"
  },
  {
   "name": "setShaderBoolArray",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a bool array shader parameter.",
    "zh": "设置着色器布尔数组参数。"
   },
   "sig": "setShaderBoolArray(tag:String, prop:String, value:Array<Bool>):Bool",
   "ex": [
    {
     "code": "setShaderBoolArray('mySprite', 'iVar', {true, false, true})",
     "note": {
      "en": "- Sets the value of an uniform variable named \"iVar\" from a Lua Sprite named \"mySprite\" to an Array of \"[true, false, true]\".",
      "zh": "把名为 \"mySprite\" 的 Lua Sprite 中名为 \"iVar\" 的 uniform 变量设为数组 \"[true, false, true]\"。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "prop",
     "d": {
      "en": "- Uniform variable name.",
      "zh": "Uniform 变量名。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to set.",
      "zh": "要设置的值。"
     }
    }
   ],
   "desc": {
    "en": "Sets an \"uniform bool\" shader variable's array values. Returns \"true\" if the operation was successful.",
    "zh": "Sets an \"uniform bool\" shader variable's array values. Returns \"true\" if the operation was successful."
   },
   "cat": "shaders"
  },
  {
   "name": "setShaderFloat",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a float shader parameter.",
    "zh": "设置着色器浮点参数。"
   },
   "sig": "setShaderFloat(tag:String, prop:String, value:Float):Bool",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "prop",
     "d": {
      "en": "- Uniform variable name.",
      "zh": "Uniform 变量名。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to set.",
      "zh": "要设置的值。"
     }
    }
   ],
   "desc": {
    "en": "Sets an \"uniform float\" shader variable's value. Returns \"true\" if the operation was successful.",
    "zh": "Sets an \"uniform float\" shader variable's value. Returns \"true\" if the operation was successful."
   },
   "cat": "shaders"
  },
  {
   "name": "setShaderFloatArray",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a float array shader parameter.",
    "zh": "设置着色器浮点数组参数。"
   },
   "sig": "setShaderFloatArray(tag:String, prop:String, value:Array<Float>):Bool",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "prop",
     "d": {
      "en": "- Uniform variable name.",
      "zh": "Uniform 变量名。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to set.",
      "zh": "要设置的值。"
     }
    }
   ],
   "desc": {
    "en": "Sets an \"uniform float\", \"uniform vec2\", \"uniform vec3\" or \"uniform vec4\" shader variable's array values. Returns \"true\" if the operation was successful.",
    "zh": "Sets an \"uniform float\", \"uniform vec2\", \"uniform vec3\" or \"uniform vec4\" shader variable's array values. Returns \"true\" if the operation was successful."
   },
   "cat": "shaders"
  },
  {
   "name": "setShaderInt",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets an int shader parameter.",
    "zh": "设置着色器整数参数。"
   },
   "sig": "setShaderInt(tag:String, prop:String, value:Int):Bool",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "prop",
     "d": {
      "en": "- Uniform variable name.",
      "zh": "Uniform 变量名。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to set.",
      "zh": "要设置的值。"
     }
    }
   ],
   "desc": {
    "en": "Sets an \"uniform int\" shader variable's value. Returns \"true\" if the operation was successful.",
    "zh": "Sets an \"uniform int\" shader variable's value. Returns \"true\" if the operation was successful."
   },
   "cat": "shaders"
  },
  {
   "name": "setShaderIntArray",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets an int array shader parameter.",
    "zh": "设置着色器整数数组参数。"
   },
   "sig": "setShaderIntArray(tag:String, prop:String, value:Array<Int>):Bool",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "prop",
     "d": {
      "en": "- Uniform variable name.",
      "zh": "Uniform 变量名。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to set.",
      "zh": "要设置的值。"
     }
    }
   ],
   "desc": {
    "en": "Sets an \"uniform int\" shader variable's array values. Returns \"true\" if the operation was successful.",
    "zh": "Sets an \"uniform int\" shader variable's array values. Returns \"true\" if the operation was successful."
   },
   "cat": "shaders"
  },
  {
   "name": "setShaderSampler2D",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a sampler2D texture parameter.",
    "zh": "设置 sampler2D 纹理参数。"
   },
   "sig": "setShaderSampler2D(tag:String, prop:String, bitmapPath:Float):Bool",
   "ex": [
    {
     "code": "setShaderBool('mySprite', 'iVar', 'myImage')",
     "note": {
      "en": "- Imports \"mods/My-Mod/images/myImage.png\" to the Sampler2D variable.",
      "zh": "把 \"mods/My-Mod/images/myImage.png\" 导入 Sampler2D 变量。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "prop",
     "d": {
      "en": "- Uniform variable name.",
      "zh": "Uniform 变量名。"
     }
    },
    {
     "n": "bitmapPath",
     "d": {
      "en": "- Image path, don't include the extension!",
      "zh": "图片路径，不要包含扩展名！"
     }
    }
   ],
   "desc": {
    "en": "Imports a Bitmap to an \"uniform sampler2D\" shader variable. Returns \"true\" if the operation was successful.",
    "zh": "Imports a Bitmap to an \"uniform sampler2D\" shader variable. Returns \"true\" if the operation was successful."
   },
   "cat": "shaders"
  },
  {
   "name": "setSoundPitch",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a sound's pitch.",
    "zh": "设置声音音调。"
   },
   "sig": "setSoundPitch(tag:String, value:Float, ?doPause:Bool = false):Void",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sound nametag, use \"null\" for the Music from \"playMusic\".",
      "zh": "Lua 声音标签名，要指向 playMusic 播放的音乐时用 \"null\"。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Pitch to set it to.",
      "zh": "要设置的音高。"
     }
    },
    {
     "n": "doPause (Optional)",
     "d": {
      "en": "- Pauses and resumes sound while changing pitch, might be needed to update the Pitch properly unless the sound is already paused.",
      "zh": "改变音高时暂停/恢复声音；除非声音已暂停，否则可能需要它来正确更新音高。"
     }
    }
   ],
   "desc": {
    "en": "Sets a Lua Sound's pitch shift.",
    "zh": "Sets a Lua Sound's pitch shift."
   },
   "cat": "sound"
  },
  {
   "name": "setSoundTime",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a sound's play time (ms).",
    "zh": "设置声音播放时间（毫秒）。"
   },
   "sig": "setSoundTime(tag:String, value:Float):Void",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sound nametag, use \"null\" for the Music from \"playMusic\".",
      "zh": "Lua 声音标签名，要指向 playMusic 播放的音乐时用 \"null\"。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Time to set it to, in milliseconds.",
      "zh": "要设置的时间（毫秒）。"
     }
    }
   ],
   "desc": {
    "en": "Sets a Lua Sound's time position.",
    "zh": "Sets a Lua Sound's time position."
   },
   "cat": "sound"
  },
  {
   "name": "setSoundVolume",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a sound's volume.",
    "zh": "设置声音音量。"
   },
   "sig": "setSoundVolume(tag:String, value:Float):Void",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sound nametag, use \"null\" for the Music from \"playMusic\".",
      "zh": "Lua 声音标签名，要指向 playMusic 播放的音乐时用 \"null\"。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Volume to set it to, ranges from 0 to 1.",
      "zh": "要设置的音量，范围为 0 到 1。"
     }
    }
   ],
   "desc": {
    "en": "Sets a Lua Sound's volume.",
    "zh": "Sets a Lua Sound's volume."
   },
   "cat": "sound"
  },
  {
   "name": "setSpriteShader",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Applies a shader to an object.",
    "zh": "给对象应用着色器。"
   },
   "sig": "setSpriteShader(tag:String, shaderName:String):Bool",
   "ex": [
    {
     "code": "setSpriteShader('mySprite', 'pixelate')",
     "note": {
      "en": "- Sets Lua Sprite with tag \"mySprite\" to use \"mods/My-Mod/shaders/pixelate.frag\" shader.",
      "zh": "让标签为 \"mySprite\" 的 Lua Sprite 使用 \"mods/My-Mod/shaders/pixelate.frag\" 着色器。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "shaderName",
     "d": {
      "en": "- Shader .vert/.frag name, don't include the extension!",
      "zh": "着色器 .vert/.frag 名称，不要包含扩展名！"
     }
    }
   ],
   "desc": {
    "en": "Sets a Sprite's Shader to a .frag/.vert file inside \"shaders/\" folder. Returns \"true\" if the operation was successful.",
    "zh": "Sets a Sprite's Shader to a .frag/.vert file inside \"shaders/\" folder. Returns \"true\" if the operation was successful."
   },
   "cat": "shaders"
  },
  {
   "name": "setTextAlignment",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets text alignment (left/center/right/justify).",
    "zh": "设置对齐方式（left/center/right/justify）。"
   },
   "sig": "setTextAlignment(tag:String, ?alignment:String = 'left'):Bool",
   "ex": [
    {
     "code": "setTextAlignment('myText', 'center')",
     "note": {
      "en": "- Makes a Lua Text centered.",
      "zh": "让 Lua Text 居中。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Text instance variable/Lua Text nametag.",
      "zh": "文本实例变量/Lua Text 标签名。"
     }
    },
    {
     "n": "alignment",
     "d": {
      "en": "- Can be: \"left\", \"right\", \"center\", \"justify\". Defaults to \"left\".",
      "zh": "可以是：\"left\"、\"right\"、\"center\"、\"justify\"，默认为 \"left\"。"
     }
    }
   ],
   "desc": {
    "en": "Changes a Text's Alignment. Returns true if the operation was successful, throws an error if text object is missing and returns false.",
    "zh": "Changes a Text's Alignment. Returns true if the operation was successful, throws an error if text object is missing and returns false."
   },
   "cat": "text"
  },
  {
   "name": "setTextAutoSize",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Toggles text auto-size.",
    "zh": "切换文本自动尺寸。"
   },
   "sig": "setTextAutoSize(tag:String, value:Bool):Bool",
   "ex": [
    {
     "code": "setTextAutoSize('myText', false)",
     "note": {
      "en": "- Disable auto-size.",
      "zh": "关闭自动尺寸。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Text instance variable/Lua Text nametag.",
      "zh": "文本实例变量/Lua Text 标签名。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to set it to.",
      "zh": "要设置的值。"
     }
    }
   ],
   "desc": {
    "en": "Changes a Text's Auto Size property. Returns true if the operation was successful, throws an error if text object is missing and returns false.",
    "zh": "Changes a Text's Auto Size property. Returns true if the operation was successful, throws an error if text object is missing and returns false."
   },
   "cat": "text"
  },
  {
   "name": "setTextBorder",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets the text border style/size/color.",
    "zh": "设置文本描边样式、粗细与颜色。"
   },
   "sig": "setTextBorder(tag:String, size:Float, color:String, ?style:String = 'outline'):Bool",
   "ex": [
    {
     "code": "setTextBorder('myText', 3, 'black')",
     "note": {
      "en": "- Sets a thick black outline to the text.",
      "zh": "给文本设置粗黑描边。"
     }
    },
    {
     "code": "setTextBorder('myText', 1, 'FF0000', 'outline_fast')",
     "note": {
      "en": "- Sets a Fast/Optimized thin red outline to the text.",
      "zh": "给文本设置快速/优化的细红描边。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Text instance variable/Lua Text nametag.",
      "zh": "文本实例变量/Lua Text 标签名。"
     }
    },
    {
     "n": "size",
     "d": {
      "en": "- Border thickness.",
      "zh": "边框粗细。"
     }
    },
    {
     "n": "color",
     "d": {
      "en": "- Color hexadecimal string or color name.",
      "zh": "颜色十六进制字符串或颜色名称。"
     }
    }
   ],
   "desc": {
    "en": "Changes a Text's Border properties. Returns true if the operation was successful, throws an error if text object is missing and returns false.",
    "zh": "Changes a Text's Border properties. Returns true if the operation was successful, throws an error if text object is missing and returns false."
   },
   "cat": "text"
  },
  {
   "name": "setTextColor",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets the text color.",
    "zh": "设置文本颜色。"
   },
   "sig": "setTextColor(tag:String, color:String):Bool",
   "ex": [
    {
     "code": "setTextColor('myText', '7F7F7F')",
     "note": {
      "en": "- Makes text gray.",
      "zh": "让文本变灰。"
     }
    },
    {
     "code": "setTextColor('myText', 'red')",
     "note": {
      "en": "- Makes text red.",
      "zh": "让文本变红。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Text instance variable/Lua Text nametag.",
      "zh": "文本实例变量/Lua Text 标签名。"
     }
    },
    {
     "n": "color",
     "d": {
      "en": "- Color hexadecimal string or color name.",
      "zh": "颜色十六进制字符串或颜色名称。"
     }
    }
   ],
   "desc": {
    "en": "Changes a Text's color. Returns true if the operation was successful, throws an error if text object is missing and returns false.",
    "zh": "Changes a Text's color. Returns true if the operation was successful, throws an error if text object is missing and returns false."
   },
   "cat": "text"
  },
  {
   "name": "setTextFont",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets the text font.",
    "zh": "设置文本字体。"
   },
   "sig": "setTextFont(tag:String, font:String):Bool",
   "ex": [
    {
     "code": "setTextFont('myText', 'comicSans.ttf')",
     "note": {
      "en": "- Loads font from \"mods/My-Mod/fonts/comicSans.ttf\" into \"myText\" Lua Text.",
      "zh": "把 \"mods/My-Mod/fonts/comicSans.ttf\" 字体加载到 \"myText\" Lua Text。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Text instance variable/Lua Text nametag.",
      "zh": "文本实例变量/Lua Text 标签名。"
     }
    },
    {
     "n": "font",
     "d": {
      "en": "- Text font path.",
      "zh": "文本字体路径。"
     }
    }
   ],
   "desc": {
    "en": "Changes a Text's font. Returns true if the operation was successful, throws an error if text object is missing and returns false.",
    "zh": "Changes a Text's font. Returns true if the operation was successful, throws an error if text object is missing and returns false."
   },
   "cat": "text"
  },
  {
   "name": "setTextHeight",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a text object's field height.",
    "zh": "设置文本域高度（0.7.3+）。"
   },
   "sig": "setTextHeight(tag:String, height:Float):Bool",
   "ex": [
    {
     "code": "setTextHeight('myText', 50)",
     "note": {
      "en": "- Make the text's max height be 50 pixels.",
      "zh": "把文本最大高度设为 50 像素。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Text instance variable/Lua Text nametag.",
      "zh": "文本实例变量/Lua Text 标签名。"
     }
    },
    {
     "n": "size",
     "d": {
      "en": "- New height, set to 0 to make it automatic.",
      "zh": "新的高度，设为 0 自动计算。"
     }
    }
   ],
   "desc": {
    "en": "Changes a Text's max height (in pixels). Returns true if the operation was successful, throws an error if text object is missing and returns false.",
    "zh": "Changes a Text's max height (in pixels). Returns true if the operation was successful, throws an error if text object is missing and returns false."
   },
   "cat": "text"
  },
  {
   "name": "setTextItalic",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Toggles italic text.",
    "zh": "切换斜体。"
   },
   "sig": "setTextItalic(tag:String, italic:Bool):Bool",
   "ex": [
    {
     "code": "setTextItalic('myText', true)",
     "note": {
      "en": "- Toggle on Italic in a Lua Text.",
      "zh": "在 Lua Text 中切换斜体。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Text instance variable/Lua Text nametag.",
      "zh": "文本实例变量/Lua Text 标签名。"
     }
    },
    {
     "n": "italic",
     "d": {
      "en": "- Value to set it to.",
      "zh": "要设置的值。"
     }
    }
   ],
   "desc": {
    "en": "Toggles Italic in a Text. Returns true if the operation was successful, throws an error if text object is missing and returns false.",
    "zh": "Toggles Italic in a Text. Returns true if the operation was successful, throws an error if text object is missing and returns false."
   },
   "cat": "text"
  },
  {
   "name": "setTextSize",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a text object's font size.",
    "zh": "设置文本字号。"
   },
   "sig": "setTextSize(tag:String, size:Int):Bool",
   "ex": [
    {
     "code": "setTextSize('myText', 32)",
     "note": {
      "en": "- Make the text really big.",
      "zh": "把文本变得很大。"
     }
    },
    {
     "code": "setTextSize('myText', 4)",
     "note": {
      "en": "- Make the text really small.",
      "zh": "把文本变得很小。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Text instance variable/Lua Text nametag.",
      "zh": "文本实例变量/Lua Text 标签名。"
     }
    },
    {
     "n": "size",
     "d": {
      "en": "- New font size.",
      "zh": "新的字号。"
     }
    }
   ],
   "desc": {
    "en": "Changes a Text's Font size. Returns true if the operation was successful, throws an error if text object is missing and returns false.",
    "zh": "Changes a Text's Font size. Returns true if the operation was successful, throws an error if text object is missing and returns false."
   },
   "cat": "text"
  },
  {
   "name": "setTextString",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a text object's string.",
    "zh": "设置文本内容。"
   },
   "sig": "setTextString(tag:String, text:String):Bool",
   "ex": [
    {
     "code": "setTextString('myText', 'Goodbye World!')",
     "note": {
      "en": "- Changes the Lua Text's text to \"Goodbye World!\".",
      "zh": "把 Lua Text 的文本改为 \"Goodbye World!\"。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Text instance variable/Lua Text nametag.",
      "zh": "文本实例变量/Lua Text 标签名。"
     }
    },
    {
     "n": "text",
     "d": {
      "en": "- Text to set.",
      "zh": "要设置的文本。"
     }
    }
   ],
   "desc": {
    "en": "Changes a Text's string. Returns true if the operation was successful, throws an error if text object is missing and returns false.",
    "zh": "Changes a Text's string. Returns true if the operation was successful, throws an error if text object is missing and returns false."
   },
   "cat": "text"
  },
  {
   "name": "setTextWidth",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets a text object's field width.",
    "zh": "设置文本域宽度。"
   },
   "sig": "setTextWidth(tag:String, width:Float):Bool",
   "ex": [
    {
     "code": "setTextWidth('myText', 150)",
     "note": {
      "en": "- Make the text's max width be 150 pixels.",
      "zh": "把文本最大宽度设为 150 像素。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Text instance variable/Lua Text nametag.",
      "zh": "文本实例变量/Lua Text 标签名。"
     }
    },
    {
     "n": "size",
     "d": {
      "en": "- New width, set to 0 to make it automatic.",
      "zh": "新的宽度，设为 0 自动计算。"
     }
    }
   ],
   "desc": {
    "en": "Changes a Text's max width per line (in pixels). Returns true if the operation was successful, throws an error if text object is missing and returns false.",
    "zh": "Changes a Text's max width per line (in pixels). Returns true if the operation was successful, throws an error if text object is missing and returns false."
   },
   "cat": "text"
  },
  {
   "name": "setTimeBarColors",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Sets the time bar colors.",
    "zh": "设置时间条左右颜色。"
   },
   "sig": "setTimeBarColors(left:String, right:String):Void",
   "ex": [
    {
     "code": "setTimeBarColors('FF0000', '00FF00')",
     "note": {
      "en": "- Makes left side red and right side lime.",
      "zh": "让左侧变红、右侧变青柠色。"
     }
    },
    {
     "code": "setTimeBarColors('red', 'lime')",
     "note": {
      "en": "- Same as above, but using color names.",
      "zh": "同上，但使用颜色名称。"
     }
    }
   ],
   "p": [
    {
     "n": "left",
     "d": {
      "en": "- Color hexadecimal string or color name for the left side of the bar.",
      "zh": "条左侧的颜色十六进制字符串或颜色名称。"
     }
    },
    {
     "n": "right",
     "d": {
      "en": "- Color hexadecimal string or color name for the right side of the bar.",
      "zh": "条右侧的颜色十六进制字符串或颜色名称。"
     }
    }
   ],
   "desc": {
    "en": "Changes Time Bar colors.",
    "zh": "Changes Time Bar colors."
   },
   "cat": "playstate"
  },
  {
   "name": "setVar",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Stores a value in the script variables.",
    "zh": "把值存入脚本变量表（0.7.3+）。"
   },
   "sig": "setVar(varName:String, value:Dynamic):Dynamic",
   "ex": [
    {
     "code": "setVar('storedValue', 10.5)",
     "note": {
      "en": "- Saves \"10.5\" into a variable named \"storedValue\".",
      "zh": "把 \"10.5\" 保存到名为 \"storedValue\" 的变量中。"
     }
    }
   ],
   "p": [
    {
     "n": "varName",
     "d": {
      "en": "- Variable name to save.",
      "zh": "要保存的变量名。"
     }
    },
    {
     "n": "value",
     "d": {
      "en": "- Value to save to variable.",
      "zh": "要保存到变量的值。"
     }
    }
   ],
   "desc": {
    "en": "Stores a variable, allowing all Lua Scripts and HScript to access it through \"getVar\". Returns the value that was inserted.",
    "zh": "Stores a variable, allowing all Lua Scripts and HScript to access it through \"getVar\". Returns the value that was inserted."
   },
   "cat": "script"
  },
  {
   "name": "soundFadeCancel",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Cancels a pending sound fade.",
    "zh": "取消待执行的声音淡入淡出。"
   },
   "sig": "soundFadeCancel(tag:String):Void",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sound nametag, use \"null\" for the Music from \"playMusic\".",
      "zh": "Lua 声音标签名，要指向 playMusic 播放的音乐时用 \"null\"。"
     }
    }
   ],
   "desc": {
    "en": "Stops the Fade In/Out of a Lua Sound with a specific tag.",
    "zh": "Stops the Fade In/Out of a Lua Sound with a specific tag."
   },
   "cat": "sound"
  },
  {
   "name": "soundFadeIn",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Fades a sound in.",
    "zh": "淡入声音。"
   },
   "sig": "soundFadeIn(tag:String, duration:Float, ?fromValue:Float = 0, ?toValue:Float = 1):Void",
   "ex": [
    {
     "code": "soundFadeIn('mySound', 0.5)",
     "note": {
      "en": "- Fades \"mySound\" Lua Sound in 0.5 seconds.",
      "zh": "0.5 秒内淡入 \"mySound\" Lua 声音。"
     }
    },
    {
     "code": "soundFadeIn(_, 0.5)",
     "note": {
      "en": "- Fades background music in 0.5 seconds.",
      "zh": "0.5 秒内淡入背景音乐。"
     }
    }
   ],
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sound nametag, use \"null\" for the Music from \"playMusic\".",
      "zh": "Lua 声音标签名，要指向 playMusic 播放的音乐时用 \"null\"。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- Tween duration.",
      "zh": "补间时长。"
     }
    },
    {
     "n": "fromValue",
     "d": {
      "en": "- Tween initial volume.",
      "zh": "补间的初始音量。"
     }
    },
    {
     "n": "toValue",
     "d": {
      "en": "- Tween target volume.",
      "zh": "补间的目标音量。"
     }
    }
   ],
   "desc": {
    "en": "Tweens the volume from a Lua Sound with a specific tag doing a Fade In.",
    "zh": "Tweens the volume from a Lua Sound with a specific tag doing a Fade In."
   },
   "cat": "sound"
  },
  {
   "name": "soundFadeOut",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Fades a sound out.",
    "zh": "淡出声音。"
   },
   "sig": "soundFadeOut(tag:String, duration:Float, ?toValue:Float = 0):Void",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sound nametag, use \"null\" for the Music from \"playMusic\".",
      "zh": "Lua 声音标签名，要指向 playMusic 播放的音乐时用 \"null\"。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- Tween duration.",
      "zh": "补间时长。"
     }
    },
    {
     "n": "toValue",
     "d": {
      "en": "- Tween target volume.",
      "zh": "补间的目标音量。"
     }
    }
   ],
   "desc": {
    "en": "Tweens the volume from a Lua Sound with a specific tag doing a Fade Out.",
    "zh": "Tweens the volume from a Lua Sound with a specific tag doing a Fade Out."
   },
   "cat": "sound"
  },
  {
   "name": "startCountdown",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Starts the countdown manually.",
    "zh": "手动开始倒计时。"
   },
   "sig": "Usage: startCountdown()",
   "desc": {
    "en": "Starts the countdown, should be used after finishing your Pre-Song Cutscene.",
    "zh": "Starts the countdown, should be used after finishing your Pre-Song Cutscene."
   },
   "cat": "playstate"
  },
  {
   "name": "startDialogue",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Starts the dialogue with a custom file.",
    "zh": "用指定文件开始对话。"
   },
   "sig": "startDialogue(dialogueFile:String, ?music:String):Void",
   "ex": [
    {
     "code": "startDialogue('dialogue')",
     "note": {
      "en": "- Loads \"dialogue.json\" inside the chart folder, will prefer \"dialogue_pt-BR.json\" if you're playing on Portuguese (Brazil).",
      "zh": "加载谱面文件夹内的 \"dialogue.json\"，若你使用巴西葡萄牙语则优先 \"dialogue_pt-BR.json\"。"
     }
    },
    {
     "code": "startDialogue('dialogue', 'breakfast')",
     "note": {
      "en": "- Same as above, but plays \"Breakfast\" as background music.",
      "zh": "同上，但播放 \"Breakfast\" 作为背景音乐。"
     }
    }
   ],
   "p": [
    {
     "n": "dialogueFile",
     "d": {
      "en": "- Dialogue file .JSON name.",
      "zh": "对话文件 .JSON 名称。"
     }
    }
   ],
   "desc": {
    "en": "Loads a Dialogue .JSON inside the Chart folder, handles translation loading automatically.",
    "zh": "Loads a Dialogue .JSON inside the Chart folder, handles translation loading automatically."
   },
   "cat": "playstate"
  },
  {
   "name": "startTween",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Starts an advanced tween with an options table.",
    "zh": "用 options 表启动高级补间（0.7.3+）。"
   },
   "sig": "startTween(twnTag:String, objTag:String, values:Any, duration:Float, ?options:Any = null):String",
   "ex": [
    {
     "code": "startTween('someBFtween', 'boyfriend.scale', {x = 1.5, y = 1.5}, 0.5, {ease = 'sineOut'})",
     "note": {
      "en": "- Starts a tween for Player's Scale.",
      "zh": "为玩家的缩放启动补间。"
     }
    },
    {
     "code": "startTween('mySpriteTween', 'mySprite', {x = 1000, y = 500}, 0.5, {ease = 'quadOut', onComplete = 'myTween'})",
     "note": {
      "en": "- Starts a tween on the Position of \"mySprite\" Lua Sprite, calls function myTween('mySpriteTween', 'mySprite') on complete.",
      "zh": "对 \"mySprite\" Lua Sprite 的位置启动补间，完成后调用 myTween('mySpriteTween', 'mySprite')。"
     }
    }
   ],
   "p": [
    {
     "n": "twnTag",
     "d": {
      "en": "- Tween tag for the \"onTweenCompleted\" function, it should be unique or it will overwrite the previous one with the same name.",
      "zh": "用于 onTweenCompleted 回调的补间标签，必须唯一，否则会覆盖同名补间。"
     }
    },
    {
     "n": "objTag",
     "d": {
      "en": "- Sprite variable name or Lua Sprite nametag.",
      "zh": "Sprite 变量名或 Lua Sprite 标签名。"
     }
    },
    {
     "n": "values",
     "d": {
      "en": "- A table with the properties to change and its target values at the end of the tween.",
      "zh": "一个表格，包含要更改的属性及其在补间结束时的目标值。"
     }
    },
    {
     "n": "duration",
     "d": {
      "en": "- Tween duration.",
      "zh": "补间时长。"
     }
    }
   ],
   "desc": {
    "en": "Starts a complex tween and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag.",
    "zh": "Starts a complex tween and call function \"onTweenCompleted\" when it ends. Returns the formatted Tween tag."
   },
   "cat": "tween"
  },
  {
   "name": "startVideo",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Plays a video file (cutscene).",
    "zh": "播放视频文件（过场）。"
   },
   "sig": "startVideo(videoFile:String, ?canSkip:Bool = true, ?forMidSong:Bool = false, ?shouldLoop:Bool = false, ?playOnLoad:Bool = true):Void",
   "ex": [
    {
     "code": "startVideo('test_video')",
     "note": {
      "en": "- Plays the video mods/My-Mod/videos/test_video.mp4.",
      "zh": "播放视频 mods/My-Mod/videos/test_video.mp4。"
     }
    }
   ],
   "p": [
    {
     "n": "videoFile",
     "d": {
      "en": "- Video .MP4 file located inside \"videos/\" folder, don't include the extension!",
      "zh": "\"videos/\" 文件夹内的 .MP4 视频文件，不要包含扩展名！"
     }
    }
   ],
   "desc": {
    "en": "Plays a Video Cutscene.",
    "zh": "Plays a Video Cutscene."
   },
   "cat": "playstate"
  },
  {
   "name": "stopSound",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Stops a sound.",
    "zh": "停止声音。"
   },
   "sig": "stopSound(tag:String):Void",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Lua Sound nametag, use \"null\" for the Music from \"playMusic\".",
      "zh": "Lua 声音标签名，要指向 playMusic 播放的音乐时用 \"null\"。"
     }
    }
   ],
   "desc": {
    "en": "Interrupts and clears a Lua Sound with a specific tag.",
    "zh": "Interrupts and clears a Lua Sound with a specific tag."
   },
   "cat": "sound"
  },
  {
   "name": "stringEndsWith",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Checks whether a string ends with another.",
    "zh": "检查字符串是否以某串结尾。"
   },
   "sig": "stringEndsWith(str:String, end:String):Bool",
   "ex": [
    {
     "code": "stringEndsWith('Test', 'st')",
     "note": {
      "en": "- \"Test\" ends with \"st\", returns true.",
      "zh": "- \"Test\" 以 \"st\" 结尾，返回 true。"
     }
    },
    {
     "code": "stringEndsWith('Test', 'Z')",
     "note": {
      "en": "- \"Test\" doesn't ends with \"Z\", returns false.",
      "zh": "- \"Test\" 不以 \"Z\" 结尾，返回 false。"
     }
    }
   ],
   "p": [
    {
     "n": "str",
     "d": {
      "en": "- String being checked.",
      "zh": "被检查的字符串。"
     }
    },
    {
     "n": "end",
     "d": {
      "en": "- String to check if the previous value ends with it.",
      "zh": "用来检查前一个值是否以其结尾的字符串。"
     }
    }
   ],
   "desc": {
    "en": "Shortcut for StringTools.endsWith in Lua.",
    "zh": "Shortcut for StringTools.endsWith in Lua."
   },
   "cat": "uncategorized"
  },
  {
   "name": "stringSplit",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Splits a string into an array.",
    "zh": "按分隔符拆分字符串。"
   },
   "sig": "stringSplit(str:String, split:String):Array<String>",
   "ex": [
    {
     "code": "stringSplit('A,B,C,D,E', ',')",
     "note": {
      "en": "- Separates the string through commas, returns the following table: {'A', 'B', 'C', 'D', 'E'}",
      "zh": "用逗号分隔字符串，返回如下表格：{'A', 'B', 'C', 'D', 'E'}。"
     }
    }
   ],
   "p": [
    {
     "n": "str",
     "d": {
      "en": "- String being checked.",
      "zh": "被检查的字符串。"
     }
    },
    {
     "n": "split",
     "d": {
      "en": "- String delimiter.",
      "zh": "字符串分隔符。"
     }
    }
   ],
   "desc": {
    "en": "Shortcut for String.split in Lua.",
    "zh": "Shortcut for String.split in Lua."
   },
   "cat": "uncategorized"
  },
  {
   "name": "stringStartsWith",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Checks whether a string starts with another.",
    "zh": "检查字符串是否以某串开头。"
   },
   "sig": "stringStartsWith(str:String, start:String):Bool",
   "ex": [
    {
     "code": "stringStartsWith('Test', 'Te')",
     "note": {
      "en": "- \"Test\" starts with \"Te\", returns true.",
      "zh": "- \"Test\" 以 \"Te\" 开头，返回 true。"
     }
    },
    {
     "code": "stringStartsWith('Test', 'A')",
     "note": {
      "en": "- \"Test\" doesn't start with \"A\", returns false.",
      "zh": "- \"Test\" 不以 \"A\" 开头，返回 false。"
     }
    }
   ],
   "p": [
    {
     "n": "str",
     "d": {
      "en": "- String being checked.",
      "zh": "被检查的字符串。"
     }
    },
    {
     "n": "start",
     "d": {
      "en": "- String to check if the previous value starts with it.",
      "zh": "用来检查前一个值是否以其开头的字符串。"
     }
    }
   ],
   "desc": {
    "en": "Shortcut for StringTools.startsWith in Lua.",
    "zh": "Shortcut for StringTools.startsWith in Lua."
   },
   "cat": "uncategorized"
  },
  {
   "name": "stringTrim",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Trims whitespace from a string.",
    "zh": "去除字符串两端空白。"
   },
   "sig": "stringTrim(str:String):String",
   "ex": [
    {
     "code": "stringSplit('&nbsp;&nbsp;&nbsp;Hello World!&nbsp;&nbsp;&nbsp;')",
     "note": {
      "en": "- Returns \"Hello World!\", notice how the space between words did not get removed.",
      "zh": "返回 \"Hello World!\"，注意单词间的空格没有被移除。"
     }
    }
   ],
   "p": [
    {
     "n": "str",
     "d": {
      "en": "- String being checked.",
      "zh": "被检查的字符串。"
     }
    }
   ],
   "desc": {
    "en": "Clears the spaces at the start and end of a string. Shortcut for StringTools.trim in Lua.",
    "zh": "Clears the spaces at the start and end of a string. Shortcut for StringTools.trim in Lua."
   },
   "cat": "uncategorized"
  },
  {
   "name": "switchToModState",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: switches to a mod-defined state.",
    "zh": "SeiunEngine 专属：切换到模组定义的状态。"
   },
   "sig": "switchToModState(stateName:String, ?data:Dynamic = null):Bool",
   "cat": "substate"
  },
  {
   "name": "switchToState",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: switches to a state by name.",
    "zh": "SeiunEngine 专属：按名称切换状态。"
   },
   "sig": "switchToState(stateName:String):Bool",
   "cat": "substate"
  },
  {
   "name": "triggerEvent",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Triggers a chart event manually.",
    "zh": "手动触发一个谱面事件。"
   },
   "sig": "triggerEvent(name:String, ?value1:String = '', ?value2:String = ''):Bool",
   "ex": [
    {
     "code": "triggerEvent('Hey!', 'BF', 0.6)",
     "note": {
      "en": "- Calls \"Hey!\" event.",
      "zh": "调用 \"Hey!\" 事件。"
     }
    }
   ],
   "p": [
    {
     "n": "name",
     "d": {
      "en": "- Event Name.",
      "zh": "事件名称。"
     }
    }
   ],
   "desc": {
    "en": "Calls an event and uses two arguments for it, exactly like the Chart Editor does. Should always return \"true\".",
    "zh": "Calls an event and uses two arguments for it, exactly like the Chart Editor does. Should always return \"true\"."
   },
   "cat": "playstate"
  },
  {
   "name": "unlockAchievement",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Unlocks an achievement.",
    "zh": "解锁成就。"
   },
   "sig": "unlockAchievement(name:String):String",
   "ex": [
    {
     "code": "unlockAchievement('my_achievement_name')",
     "note": {
      "en": "- Unlocks \"my_achievement_name\".",
      "zh": "解锁 \"my_achievement_name\"。"
     }
    }
   ],
   "p": [
    {
     "n": "name",
     "d": {
      "en": "- Achievement internal name.",
      "zh": "成就内部名称。"
     }
    }
   ],
   "desc": {
    "en": "Unlocks a named achievement and returns its name, returns null if already unlocked. Throws an error if achievement doesn't exist and returns null.",
    "zh": "Unlocks a named achievement and returns its name, returns null if already unlocked. Throws an error if achievement doesn't exist and returns null."
   },
   "cat": "achievements"
  },
  {
   "name": "updateHitbox",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Recalculates an object's hitbox.",
    "zh": "重新计算对象碰撞盒。"
   },
   "sig": "updateHitbox(tag:String):Void",
   "p": [
    {
     "n": "tag",
     "d": {
      "en": "- Variable name of the instance or Lua Object nametag.",
      "zh": "实例变量名或 Lua 对象标签名。"
     }
    }
   ],
   "cat": "reflection"
  },
  {
   "name": "updateHitboxFromGroup",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Recalculates a group member's hitbox (deprecated).",
    "zh": "重算 Group 成员的碰撞盒（已弃用）。"
   },
   "cat": "script"
  },
  {
   "name": "updateScoreText",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Refreshes the score text.",
    "zh": "刷新分数文本（1.0.4）。"
   },
   "sig": "Usage: updateScoreText()",
   "desc": {
    "en": "Updates displayed score text.",
    "zh": "Updates displayed score text."
   },
   "cat": "score"
  },
  {
   "name": "require",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "require(moduleName:String):Dynamic",
   "d": {
    "en": "Standard Lua require() with SeiunEngine module search roots. Modules run once and are cached (package.loaded semantics). Search order: current script folder, active mod lua/scripts, global mods, mods/lua+scripts, built-in assets/lua+scripts. Module names convert '.' to '/', trying ?.lua and ?/init.lua. Names containing '..' are blocked.",
    "zh": "标准 Lua require()，带 SeiunEngine 模块搜索链。模块只执行一次并缓存（package.loaded 语义）。搜索顺序：当前脚本目录 → 当前模组 lua/scripts → 全局模组 → mods/lua+scripts → 内置 assets/lua+scripts。模块名把 . 转 /，尝试 ?.lua 与 ?/init.lua；含 .. 的模块名会被拦截。"
   },
   "ex": [
    {
     "code": "-- mods/<你的模组>/lua/mathlib.lua\nlocal M = {}\nM.double = function(x) return x * 2 end\nreturn M",
     "note": {
      "en": "Module file. Use require() to load it once.",
      "zh": "模块文件。用 require() 加载，只执行一次。"
     }
    },
    {
     "code": "local mathlib = require(\"mathlib\")  -- 也支持 require(\"sub.folder.mod\")\ntrace(mathlib.double(21))            -- 42",
     "note": {
      "en": "Loads mods/<your-mod>/lua/mathlib.lua and caches it.",
      "zh": "加载 mods/<你的模组>/lua/mathlib.lua 并缓存。"
     }
    }
   ]
  },
  {
   "name": "import",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "import(path:String):Dynamic",
   "d": {
    "en": "SeiunEngine include-style loader: runs the target file immediately on every call (no cache), returning its return values. Paths ending in .lua, absolute paths or paths with / or \\ are resolved as files (../ relative to the script folder is allowed); bare module names resolve like require. Error: 'import: file not found: <path>'.",
    "zh": "SeiunEngine 的 include 式加载：每次调用立即重新执行目标文件（不缓存），返回文件返回值。以 .lua 结尾、绝对路径或含 / \\ 的按文件路径解析（允许相对脚本目录的 ../）；纯模块名按 require 规则解析。找不到时报错：import: file not found: <路径>。"
   },
   "ex": [
    {
     "code": "-- lib/utils.lua\nutils_loaded = (utils_loaded or 0) + 1\nreturn { loadedCount = utils_loaded }",
     "note": {
      "en": "Included file: runs again every time it is imported.",
      "zh": "被导入的文件：每次 import 都会重新执行。"
     }
    },
    {
     "code": "local u = import(\"lib/utils.lua\")   -- 或 import(\"lib.utils\")\ntrace(u.loadedCount)                -- 每次 import 都会 +1（不缓存）",
     "note": {
      "en": "import() re-runs the file on every call, unlike require().",
      "zh": "与 require() 不同，import() 每次调用都会重新执行文件。"
     }
    }
   ]
  },
  {
   "name": "overrideFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "overrideFunction(name:String, fn:Dynamic, ?syncToLua:Bool = false):Bool",
   "d": {
    "en": "HScript: overrides an existing hscript function (engine presets like keyJustPressed/getProperty included). The original is backed up and restored by restoreFunction(). syncToLua=true also pushes the override to the Lua side.",
    "zh": "HScript 全局：覆盖已存在的 hscript 函数（含 keyJustPressed/getProperty 等引擎预设），原函数自动备份，可用 restoreFunction() 恢复。syncToLua=true 时同步覆盖到 Lua 侧。"
   }
  },
  {
   "name": "renameFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "renameFunction(name:String, newName:String, ?removeOld:Bool = false):Bool",
   "d": {
    "en": "HScript: copies the function at name to newName. removeOld=true removes the old name (avoid for callbacks the engine calls itself).",
    "zh": "HScript 全局：把 name 指向的函数复制到 newName。removeOld=true 时移除旧名字（引擎自己会调用的回调不建议移除）。"
   }
  },
  {
   "name": "restoreFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "restoreFunction(name:String):Bool",
   "d": {
    "en": "HScript: restores an overridden function to its pre-override state.",
    "zh": "HScript 全局：把被覆盖的函数恢复到覆盖前的状态。"
   }
  },
  {
   "name": "getFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "getFunction(name:String):Dynamic",
   "d": {
    "en": "HScript: returns a callable handle for a function (or any value) by name.",
    "zh": "HScript 全局：按名字返回可调用的函数句柄（或任意值）。"
   }
  },
  {
   "name": "functionNames",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "functionNames():Array<String>",
   "d": {
    "en": "HScript: lists all variable/function names in the current hscript environment.",
    "zh": "HScript 全局：列出当前 hscript 环境里的全部变量/函数名。"
   }
  },
  {
   "name": "callLuaFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "callLuaFunction(name:String, ?args:Array<Dynamic> = null):Dynamic",
   "d": {
    "en": "HScript: calls a Lua global function on the first active Lua instance that has it. Tables come back as Haxe objects/arrays, functions as callable handles.",
    "zh": "HScript 全局：在第一个存在该函数的活跃 Lua 实例上调用 Lua 全局函数。表会转成 Haxe 对象/数组，函数转成可调用句柄。"
   }
  },
  {
   "name": "setLuaVariable",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "setLuaVariable(name:String, value:Dynamic):Bool",
   "d": {
    "en": "HScript: sets a global variable on every active Lua instance. Returns true if at least one instance was written.",
    "zh": "HScript 全局：在所有活跃 Lua 实例上设置全局变量。至少写入一个实例时返回 true。"
   }
  },
  {
   "name": "getLuaVariable",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "getLuaVariable(name:String):Dynamic",
   "d": {
    "en": "HScript: reads a global variable from the first active Lua instance.",
    "zh": "HScript 全局：从第一个活跃 Lua 实例读取全局变量。"
   }
  },
  {
   "name": "renameLuaFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "renameLuaFunction(oldName:String, newName:String, ?removeOld:Bool = false):Bool",
   "d": {
    "en": "HScript: copies a Lua global function from oldName to newName on all active instances. removeOld=true removes the old name.",
    "zh": "HScript 全局：在所有活跃 Lua 实例上把 oldName 函数复制到 newName。removeOld=true 时移除旧名字。"
   }
  },
  {
   "name": "addLuaFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "addLuaFunction(name:String, fn:Dynamic, ?overrideExisting:Bool = false):Bool",
   "d": {
    "en": "HScript: registers a new global Lua function callable from every active Lua instance. If the name exists, overrideExisting=true is required (or use overrideLuaFunction).",
    "zh": "HScript 全局：新增一个所有活跃 Lua 实例均可调用的全局 Lua 函数。名字已存在时需要 overrideExisting=true（或用 overrideLuaFunction）。"
   }
  },
  {
   "name": "overrideLuaFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "overrideLuaFunction(name:String, wrapper:Dynamic):Bool",
   "d": {
    "en": "HScript: overrides a Lua function. The wrapper's first argument is a callable proxy of the original; for engine callbacks the proxy calls the Haxe closure directly (no infinite recursion), for Lua-defined functions it calls the Lua original.",
    "zh": "HScript 全局：覆盖 Lua 函数。wrapper 的第一个参数是原函数代理：引擎回调直接调用 Haxe 闭包（不死循环），Lua 定义的函数调用原 Lua 函数。"
   }
  },
  {
   "name": "restoreLuaFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "restoreLuaFunction(name:String):Bool",
   "d": {
    "en": "HScript: restores an overridden Lua function. Engine callbacks are restored as Haxe closures; Lua-defined functions are written back per state.",
    "zh": "HScript 全局：恢复被覆盖的 Lua 函数。引擎回调还原为 Haxe 闭包，Lua 定义的函数逐 state 写回。"
   }
  },
  {
   "name": "removeLuaFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "removeLuaFunction(name:String):Bool",
   "d": {
    "en": "HScript: removes a custom Lua function. If it was an override it restores the original, otherwise it sets it to nil.",
    "zh": "HScript 全局：移除自定义 Lua 函数。若是覆盖函数则恢复原函数，否则置 nil。"
   }
  },
  {
   "name": "luaFunctionExists",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "luaFunctionExists(name:String):Bool",
   "d": {
    "en": "HScript: checks whether a callable Lua global function exists (engine callbacks and Lua-defined functions included).",
    "zh": "HScript 全局：检查某个名字当前是否存在可调用的 Lua 全局函数（含引擎回调与 Lua 脚本定义的函数）。"
   }
  },
  {
   "name": "runLuaCode",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "runLuaCode(code:String):Dynamic",
   "d": {
    "en": "HScript: runs a Lua chunk in a fresh Lua state and returns its last string value.",
    "zh": "HScript 全局：在全新的 Lua state 中运行一段 Lua 代码，返回最后结果的字符串。"
   }
  },
  {
   "name": "getState",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "getState():Dynamic",
   "d": {
    "en": "HScript: returns the current MusicBeatState/FlxG.state.",
    "zh": "HScript 全局：返回当前 MusicBeatState/FlxG.state。"
   }
  },
  {
   "name": "importScript",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "importScript(path:String):Dynamic",
   "d": {
    "en": "HScript: loads and executes another hscript file (hx/hscript/hsc/hxs) once; repeats are ignored. Relative paths resolve against the current script folder.",
    "zh": "HScript 全局：加载并执行另一个 hscript 文件（hx/hscript/hsc/hxs），每个路径只执行一次。相对路径基于当前脚本目录解析。"
   }
  },
  {
   "name": "createCallback",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "createCallback(name:String, func:Dynamic, ?funk:FunkinLua = null):Void",
   "d": {
    "en": "HScript: registers a local callback on the owning Lua script (or the script passed as funk).",
    "zh": "HScript 全局：在所属 Lua 脚本（或 funk 指定的脚本）上注册本地回调。"
   }
  },
  {
   "name": "createGlobalCallback",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "cat": "seiun",
   "sig": "createGlobalCallback(name:String, func:Dynamic):Void",
   "d": {
    "en": "HScript: registers a callback on every active Lua script.",
    "zh": "HScript 全局：在所有活跃 Lua 脚本上注册回调。"
   }
  },
  {
   "name": "LuaApi.initialize",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.initialize():Void",
   "d": {
    "en": "Initializes LuaApi (no side effects; kept for compatibility).",
    "zh": "初始化 LuaApi（无副作用，保留兼容性）。"
   },
   "ex": [
    {
     "code": "LuaApi.initialize();",
     "note": {
      "en": "Safe to call at any time.",
      "zh": "任何时间调用都安全。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.addLuaFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.addLuaFunction(functionName:String, func:Dynamic, overrideExisting:Bool = false):Bool",
   "d": {
    "en": "Adds a new global Lua function callable from every active Lua instance. If the name already exists, overrideExisting=true is required.",
    "zh": "新增一个所有活跃 Lua 实例均可调用的全局 Lua 函数。名字已存在时需要 overrideExisting=true。"
   },
   "ex": [
    {
     "code": "LuaApi.addLuaFunction(\"myFunc\", function(x, y) return x + y; });",
     "note": {
      "en": "Registers myFunc for all Lua scripts.",
      "zh": "为所有 Lua 脚本注册 myFunc。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.overrideLuaFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.overrideLuaFunction(functionName:String, wrapperFunc:Dynamic):Bool",
   "d": {
    "en": "Overrides a Lua function. The wrapper's first argument is a callable proxy of the original: for engine callbacks it calls the Haxe closure directly (no recursion), for Lua-defined functions it calls the Lua original.",
    "zh": "覆盖 Lua 函数。wrapper 的第一个参数是原函数代理：引擎回调直接调用 Haxe 闭包（不死循环），Lua 定义的函数调用原 Lua 函数。"
   },
   "ex": [
    {
     "code": "LuaApi.overrideLuaFunction(\"getProperty\", function(original, variable, allowMaps) {\n\ttrace('Intercepted: ' + variable);\n\treturn original(variable, allowMaps);\n});",
     "note": {
      "en": "original(...) is callable inside the wrapper.",
      "zh": "wrapper 里可直接调用 original(...)。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.callLuaFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.callLuaFunction(functionName:String, args:Array<Dynamic> = null):Dynamic",
   "d": {
    "en": "Calls a Lua global function on the first active Lua instance that has it. Tables return as Haxe objects/arrays, functions as callable handles.",
    "zh": "在第一个存在该函数的活跃 Lua 实例上调用 Lua 全局函数。表转成 Haxe 对象/数组，函数转成可调用句柄。"
   },
   "ex": [
    {
     "code": "var result = LuaApi.callLuaFunction(\"myLuaFunc\", [1, 2]);",
     "note": {
      "en": "Calls myLuaFunc(1, 2) from hscript.",
      "zh": "从 hscript 调用 myLuaFunc(1, 2)。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.setLuaVariable",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.setLuaVariable(variableName:String, value:Dynamic):Bool",
   "d": {
    "en": "Sets a global variable on every active Lua instance. Returns true if at least one instance was written.",
    "zh": "在所有活跃 Lua 实例上设置全局变量。至少写入一个实例时返回 true。"
   },
   "ex": [
    {
     "code": "LuaApi.setLuaVariable(\"myVar\", 42);",
     "note": {
      "en": "Lua scripts can read myVar directly.",
      "zh": "Lua 脚本可直接读取 myVar。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.getLuaVariable",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.getLuaVariable(variableName:String):Dynamic",
   "d": {
    "en": "Reads a global variable from the first active Lua instance.",
    "zh": "从第一个活跃 Lua 实例读取全局变量。"
   },
   "ex": [
    {
     "code": "var v = LuaApi.getLuaVariable(\"myVar\");",
     "note": {
      "en": "Returns the Lua global's value.",
      "zh": "返回 Lua 全局变量的值。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.renameLuaFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.renameLuaFunction(oldName:String, newName:String, ?removeOld:Bool = false):Bool",
   "d": {
    "en": "Copies a Lua global function from oldName to newName on all active instances. removeOld=true removes the old name (avoid for callbacks the engine calls itself).",
    "zh": "在所有活跃 Lua 实例上把 oldName 函数复制到 newName。removeOld=true 时移除旧名字（引擎自己会调用的回调不建议移除）。"
   },
   "ex": [
    {
     "code": "LuaApi.renameLuaFunction(\"oldName\", \"newName\");",
     "note": {
      "en": "Copies oldName to newName.",
      "zh": "把 oldName 复制到 newName。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.restoreLuaFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.restoreLuaFunction(functionName:String):Bool",
   "d": {
    "en": "Restores an overridden function to its pre-override state. Engine callbacks restore as Haxe closures; Lua-defined functions are written back per state.",
    "zh": "恢复被覆盖的函数。引擎回调还原为 Haxe 闭包，Lua 定义的函数逐 state 写回。"
   },
   "ex": [
    {
     "code": "LuaApi.restoreLuaFunction(\"getProperty\");",
     "note": {
      "en": "Puts the original getProperty back.",
      "zh": "把原始 getProperty 放回去。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.removeLuaFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.removeLuaFunction(functionName:String):Bool",
   "d": {
    "en": "Removes a custom Lua function. If it was an override it restores the original, otherwise it sets it to nil.",
    "zh": "移除自定义 Lua 函数。若是覆盖函数则恢复原函数，否则置 nil。"
   },
   "ex": [
    {
     "code": "LuaApi.removeLuaFunction(\"myFunc\");",
     "note": {
      "en": "Removes a function added via addLuaFunction.",
      "zh": "移除用 addLuaFunction 添加的函数。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.luaFunctionExists",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.luaFunctionExists(functionName:String):Bool",
   "d": {
    "en": "Checks whether a callable Lua global function exists under this name (engine callbacks and Lua-defined functions included).",
    "zh": "检查某个名字当前是否存在可调用的 Lua 全局函数（含引擎回调与 Lua 脚本定义的函数）。"
   },
   "ex": [
    {
     "code": "if (LuaApi.luaFunctionExists(\"getProperty\")) trace(\"exists\");",
     "note": {
      "en": "Checks before calling.",
      "zh": "调用前先检查。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.getLuaFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.getLuaFunction(functionName:String):Dynamic",
   "d": {
    "en": "Gets a callable handle for a Lua function. Engine callbacks return the Haxe closure; Lua-defined functions return a callable proxy (invokable from hscript).",
    "zh": "获取 Lua 函数的可调用句柄。引擎回调返回 Haxe 闭包；Lua 定义的函数返回可调用代理（hscript 里可直接调用）。"
   },
   "ex": [
    {
     "code": "var fn = LuaApi.getLuaFunction(\"myLuaFunc\");\nif (fn != null) fn(1, 2);",
     "note": {
      "en": "Invokes the Lua function from hscript.",
      "zh": "从 hscript 调用 Lua 函数。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.getCustomFunctions",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.getCustomFunctions():Array<String>",
   "d": {
    "en": "Lists all custom function names added via LuaApi.",
    "zh": "列出所有由 LuaApi 添加的自定义函数名。"
   },
   "ex": [
    {
     "code": "var names = LuaApi.getCustomFunctions();",
     "note": {
      "en": "Array of names.",
      "zh": "返回函数名数组。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.getOverriddenFunctions",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.getOverriddenFunctions():Array<String>",
   "d": {
    "en": "Lists all function names overridden via overrideLuaFunction.",
    "zh": "列出所有被 overrideLuaFunction 覆盖的函数名。"
   },
   "ex": [
    {
     "code": "var names = LuaApi.getOverriddenFunctions();",
     "note": {
      "en": "Array of overridden names.",
      "zh": "返回被覆盖的函数名数组。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.getOriginalFunction",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.getOriginalFunction(functionName:String):Dynamic",
   "d": {
    "en": "Gets the pre-override original function (callable proxy) of an overridden function.",
    "zh": "获取某个函数覆盖前的原函数（可调用代理）。"
   },
   "ex": [
    {
     "code": "var orig = LuaApi.getOriginalFunction(\"getProperty\");",
     "note": {
      "en": "null when there is no backup.",
      "zh": "没有备份时返回 null。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.batchOverrideLuaFunctions",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.batchOverrideLuaFunctions(overrides:Map<String, Dynamic>):Int",
   "d": {
    "en": "Batch-overrides multiple functions. Returns the number of successful overrides.",
    "zh": "批量覆盖多个函数。返回成功数量。"
   },
   "ex": [
    {
     "code": "LuaApi.batchOverrideLuaFunctions([\"getProperty\" => myWrapper]);",
     "note": {
      "en": "Haxe Map of name -> wrapper.",
      "zh": "Haxe Map：函数名 → 包装函数。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.batchAddLuaFunctions",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.batchAddLuaFunctions(functions:Map<String, Dynamic>, overrideExisting:Bool = false):Int",
   "d": {
    "en": "Batch-adds multiple functions. Returns the number of successful adds.",
    "zh": "批量新增多个函数。返回成功数量。"
   },
   "ex": [
    {
     "code": "LuaApi.batchAddLuaFunctions([\"myFunc\" => myFunc]);",
     "note": {
      "en": "Haxe Map of name -> function.",
      "zh": "Haxe Map：函数名 → 函数。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.restoreAllLuaFunctions",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.restoreAllLuaFunctions():Int",
   "d": {
    "en": "Restores all overridden functions. Returns the number of restored functions.",
    "zh": "恢复所有被覆盖的函数。返回恢复数量。"
   },
   "ex": [
    {
     "code": "var n = LuaApi.restoreAllLuaFunctions();",
     "note": {
      "en": "Restores everything at once.",
      "zh": "一次性全部恢复。"
     }
    }
   ]
  },
  {
   "name": "LuaApi.clearAll",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "cat": "luaapi",
   "sig": "LuaApi.clearAll():Void",
   "d": {
    "en": "Restores all overridden functions and clears every custom/overridden entry.",
    "zh": "恢复所有被覆盖的函数，并清空全部自定义/覆盖条目。"
   },
   "ex": [
    {
     "code": "LuaApi.clearAll();",
     "note": {
      "en": "Full cleanup.",
      "zh": "完全清理。"
     }
    }
   ]
  }
 ],
 "variables": [
  {
   "name": "Function_Continue",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Return value that lets the callback continue.",
    "zh": "返回值，让回调继续执行。"
   }
  },
  {
   "name": "Function_Stop",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Return value that cancels the callback.",
    "zh": "返回值，用于取消回调。"
   }
  },
  {
   "name": "Function_StopAll",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Stops the callback for all remaining scripts.",
    "zh": "对所有剩余脚本停止回调。"
   }
  },
  {
   "name": "Function_StopHScript",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Stops the callback for remaining HScripts only.",
    "zh": "仅对剩余的 HScript 停止回调。"
   }
  },
  {
   "name": "Function_StopLua",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Stops the callback for remaining Lua scripts only.",
    "zh": "仅对剩余的 Lua 脚本停止回调。"
   }
  },
  {
   "name": "altAnim",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether the current section uses alt animations.",
    "zh": "当前小节是否启用 Alt 动画。"
   }
  },
  {
   "name": "botPlay",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether CPU autoplay is active.",
    "zh": "是否 CPU 自动游玩。"
   }
  },
  {
   "name": "boyfriendName",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Player character JSON name.",
    "zh": "玩家角色 JSON 名。"
   }
  },
  {
   "name": "bpm",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Starting BPM.",
    "zh": "起始 BPM。"
   }
  },
  {
   "name": "buildTarget",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Build platform: windows, linux, mac, android, browser...",
    "zh": "构建平台：windows、linux、mac、android、browser 等。"
   }
  },
  {
   "name": "cameraX",
   "v": {
    "063": true,
    "073": true,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Camera focus X position.",
    "zh": "相机焦点 X。"
   }
  },
  {
   "name": "cameraY",
   "v": {
    "063": true,
    "073": true,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Camera focus Y position.",
    "zh": "相机焦点 Y。"
   }
  },
  {
   "name": "cameraZoomOnBeat",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether the camera zooms on beat, default true.",
    "zh": "是否随节拍缩放相机，默认 true。"
   }
  },
  {
   "name": "chartPath",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Chart file path including extension.",
    "zh": "谱面文件路径（含扩展名）（1.0.4）。"
   }
  },
  {
   "name": "combo",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Current combo, starts at 0.",
    "zh": "当前连击数，初始为 0。"
   }
  },
  {
   "name": "compatEngine",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: active compatibility mode (Auto/0.6.3/0.7.3/1.0.4).",
    "zh": "SeiunEngine 专属：当前兼容模式（Auto/0.6.3/0.7.3/1.0.4）。"
   }
  },
  {
   "name": "compatibility_mode",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: legacy boolean compat flag (true = 0.7.3+ behavior).",
    "zh": "SeiunEngine 专属：旧版兼容布尔开关（true = 0.7.3+ 行为）。"
   }
  },
  {
   "name": "controls",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "HScript: Controls.instance.",
    "zh": "HScript 全局：Controls.instance（1.0.4）。"
   }
  },
  {
   "name": "crochet",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Beat duration in milliseconds.",
    "zh": "每拍毫秒数。"
   }
  },
  {
   "name": "curBeat",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Current beat.",
    "zh": "当前拍数。"
   }
  },
  {
   "name": "curBpm",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "BPM of the current section.",
    "zh": "当前小节的 BPM。"
   }
  },
  {
   "name": "curDecBeat",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Decimal beat (shows progress to next beat).",
    "zh": "带小数的拍数（显示距下一拍进度）。"
   }
  },
  {
   "name": "curDecStep",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Decimal step (shows progress to next step).",
    "zh": "带小数的步数（显示距下一步进度）。"
   }
  },
  {
   "name": "curSection",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Current section ID.",
    "zh": "当前小节 ID。"
   }
  },
  {
   "name": "curStage",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Current stage name.",
    "zh": "当前舞台名。"
   }
  },
  {
   "name": "curStep",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Current step.",
    "zh": "当前步数。"
   }
  },
  {
   "name": "currentModDirectory",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Current mod directory, empty on base game weeks.",
    "zh": "当前模组目录，原版周目为空。"
   }
  },
  {
   "name": "customSubstate",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": false
   },
   "d": {
    "en": "Current CustomSubstate instance (or null).",
    "zh": "当前 CustomSubstate 实例（没有则为 null）（0.7.3+）。"
   }
  },
  {
   "name": "customSubstateName",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": false
   },
   "d": {
    "en": "Current CustomSubstate name.",
    "zh": "当前 CustomSubstate 名称（0.7.3+）。"
   }
  },
  {
   "name": "dadName",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Opponent character JSON name.",
    "zh": "对手角色 JSON 名。"
   }
  },
  {
   "name": "deaths",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "How many times the player died.",
    "zh": "死亡次数（1.0.4）。"
   }
  },
  {
   "name": "defaultBoyfriendX",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Player group X from stage data.",
    "zh": "玩家组 X（来自舞台数据）。"
   }
  },
  {
   "name": "defaultBoyfriendY",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Player group Y from stage data.",
    "zh": "玩家组 Y（来自舞台数据）。"
   }
  },
  {
   "name": "defaultGirlfriendX",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "GF group X from stage data.",
    "zh": "女友组 X（来自舞台数据）。"
   }
  },
  {
   "name": "defaultGirlfriendY",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "GF group Y from stage data.",
    "zh": "女友组 Y（来自舞台数据）。"
   }
  },
  {
   "name": "defaultOpponentX",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Opponent group X from stage data.",
    "zh": "对手组 X（来自舞台数据）。"
   }
  },
  {
   "name": "defaultOpponentY",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Opponent group Y from stage data.",
    "zh": "对手组 Y（来自舞台数据）。"
   }
  },
  {
   "name": "difficulty",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Difficulty ID.",
    "zh": "难度 ID。"
   }
  },
  {
   "name": "difficultyName",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Original difficulty name.",
    "zh": "原始难度名。"
   }
  },
  {
   "name": "difficultyNameTranslation",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Translated difficulty name.",
    "zh": "翻译后的难度名（1.0.4）。"
   }
  },
  {
   "name": "difficultyPath",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Formatted difficulty name, empty on Normal.",
    "zh": "格式化后的难度名，Normal 时为空。"
   }
  },
  {
   "name": "downscroll",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether downscroll is enabled.",
    "zh": "是否下滚。"
   }
  },
  {
   "name": "flashingLights",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether flashing lights are enabled.",
    "zh": "是否启用闪光特效。"
   }
  },
  {
   "name": "framerate",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Target framerate.",
    "zh": "目标帧率。"
   }
  },
  {
   "name": "game",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": false
   },
   "d": {
    "en": "HScript: current PlayState instance.",
    "zh": "HScript：当前 PlayState 实例。"
   }
  },
  {
   "name": "gfName",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Girlfriend character JSON name.",
    "zh": "女友角色 JSON 名。"
   }
  },
  {
   "name": "gfSection",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether the current section targets GF.",
    "zh": "当前小节是否由 GF 演奏。"
   }
  },
  {
   "name": "ghostTapping",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether ghost tapping is enabled.",
    "zh": "是否幽灵按键（空键不扣血）。"
   }
  },
  {
   "name": "guitarHeroSustains",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether Guitar Hero sustains are used.",
    "zh": "是否使用 Guitar Hero 长条。"
   }
  },
  {
   "name": "hasVocals",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether the song has vocals.",
    "zh": "歌曲是否有 vocals。"
   }
  },
  {
   "name": "healthBarAlpha",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Health bar alpha, default 1.0.",
    "zh": "血条透明度，默认 1.0。"
   }
  },
  {
   "name": "healthGainMult",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Health gain multiplier, default 1.",
    "zh": "回血倍率，默认 1。"
   }
  },
  {
   "name": "healthLossMult",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Health loss multiplier, default 1.",
    "zh": "掉血倍率，默认 1。"
   }
  },
  {
   "name": "hideHud",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether the HUD is hidden.",
    "zh": "是否隐藏 HUD。"
   }
  },
  {
   "name": "hits",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Current hit count.",
    "zh": "当前命中数。"
   }
  },
  {
   "name": "hscriptVersion",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: HScript version string.",
    "zh": "SeiunEngine 专属：HScript 版本号。"
   }
  },
  {
   "name": "inChartEditor",
   "v": {
    "063": true,
    "073": true,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Whether the chart editor is open.",
    "zh": "是否处于谱面编辑器。"
   }
  },
  {
   "name": "inGameOver",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether the player is in the Game Over screen.",
    "zh": "是否处于 Game Over 界面。"
   }
  },
  {
   "name": "instakillOnMiss",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether a miss kills instantly, default false.",
    "zh": "漏键是否即死，默认 false。"
   }
  },
  {
   "name": "isStoryMode",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether story mode is active.",
    "zh": "是否故事模式。"
   }
  },
  {
   "name": "language",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: current language.",
    "zh": "SeiunEngine 专属：当前语言。"
   }
  },
  {
   "name": "loadedSongName",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Song name from Freeplay/Story Menu.",
    "zh": "自由模式/故事模式里选定的歌曲名（1.0.4）。"
   }
  },
  {
   "name": "loadedSongPath",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Formatted loadedSongName.",
    "zh": "格式化后的 loadedSongName（1.0.4）。"
   }
  },
  {
   "name": "lowQuality",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether low quality mode is enabled.",
    "zh": "是否低画质模式。"
   }
  },
  {
   "name": "luaDebugMode",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Shows Lua errors when true.",
    "zh": "为 true 时显示 Lua 报错。"
   }
  },
  {
   "name": "luaDeprecatedWarnings",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Shows deprecation warnings (requires luaDebugMode).",
    "zh": "显示弃用警告（需要 luaDebugMode）。"
   }
  },
  {
   "name": "luaVersion",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: Lua API version string.",
    "zh": "SeiunEngine 专属：Lua API 版本号。"
   }
  },
  {
   "name": "luattf",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: Lua text-to-texture flag.",
    "zh": "SeiunEngine 专属：Lua 文本转纹理开关。"
   }
  },
  {
   "name": "middlescroll",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether middlescroll is enabled.",
    "zh": "是否中间滚动。"
   }
  },
  {
   "name": "misses",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Current miss count.",
    "zh": "当前漏键数。"
   }
  },
  {
   "name": "modFolder",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Mod folder the Lua script runs in.",
    "zh": "当前脚本所属的模组文件夹。"
   }
  },
  {
   "name": "mustHitSection",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether the current section targets the player.",
    "zh": "当前小节是否由玩家演奏。"
   }
  },
  {
   "name": "noResetButton",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether the reset button is disabled.",
    "zh": "是否禁用重置按钮。"
   }
  },
  {
   "name": "noteOffset",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Note offset (ms).",
    "zh": "音符偏移（毫秒）。"
   }
  },
  {
   "name": "noteSkin",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Current note skin name.",
    "zh": "当前音符皮肤名。"
   }
  },
  {
   "name": "noteSkinPostfix",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Note skin file postfix (e.g. -future).",
    "zh": "音符皮肤文件后缀（如 -future）。"
   }
  },
  {
   "name": "parentLua",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": false
   },
   "d": {
    "en": "HScript: parent FunkinLua instance.",
    "zh": "HScript：父级 FunkinLua 实例（0.7.3+）。"
   }
  },
  {
   "name": "playbackRate",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Song playback rate, default 1.",
    "zh": "歌曲播放速率，默认 1。"
   }
  },
  {
   "name": "practice",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether practice mode is active.",
    "zh": "是否练习模式。"
   }
  },
  {
   "name": "rating",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Rating percentage, 0 to 1.",
    "zh": "评级百分比，范围 0~1。"
   }
  },
  {
   "name": "ratingFC",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Full combo state: Clear, SDCB, FC, GFC, SFC.",
    "zh": "FC 状态：Clear、SDCB、FC、GFC、SFC。"
   }
  },
  {
   "name": "ratingName",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Rating name: ?, Sick!, Good, etc.",
    "zh": "评级名：?、Sick!、Good 等。"
   }
  },
  {
   "name": "score",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Current score.",
    "zh": "当前分数。"
   }
  },
  {
   "name": "scoreZoom",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether the score zooms on hit, default true.",
    "zh": "命中时分数是否缩放，默认 true。"
   }
  },
  {
   "name": "screenHeight",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "FlxG.height.",
    "zh": "FlxG.height（屏幕高度，像素）。"
   }
  },
  {
   "name": "screenWidth",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "FlxG.width.",
    "zh": "FlxG.width（屏幕宽度，像素）。"
   }
  },
  {
   "name": "scriptName",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Path of the currently running Lua script.",
    "zh": "当前 Lua 脚本的路径。"
   }
  },
  {
   "name": "scrollSpeed",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Starting scroll speed.",
    "zh": "起始滚动速度。"
   }
  },
  {
   "name": "seenCutscene",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether a cutscene was already seen.",
    "zh": "过场是否已看过。"
   }
  },
  {
   "name": "shadersEnabled",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether shaders are enabled, default true.",
    "zh": "是否启用着色器，默认 true。"
   }
  },
  {
   "name": "songLength",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Song length in milliseconds.",
    "zh": "歌曲时长（毫秒）。"
   }
  },
  {
   "name": "songName",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Current song name.",
    "zh": "当前歌曲名。"
   }
  },
  {
   "name": "songPath",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Formatted song name (lowercase, spaces as hyphens).",
    "zh": "格式化后的歌曲名（小写、空格转连字符）。"
   }
  },
  {
   "name": "splashAlpha",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Splash alpha, default 0.6.",
    "zh": "溅射透明度，默认 0.6。"
   }
  },
  {
   "name": "splashSkin",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Current splash skin name.",
    "zh": "当前溅射皮肤名。"
   }
  },
  {
   "name": "splashSkinPostfix",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Splash skin file postfix.",
    "zh": "溅射皮肤文件后缀。"
   }
  },
  {
   "name": "startedCountdown",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Whether the countdown already started.",
    "zh": "倒计时是否已开始。"
   }
  },
  {
   "name": "stepCrochet",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Step duration in milliseconds.",
    "zh": "每步毫秒数。"
   }
  },
  {
   "name": "this",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": false
   },
   "d": {
    "en": "HScript: the script itself.",
    "zh": "HScript：脚本自身（0.7.3+）。"
   }
  },
  {
   "name": "timeBarType",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Time bar display type.",
    "zh": "时间条显示类型。"
   }
  },
  {
   "name": "totalNotesHit",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Accumulated rating score: Sick=1, Good=0.67, Bad=0.34, Shit=0.",
    "zh": "评级累计分：Sick=1、Good=0.67、Bad=0.34、Shit=0（1.0.4）。"
   }
  },
  {
   "name": "totalPlayed",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Misses + hits, used for rating.",
    "zh": "漏键+命中总数，用于评级计算（1.0.4）。"
   }
  },
  {
   "name": "version",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Engine version string.",
    "zh": "引擎版本号字符串。"
   }
  },
  {
   "name": "week",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Week name from the weeks/ folder.",
    "zh": "weeks/ 文件夹中的周目名。"
   }
  },
  {
   "name": "weekRaw",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Week ID.",
    "zh": "周目 ID。"
   }
  },
  {
   "name": "defaultPlayerStrumX0",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Player left strum X (default 732).",
    "zh": "玩家左侧轨道 X（默认 732）。"
   }
  },
  {
   "name": "defaultPlayerStrumY0",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Player left strum Y (50 upscroll / 570 downscroll).",
    "zh": "玩家左侧轨道 Y（上滚 50 / 下滚 570）。"
   }
  },
  {
   "name": "defaultPlayerStrumX1",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Player down strum X (default 844).",
    "zh": "玩家下方轨道 X（默认 844）。"
   }
  },
  {
   "name": "defaultPlayerStrumY1",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Player down strum Y.",
    "zh": "玩家下方轨道 Y。"
   }
  },
  {
   "name": "defaultPlayerStrumX2",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Player up strum X (default 956).",
    "zh": "玩家上方轨道 X（默认 956）。"
   }
  },
  {
   "name": "defaultPlayerStrumY2",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Player up strum Y.",
    "zh": "玩家上方轨道 Y。"
   }
  },
  {
   "name": "defaultPlayerStrumX3",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Player right strum X (default 1068).",
    "zh": "玩家右侧轨道 X（默认 1068）。"
   }
  },
  {
   "name": "defaultPlayerStrumY3",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Player right strum Y.",
    "zh": "玩家右侧轨道 Y。"
   }
  },
  {
   "name": "defaultOpponentStrumX0",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Opponent left strum X (default 92).",
    "zh": "对手左侧轨道 X（默认 92）。"
   }
  },
  {
   "name": "defaultOpponentStrumY0",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Opponent left strum Y.",
    "zh": "对手左侧轨道 Y。"
   }
  },
  {
   "name": "defaultOpponentStrumX1",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Opponent down strum X (default 204).",
    "zh": "对手下方轨道 X（默认 204）。"
   }
  },
  {
   "name": "defaultOpponentStrumY1",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Opponent down strum Y.",
    "zh": "对手下方轨道 Y。"
   }
  },
  {
   "name": "defaultOpponentStrumX2",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Opponent up strum X (default 316).",
    "zh": "对手上方轨道 X（默认 316）。"
   }
  },
  {
   "name": "defaultOpponentStrumY2",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Opponent up strum Y.",
    "zh": "对手上方轨道 Y。"
   }
  },
  {
   "name": "defaultOpponentStrumX3",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Opponent right strum X (default 428).",
    "zh": "对手右侧轨道 X（默认 428）。"
   }
  },
  {
   "name": "defaultOpponentStrumY3",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Opponent right strum Y.",
    "zh": "对手右侧轨道 Y。"
   }
  }
 ],
 "classes": [
  {
   "name": "FlxG",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "flixel.FlxG",
    "zh": "flixel.FlxG（全局游戏对象/主类）"
   }
  },
  {
   "name": "FlxMath",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "flixel.math.FlxMath",
    "zh": "flixel.math.FlxMath（数学工具类）"
   }
  },
  {
   "name": "FlxSprite",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "flixel.FlxSprite",
    "zh": "flixel.FlxSprite（精灵类）"
   }
  },
  {
   "name": "FlxText",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "flixel.text.FlxText",
    "zh": "flixel.text.FlxText（文本类）"
   }
  },
  {
   "name": "FlxCamera",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "flixel.FlxCamera",
    "zh": "flixel.FlxCamera（镜头类）"
   }
  },
  {
   "name": "PsychCamera",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "backend.PsychCamera",
    "zh": "backend.PsychCamera（Psych 镜头类）"
   }
  },
  {
   "name": "FlxTimer",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "flixel.util.FlxTimer",
    "zh": "flixel.util.FlxTimer（计时器类）"
   }
  },
  {
   "name": "FlxTween",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "flixel.tweens.FlxTween",
    "zh": "flixel.tweens.FlxTween（补间类）"
   }
  },
  {
   "name": "FlxEase",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "flixel.tweens.FlxEase",
    "zh": "flixel.tweens.FlxEase（缓动函数类）"
   }
  },
  {
   "name": "FlxColor",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "flixel.util.FlxColor",
    "zh": "flixel.util.FlxColor（颜色工具类）"
   }
  },
  {
   "name": "Countdown",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Countdown phase enum (THREE/TWO/ONE/GO/START).",
    "zh": "倒计时阶段枚举（THREE/TWO/ONE/GO/START）。"
   }
  },
  {
   "name": "PlayState",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "states.PlayState",
    "zh": "states.PlayState（游戏主状态）"
   }
  },
  {
   "name": "Paths",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Paths",
    "zh": "Paths（资源路径工具）"
   }
  },
  {
   "name": "Conductor",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Conductor",
    "zh": "Conductor（节拍器/音乐节奏）"
   }
  },
  {
   "name": "ClientPrefs",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "ClientPrefs",
    "zh": "ClientPrefs（客户端设置）"
   }
  },
  {
   "name": "Achievements",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Achievements",
    "zh": "Achievements（成就系统）"
   }
  },
  {
   "name": "Character",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Character",
    "zh": "Character（角色类）"
   }
  },
  {
   "name": "Alphabet",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Alphabet",
    "zh": "Alphabet（字母文本类）"
   }
  },
  {
   "name": "Note",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Note",
    "zh": "Note（音符类）"
   }
  },
  {
   "name": "CustomSubstate",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "CustomSubstate",
    "zh": "CustomSubstate（自定义子状态）"
   }
  },
  {
   "name": "FlxRuntimeShader",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "flixel.addons.display.FlxRuntimeShader",
    "zh": "flixel.addons.display.FlxRuntimeShader（运行时着色器）"
   }
  },
  {
   "name": "ErrorHandledRuntimeShader",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": false
   },
   "d": {
    "en": "1.0.4: error-handling runtime shader wrapper.",
    "zh": "1.0.4：带错误处理的运行时着色器包装类。"
   }
  },
  {
   "name": "ShaderFilter",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "openfl.filters.ShaderFilter",
    "zh": "openfl.filters.ShaderFilter（着色器滤镜）"
   }
  },
  {
   "name": "StringTools",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "StringTools",
    "zh": "StringTools（字符串工具）"
   }
  },
  {
   "name": "FlxAnimate",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "flxanimate.FlxAnimate",
    "zh": "flxanimate.FlxAnimate（Animate 动画精灵）"
   }
  },
  {
   "name": "Type",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Type",
    "zh": "Type（Haxe 类型反射工具）"
   }
  },
  {
   "name": "File",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "sys.io.File",
    "zh": "sys.io.File（文件读写）"
   }
  },
  {
   "name": "FileSystem",
   "v": {
    "063": false,
    "073": false,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "sys.FileSystem",
    "zh": "sys.FileSystem（文件系统）"
   }
  },
  {
   "name": "add",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "HScript helper: add an object to the state.",
    "zh": "HScript 辅助：向状态中添加对象。"
   }
  },
  {
   "name": "insert",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "HScript helper: insert an object at a position.",
    "zh": "HScript 辅助：在指定位置插入对象。"
   }
  },
  {
   "name": "remove",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "HScript helper: remove an object from the state.",
    "zh": "HScript 辅助：从状态中移除对象。"
   }
  },
  {
   "name": "LuaApi",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "script.hscript.LuaApi — hscript↔Lua bridge. Methods: initialize(), addLuaFunction(name, fn, ?overrideExisting), overrideLuaFunction(name, wrapper), callLuaFunction(name, ?args), setLuaVariable(name, value), getLuaVariable(name), renameLuaFunction(old, new, ?removeOld), restoreLuaFunction(name), removeLuaFunction(name), luaFunctionExists(name), getLuaFunction(name), getCustomFunctions(), getOverriddenFunctions(), getOriginalFunction(name), batchOverrideLuaFunctions(map), batchAddLuaFunctions(map, ?overrideExisting), restoreAllLuaFunctions(), clearAll().",
    "zh": "script.hscript.LuaApi — hscript↔Lua 桥接类。方法：initialize()、addLuaFunction(name, fn, ?overrideExisting)、overrideLuaFunction(name, wrapper)、callLuaFunction(name, ?args)、setLuaVariable(name, value)、getLuaVariable(name)、renameLuaFunction(old, new, ?removeOld)、restoreLuaFunction(name)、removeLuaFunction(name)、luaFunctionExists(name)、getLuaFunction(name)、getCustomFunctions()、getOverriddenFunctions()、getOriginalFunction(name)、batchOverrideLuaFunctions(map)、batchAddLuaFunctions(map, ?overrideExisting)、restoreAllLuaFunctions()、clearAll()。"
   }
  },
  {
   "name": "LuaUtils",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "psychlua.LuaUtils (Lua helpers).",
    "zh": "psychlua.LuaUtils（Lua 工具类）。"
   }
  },
  {
   "name": "FunkinLua",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "script.lua.FunkinLua — the Lua script instance class.",
    "zh": "script.lua.FunkinLua — Lua 脚本实例类。"
   }
  },
  {
   "name": "ModState",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "states.ModState — script-file-driven state (loads data/states/<name>.lua or hscript).",
    "zh": "states.ModState — 脚本文件驱动的状态（加载 data/states/<name>.lua 或 hscript）。"
   }
  },
  {
   "name": "ModSubState",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "substates.ModSubState — script-file-driven substate.",
    "zh": "substates.ModSubState — 脚本文件驱动的子状态。"
   }
  },
  {
   "name": "MusicBeatState",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "backend.MusicBeatState — base class for all states.",
    "zh": "backend.MusicBeatState — 所有状态的基础类。"
   }
  },
  {
   "name": "MusicBeatSubstate",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "backend.MusicBeatSubstate — base class for all substates.",
    "zh": "backend.MusicBeatSubstate — 所有子状态的基础类。"
   }
  },
  {
   "name": "HScript",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "script.hscript.HScript — the hscript instance class (execute/call/set/get/stop...).",
    "zh": "script.hscript.HScript — hscript 实例类（execute/call/set/get/stop 等）。"
   }
  },
  {
   "name": "Dialog",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "backend.Dialog — dialogue system.",
    "zh": "backend.Dialog — 对话系统。"
   }
  },
  {
   "name": "SeiunOverlay",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "backend.SeiunOverlay — overlay manager.",
    "zh": "backend.SeiunOverlay — 覆盖层管理器。"
   }
  },
  {
   "name": "FunkinText",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "script.FunkinText — text with engine defaults.",
    "zh": "script.FunkinText — 带引擎默认样式的文本。"
   }
  },
  {
   "name": "FunkinSprite",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "script.FunkinSprite — sprite with engine defaults.",
    "zh": "script.FunkinSprite — 带引擎默认样式的精灵。"
   }
  },
  {
   "name": "FunkinButton",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "script.FunkinButton — button with engine defaults.",
    "zh": "script.FunkinButton — 带引擎默认样式的按钮。"
   }
  },
  {
   "name": "FunkinBar",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "script.FunkinBar — health-bar style bar.",
    "zh": "script.FunkinBar — 血条样式的进度条。"
   }
  },
  {
   "name": "VideoSpriteManager",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "backend.VideoSpriteManager — video sprite management.",
    "zh": "backend.VideoSpriteManager — 视频精灵管理。"
   }
  },
  {
   "name": "ColorMatrixFilter",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "openfl.filters.ColorMatrixFilter.",
    "zh": "openfl.filters.ColorMatrixFilter（颜色矩阵滤镜）。"
   }
  },
  {
   "name": "CustomFlxColor",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "FlxColor with extra SeiunEngine color helpers.",
    "zh": "带 SeiunEngine 扩展颜色工具的 FlxColor。"
   }
  },
  {
   "name": "FlxSound",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.sound.FlxSound.",
    "zh": "flixel.sound.FlxSound（声音类）。"
   }
  },
  {
   "name": "FlxGroup",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.group.FlxGroup.",
    "zh": "flixel.group.FlxGroup（分组类）。"
   }
  },
  {
   "name": "FlxTypedGroup",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.group.FlxGroup.FlxTypedGroup.",
    "zh": "flixel.group.FlxGroup.FlxTypedGroup（泛型分组类）。"
   }
  },
  {
   "name": "FlxSpriteGroup",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.group.FlxSpriteGroup.",
    "zh": "flixel.group.FlxSpriteGroup（精灵分组类）。"
   }
  },
  {
   "name": "FlxStringUtil",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.util.FlxStringUtil.",
    "zh": "flixel.util.FlxStringUtil（字符串工具）。"
   }
  },
  {
   "name": "FlxSpriteUtil",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.util.FlxSpriteUtil.",
    "zh": "flixel.util.FlxSpriteUtil（精灵工具）。"
   }
  },
  {
   "name": "FlxAtlasFrames",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.graphics.frames.FlxAtlasFrames.",
    "zh": "flixel.graphics.frames.FlxAtlasFrames（图集帧）。"
   }
  },
  {
   "name": "FlxObject",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.FlxObject.",
    "zh": "flixel.FlxObject（对象基类）。"
   }
  },
  {
   "name": "FlxBasic",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.FlxBasic.",
    "zh": "flixel.FlxBasic（基础类）。"
   }
  },
  {
   "name": "FlxAxes",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.util.FlxAxes (X/Y/XY constants).",
    "zh": "flixel.util.FlxAxes（X/Y/XY 常量）。"
   }
  },
  {
   "name": "FlxPoint",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.math.FlxPoint.",
    "zh": "flixel.math.FlxPoint（点类）。"
   }
  },
  {
   "name": "FlxButton",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.ui.FlxButton.",
    "zh": "flixel.ui.FlxButton（按钮类）。"
   }
  },
  {
   "name": "FlxBar",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.ui.FlxBar.",
    "zh": "flixel.ui.FlxBar（进度条类）。"
   }
  },
  {
   "name": "FlxRect",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.math.FlxRect.",
    "zh": "flixel.math.FlxRect（矩形类）。"
   }
  },
  {
   "name": "FlxRandom",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.math.FlxRandom.",
    "zh": "flixel.math.FlxRandom（随机数类）。"
   }
  },
  {
   "name": "FlxTextBorderStyle",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "flixel.text.FlxText.FlxTextBorderStyle (OUTLINE/OUTLINE_FAST/SHADOW/NONE).",
    "zh": "flixel.text.FlxText.FlxTextBorderStyle（文本边框样式枚举：OUTLINE/OUTLINE_FAST/SHADOW/NONE）。"
   }
  },
  {
   "name": "Application",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "lime.app.Application.",
    "zh": "lime.app.Application（应用类）。"
   }
  },
  {
   "name": "Assets",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "openfl.utils.Assets.",
    "zh": "openfl.utils.Assets（资源类）。"
   }
  },
  {
   "name": "CoolUtil",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "CoolUtil (engine utilities).",
    "zh": "CoolUtil（引擎工具类）。"
   }
  },
  {
   "name": "WeekData",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "WeekData (weeks/ data).",
    "zh": "WeekData（周目数据）。"
   }
  },
  {
   "name": "Language",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Language (localization).",
    "zh": "Language（本地化）。"
   }
  },
  {
   "name": "LoadingState",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "LoadingState (state loading).",
    "zh": "LoadingState（状态加载）。"
   }
  },
  {
   "name": "Highscore",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Highscore (scores).",
    "zh": "Highscore（分数）。"
   }
  },
  {
   "name": "ModConfig",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "backend.ModConfig (mod pack.json config).",
    "zh": "backend.ModConfig（模组 pack.json 配置）。"
   }
  },
  {
   "name": "Event",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "openfl.events.Event.",
    "zh": "openfl.events.Event（事件类）。"
   }
  },
  {
   "name": "Math",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Haxe standard Math.",
    "zh": "Haxe 标准 Math。"
   }
  },
  {
   "name": "Std",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Haxe standard Std.",
    "zh": "Haxe 标准 Std。"
   }
  },
  {
   "name": "Sys",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Haxe standard Sys (system APIs).",
    "zh": "Haxe 标准 Sys（系统 API）。"
   }
  },
  {
   "name": "Reflect",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Haxe standard Reflect.",
    "zh": "Haxe 标准 Reflect。"
   }
  },
  {
   "name": "MP4Handler",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "vlc.MP4Handler (hxCodec compat).",
    "zh": "vlc.MP4Handler（hxCodec 兼容层）。"
   }
  },
  {
   "name": "MP4Sprite",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "vlc.MP4Sprite (hxCodec compat).",
    "zh": "vlc.MP4Sprite（hxCodec 兼容层）。"
   }
  },
  {
   "name": "VideoHandler",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "hxcodec.VideoHandler.",
    "zh": "hxcodec.VideoHandler（视频处理）。"
   }
  },
  {
   "name": "VideoSprite",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "hxcodec.VideoSprite.",
    "zh": "hxcodec.VideoSprite（视频精灵）。"
   }
  },
  {
   "name": "FlxVideo",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "hxcodec.flixel.FlxVideo.",
    "zh": "hxcodec.flixel.FlxVideo（视频对象）。"
   }
  },
  {
   "name": "FlxVideoSprite",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "hxcodec.flixel.FlxVideoSprite.",
    "zh": "hxcodec.flixel.FlxVideoSprite（视频精灵）。"
   }
  }
 ],
 "callbacks": [
  {
   "name": "eventEarlyTrigger",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Returns how early (in ms) an event should trigger.",
    "zh": "返回事件应提前触发的毫秒数。"
   }
  },
  {
   "name": "goodNoteHit",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a note is hit by the player.",
    "zh": "玩家成功击中 Note 时执行。"
   }
  },
  {
   "name": "goodNoteHitPre",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs before a good hit is processed. Return Function_Stop to block it.",
    "zh": "判定好 Note 前执行，返回 Function_Stop 可拦截（0.7.3+）。"
   }
  },
  {
   "name": "noteMiss",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a note is missed.",
    "zh": "漏掉 Note 时执行。"
   }
  },
  {
   "name": "noteMissPress",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the player presses a key with no note to hit.",
    "zh": "玩家按空键（导致 miss）时执行。"
   }
  },
  {
   "name": "onBeatHit",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a beat is hit.",
    "zh": "每踩中一个 Beat（一拍）时执行。"
   }
  },
  {
   "name": "onChangeMania",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: runs when the mania (key count) changes.",
    "zh": "SeiunEngine 专属：键位数量（mania）变化时执行。"
   }
  },
  {
   "name": "onChangeManiaStart",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: runs when a mania change starts.",
    "zh": "SeiunEngine 专属：键位切换开始时执行。"
   }
  },
  {
   "name": "onCountdownStarted",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the countdown starts.",
    "zh": "倒计时开始时执行。"
   }
  },
  {
   "name": "onCountdownTick",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs on every countdown tick (3, 2, 1, go).",
    "zh": "倒计时每跳一下（3、2、1、GO）执行。"
   }
  },
  {
   "name": "onCreatePost",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs after the PlayState is created.",
    "zh": "PlayState 创建完成后执行。"
   }
  },
  {
   "name": "onCustomMessage",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs when another player broadcasts a custom message (sendMessage). Args: type, message.",
    "zh": "其他玩家广播自定义消息（sendMessage）时执行。参数：type、message。"
   }
  },
  {
   "name": "onCustomSubstateCreate",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a custom substate is created.",
    "zh": "自定义子状态创建时执行。"
   }
  },
  {
   "name": "onCustomSubstateCreatePost",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs after a custom substate is created.",
    "zh": "自定义子状态创建完成后执行。"
   }
  },
  {
   "name": "onCustomSubstateDestroy",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a custom substate is destroyed.",
    "zh": "自定义子状态销毁时执行。"
   }
  },
  {
   "name": "onCustomSubstateUpdate",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs every frame while a custom substate is open.",
    "zh": "自定义子状态打开期间每帧执行。"
   }
  },
  {
   "name": "onCustomSubstateUpdatePost",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs after the custom substate updates.",
    "zh": "自定义子状态更新后执行。"
   }
  },
  {
   "name": "onDestroy",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the PlayState is destroyed.",
    "zh": "PlayState 销毁时执行。"
   }
  },
  {
   "name": "onEndSong",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the song ends. Return Function_Stop to prevent the results screen.",
    "zh": "歌曲结束时执行，返回 Function_Stop 可阻止结算界面。"
   }
  },
  {
   "name": "onEvent",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a chart event triggers.",
    "zh": "谱面事件触发时执行。"
   }
  },
  {
   "name": "onEventPushed",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when an event is queued from the chart.",
    "zh": "事件从谱面入列时执行（0.7.3+）。"
   }
  },
  {
   "name": "onGameOver",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the player dies.",
    "zh": "玩家死亡时执行。"
   }
  },
  {
   "name": "onGameOverConfirm",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the player confirms on the Game Over screen.",
    "zh": "玩家在 Game Over 界面确认时执行。"
   }
  },
  {
   "name": "onGameOverStart",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the Game Over state starts.",
    "zh": "进入 Game Over 状态时执行。"
   }
  },
  {
   "name": "onGhostTap",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the player taps a key with no notes.",
    "zh": "空键幽灵按（无音符可打却按键）时执行。"
   }
  },
  {
   "name": "onKeyPress",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a note key is pressed.",
    "zh": "按下音符键时执行。"
   }
  },
  {
   "name": "onKeyPressPre",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs before a note key is handled. Return Function_Stop to block the press.",
    "zh": "处理按键前执行，返回 Function_Stop 可拦截本次按键（0.7.3+）。"
   }
  },
  {
   "name": "onKeyRelease",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a note key is released.",
    "zh": "松开音符键时执行。"
   }
  },
  {
   "name": "onKeyReleasePre",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs before a note key release is handled. Return Function_Stop to block it.",
    "zh": "处理松键前执行，返回 Function_Stop 可拦截（0.7.3+）。"
   }
  },
  {
   "name": "onMessageCharPlay",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs when a player broadcasts a character animation message. Args: sid, message.",
    "zh": "某玩家广播角色动画消息时执行。参数：sid、message。"
   }
  },
  {
   "name": "onMessageEndSong",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs when the host's end-song message arrives. Return Function_Stop to ignore it.",
    "zh": "收到房主的结束歌曲消息时执行，返回 Function_Stop 可忽略。"
   }
  },
  {
   "name": "onMessageNoteHit",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs when a player broadcasts a note-hit message. Args: sid, message.",
    "zh": "某玩家广播击中音符消息时执行。参数：sid、message。"
   }
  },
  {
   "name": "onMessageNoteMiss",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs when a player broadcasts a note-miss message. Args: sid, message.",
    "zh": "某玩家广播漏掉音符消息时执行。参数：sid、message。"
   }
  },
  {
   "name": "onMessageStartSong",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs when the host's start-song message arrives. Return Function_Stop to ignore it.",
    "zh": "收到房主的开始歌曲消息时执行，返回 Function_Stop 可忽略。"
   }
  },
  {
   "name": "onMessageStrumPlay",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs when a player broadcasts a strum animation message. Args: sid, message.",
    "zh": "某玩家广播轨道动画消息时执行。参数：sid、message。"
   }
  },
  {
   "name": "onMoveCamera",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the camera target changes.",
    "zh": "相机目标切换时执行。"
   }
  },
  {
   "name": "onNextDialogue",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when advancing to the next dialogue line.",
    "zh": "对话切到下一句时执行。"
   }
  },
  {
   "name": "onPause",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the game is paused.",
    "zh": "游戏暂停时执行。"
   }
  },
  {
   "name": "onPlayerBotplay",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs when a player toggles botplay. Args: sid, value.",
    "zh": "某玩家切换自动游玩（botplay）时执行。参数：sid、value。"
   }
  },
  {
   "name": "onPlayerNoteHold",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs when a player's note-hold state changes. Args: sid, value.",
    "zh": "某玩家的长按（hold）状态变化时执行。参数：sid、value。"
   }
  },
  {
   "name": "onPlayerPing",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs when a player's ping is updated. Args: sid, ping.",
    "zh": "某玩家的延迟（ping）更新时执行。参数：sid、ping。"
   }
  },
  {
   "name": "onRecalculateRating",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the rating is recalculated.",
    "zh": "重新计算评级时执行。"
   }
  },
  {
   "name": "onRecalculateRatingPlayer",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs before a player's rating is recalculated; return a value to override the result. Args: sid.",
    "zh": "重新计算某玩家评级前执行，返回值可覆盖结果。参数：sid。"
   }
  },
  {
   "name": "onResume",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the game resumes.",
    "zh": "游戏恢复时执行。"
   }
  },
  {
   "name": "onSectionHit",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a new section starts.",
    "zh": "进入新小节时执行。"
   }
  },
  {
   "name": "onSkipDialogue",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the dialogue is skipped.",
    "zh": "跳过对话时执行。"
   }
  },
  {
   "name": "onSongStart",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the song starts playing.",
    "zh": "歌曲开始播放时执行。"
   }
  },
  {
   "name": "onSoundFinished",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a sound created by playSound finishes playing.",
    "zh": "playSound 播放的声音结束时执行。"
   }
  },
  {
   "name": "onSpawnNote",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a note is spawned.",
    "zh": "Note 生成时执行（0.7.3+ 带 strumTime 参数）。"
   }
  },
  {
   "name": "onStartCountdown",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs before the countdown starts. Return Function_Stop to prevent it.",
    "zh": "倒计时开始前执行，返回 Function_Stop 可阻止倒计时。"
   }
  },
  {
   "name": "onStepHit",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a step is hit.",
    "zh": "每踩中一个 Step（1/4 拍）时执行。"
   }
  },
  {
   "name": "onTimerCompleted",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a timer created by runTimer finishes.",
    "zh": "runTimer 创建的计时器完成时执行。"
   }
  },
  {
   "name": "onTweenCompleted",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a tween created by startTween/doTween* finishes.",
    "zh": "startTween/doTween* 创建的补间完成时执行。"
   }
  },
  {
   "name": "onUpdate",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs every frame. Return Function_Stop to halt the update.",
    "zh": "每帧执行。返回 Function_Stop 可中止更新。"
   }
  },
  {
   "name": "onUpdatePost",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs after the game's update logic.",
    "zh": "游戏更新逻辑之后执行。"
   }
  },
  {
   "name": "onUpdateScore",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when the score text is updated.",
    "zh": "分数文本刷新后执行。"
   }
  },
  {
   "name": "onUpdateScorePlayer",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs when a player's score is updated. Args: sid, miss.",
    "zh": "某玩家分数刷新时执行。参数：sid、miss。"
   }
  },
  {
   "name": "onUpdateScoreTeam",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs when a team's score is updated. Args: isRight, miss.",
    "zh": "某一方队伍分数刷新时执行。参数：isRight、miss。"
   }
  },
  {
   "name": "opponentNoteHit",
   "v": {
    "063": true,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs when a note is hit by the opponent.",
    "zh": "对手（CPU）击中 Note 时执行。"
   }
  },
  {
   "name": "opponentNoteHitPre",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs before an opponent hit is processed.",
    "zh": "处理对手命中前执行（0.7.3+）。"
   }
  },
  {
   "name": "preKeyPress",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "SeiunEngine: runs before a key press is processed (legacy alias).",
    "zh": "SeiunEngine 专属：处理按键前执行（旧别名）。"
   }
  },
  {
   "name": "preUpdateScore",
   "v": {
    "063": false,
    "073": true,
    "104": true,
    "seiun": true
   },
   "d": {
    "en": "Runs before the score text is updated. Return Function_Stop to skip it.",
    "zh": "分数文本刷新前执行，返回 Function_Stop 可跳过（0.7.3+）。"
   }
  },
  {
   "name": "onCloseAnimStart",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs when the window close animation starts (Windows). Args: style, speed. Return a different style name (\"squeeze\", \"zoom\", \"drop\", \"slide\", \"off\") or {style, duration} to also change the total duration.",
    "zh": "窗口关闭动画开始时执行（仅 Windows）。参数：style、speed。可返回其他样式名（\"squeeze\"、\"zoom\"、\"drop\"、\"slide\"、\"off\"）或 {style, duration} 同时改总时长。"
   }
  },
  {
   "name": "onCloseAnimUpdate",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs every frame during the window close animation (Windows). Args: progress (0→1), style, speed. Return {x, y, width, height} to take full control of the window position/size.",
    "zh": "窗口关闭动画期间每帧执行（仅 Windows）。参数：progress（0→1）、style、speed。返回 {x, y, width, height} 可完全接管窗口位置/大小。"
   }
  },
  {
   "name": "onCloseAnimEnd",
   "v": {
    "063": false,
    "073": false,
    "104": false,
    "seiun": true
   },
   "d": {
    "en": "Runs right before the window actually closes (Windows). Args: style.",
    "zh": "窗口真正关闭前执行（仅 Windows）。参数：style。"
   }
  }
 ]
};
