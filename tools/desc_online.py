# -*- coding: utf-8 -*-
"""API added to SeiunEngine after the 2026-08 docs snapshot.

Verified against:
- source/online/backend/OnlineScriptFunctions.hx   (online multiplayer API)
- source/script/hscript/HScript.hx                 (fps / old-pause / text-config globals)
- source/script/lua/FunkinLua.hx                   (wiggle effect, sprite/text existence aliases)

ONLINE_FUNCS entries are merged into the generated catalog by gen_docs.py; the
names themselves come from tools/_scratch/_matrix.json (see build_matrix.py), so
this module only supplies signatures, categories and prose.
"""

ONLINE_FUNCS = {
    # ---- room state ----
    "getRoomState": {
        "sig": "getRoomState():Dynamic",
        "cat": "online",
        "d": {
            "en": "Returns the live room state: players, song, folder, diff, modDir, modURL, isPrivate, isStarted and anarchyMode. Prefer this over the deprecated getState* getters.",
            "zh": "返回当前房间状态对象：players、song、folder、diff、modDir、modURL、isPrivate、isStarted、anarchyMode。优先用它代替已弃用的 getState* 系列。",
        },
    },
    "listPlayers": {
        "sig": "listPlayers():Array<String>",
        "cat": "online",
        "d": {"en": "Returns the session id of every player in the room.", "zh": "返回房间里所有玩家的会话 ID。"},
    },
    "listPlayersBySide": {
        "sig": "listPlayersBySide(isBf:Bool):Array<String>",
        "cat": "online",
        "d": {
            "en": "Returns the session ids of the players on one side: true = BF side, false = opponent side.",
            "zh": "返回某一侧玩家的会话 ID：true = BF 侧，false = 对手侧。",
        },
    },
    "getPlayerSelf": {
        "sig": "getPlayerSelf():Dynamic",
        "cat": "online",
        "d": {"en": "Returns the local player's entry in the room state.", "zh": "返回本地玩家在房间状态中的条目。"},
    },
    "getPlayerSelfSID": {
        "sig": "getPlayerSelfSID():String",
        "cat": "online",
        "d": {"en": "Returns the local player's session id.", "zh": "返回本地玩家的会话 ID。"},
    },
    "getPlayer": {
        "sig": "getPlayer(playerSID:String):Dynamic",
        "cat": "online",
        "d": {"en": "Returns a player's entry in the room state by session id.", "zh": "按会话 ID 返回某玩家在房间状态中的条目。"},
    },
    "getPlayerAccuracy": {
        "sig": "getPlayerAccuracy(playerSID:String):Float",
        "cat": "online",
        "d": {"en": "Returns a player's accuracy as a percentage.", "zh": "返回某玩家的准确率（百分比）。"},
    },
    "getPlayerRating": {
        "sig": "getPlayerRating(playerSID:String):String",
        "cat": "online",
        "d": {"en": "Returns a player's rating letter (for example \"S\").", "zh": "返回某玩家的评级字母（例如 \"S\"）。"},
    },
    "playsAsBF": {
        "sig": "playsAsBF():Bool",
        "cat": "online",
        "d": {"en": "Whether the local player is playing the BF (right) side.", "zh": "本地玩家是否在打 BF（右侧）。"},
    },
    "isSwapSides": {
        "sig": "isSwapSides():Bool",
        "cat": "online",
        "d": {"en": "The inverse of playsAsBF(): true when the local player is on the opponent side.", "zh": "playsAsBF() 的反面：本地玩家在对手侧时为 true。"},
    },
    "isRoomOwner": {
        "sig": "isRoomOwner():Bool",
        "cat": "online",
        "d": {"en": "Whether the local player owns the room.", "zh": "本地玩家是否为房主。"},
    },
    "hasRoomPerms": {
        "sig": "hasRoomPerms():Bool",
        "cat": "online",
        "d": {"en": "Whether the local player may change room settings (owner or granted permission).", "zh": "本地玩家是否有权修改房间设置（房主或被授予权限）。"},
    },
    "isRoomConnected": {
        "sig": "isRoomConnected():Bool",
        "cat": "online",
        "d": {"en": "Whether the client is currently connected to a room.", "zh": "客户端当前是否已连上房间。"},
    },
    "isAnarchyMode": {
        "sig": "isAnarchyMode():Bool",
        "cat": "online",
        "d": {"en": "Whether the room runs in anarchy mode (players act without host authority).", "zh": "房间是否处于无政府模式（玩家不受房主权威约束）。"},
    },
    # ---- messaging ----
    "sendMessage": {
        "sig": "sendMessage(type:String, message:Dynamic):Void",
        "cat": "online",
        "d": {
            "en": "Broadcasts a custom message to every player; it arrives in their onCustomMessage(type, message).",
            "zh": "向所有玩家广播自定义消息，对方在 onCustomMessage(type, message) 里收到。",
        },
    },
    "sendMessageTo": {
        "sig": "sendMessageTo(toSID:String, type:String, message:Dynamic):Void",
        "cat": "online",
        "d": {"en": "Sends a custom message to one player by session id.", "zh": "按会话 ID 向单个玩家发送自定义消息。"},
    },
    "send": {
        "sig": "send(message:String, title:String):Void",
        "cat": "online",
        "d": {
            "en": "Legacy broadcast helper: sends a custom message carrying a title and a message. Kept for old scripts; use sendMessage instead.",
            "zh": "旧版广播助手：发送带标题和正文的自定义消息。为兼容老脚本保留，建议改用 sendMessage。",
        },
    },
    # ---- deprecated state getters ----
    "getStateSong": {
        "sig": "getStateSong():String",
        "cat": "online",
        "d": {"en": "Deprecated: the room's song name. Use getRoomState().song.", "zh": "已弃用：房间的歌曲名。请用 getRoomState().song。"},
    },
    "getStateFolder": {
        "sig": "getStateFolder():String",
        "cat": "online",
        "d": {"en": "Deprecated: the room's song folder. Use getRoomState().folder.", "zh": "已弃用：房间的歌曲文件夹。请用 getRoomState().folder。"},
    },
    "getStateDiff": {
        "sig": "getStateDiff():String",
        "cat": "online",
        "d": {"en": "Deprecated: the room's difficulty. Use getRoomState().diff.", "zh": "已弃用：房间的难度。请用 getRoomState().diff。"},
    },
    "getStateModDir": {
        "sig": "getStateModDir():String",
        "cat": "online",
        "d": {"en": "Deprecated: the room's mod directory. Use getRoomState().modDir.", "zh": "已弃用：房间的模组目录。请用 getRoomState().modDir。"},
    },
    "getStateModURL": {
        "sig": "getStateModURL():String",
        "cat": "online",
        "d": {"en": "Deprecated: the room's mod download URL. Use getRoomState().modURL.", "zh": "已弃用：房间的模组下载地址。请用 getRoomState().modURL。"},
    },
    "getStateIsPrivate": {
        "sig": "getStateIsPrivate():Bool",
        "cat": "online",
        "d": {"en": "Deprecated: whether the room is private. Use getRoomState().isPrivate.", "zh": "已弃用：房间是否为私有。请用 getRoomState().isPrivate。"},
    },
    "getStateIsStarted": {
        "sig": "getStateIsStarted():Bool",
        "cat": "online",
        "d": {"en": "Deprecated: whether the room has started. Use getRoomState().isStarted.", "zh": "已弃用：房间是否已开始。请用 getRoomState().isStarted。"},
    },
    # ---- sprites ----
    "addWiggleEffect": {
        "sig": "addWiggleEffect(tag:String, ?spd:Float = 2.25, ?freq:Float = 5, ?amp:Float = 0.1, ?type:String = 'FLAG'):Bool",
        "cat": "seiun",
        "d": {
            "en": "Attaches a WiggleEffect shader to a Lua sprite or animated sprite, keyed by its tag. Returns false when no sprite has that tag.",
            "zh": "给指定 tag 的 Lua 精灵或动画精灵挂上 WiggleEffect 着色器。没有该 tag 的精灵时返回 false。",
        },
    },
    "removeWiggleEffect": {
        "sig": "removeWiggleEffect(tag:String):Bool",
        "cat": "seiun",
        "d": {"en": "Removes the wiggle shader from a tagged sprite and forgets the tag.", "zh": "移除该 tag 精灵上的抖动着色器并注销这个 tag。"},
    },
    "doesLuaSpriteExist": {
        "sig": "doesLuaSpriteExist(tag:String):Bool",
        "cat": "seiun",
        "d": {"en": "SeiunEngine alias of luaSpriteExists(): whether a Lua sprite with this tag exists.", "zh": "luaSpriteExists() 的 SeiunEngine 别名：该 tag 的 Lua 精灵是否存在。"},
    },
    "doesLuaTextExist": {
        "sig": "doesLuaTextExist(tag:String):Bool",
        "cat": "seiun",
        "d": {"en": "SeiunEngine alias of luaTextExists(): whether a Lua text with this tag exists.", "zh": "luaTextExists() 的 SeiunEngine 别名：该 tag 的 Lua 文本是否存在。"},
    },
    # ---- FPS counter / pause menu overrides (HScript globals) ----
    "setFpsOverride": {
        "sig": "setFpsOverride(?text:String = null, ?color:Int = null):Void",
        "cat": "seiun",
        "d": {
            "en": "Pins the old FPS counter to fixed text and colour; call with no arguments to clear the pin.",
            "zh": "把旧版 FPS 计数器固定显示成指定文字和颜色；不带参数调用可解除固定。",
        },
    },
    "fpsGlitch": {
        "sig": "fpsGlitch(text:String, color:Int, duration:Float):Void",
        "cat": "seiun",
        "d": {
            "en": "Shows text on the old FPS counter for duration seconds, then restores the normal reading.",
            "zh": "在旧版 FPS 计数器上显示指定文字，持续 duration 秒后恢复正常显示。",
        },
    },
    "getFpsStyle": {
        "sig": "getFpsStyle():String",
        "cat": "seiun",
        "d": {"en": "Returns \"old\" or \"new\" for the FPS counter style currently in use.", "zh": "返回当前 FPS 计数器样式：\"old\" 或 \"new\"。"},
    },
    "setOldFPS": {
        "sig": "setOldFPS(useOld:Bool):Void",
        "cat": "seiun",
        "d": {"en": "Switches the FPS counter to the old (0.6.3-style) one, or back.", "zh": "切换 FPS 计数器到旧版（0.6.3 风格）或切回新版。"},
    },
    "setOldPause": {
        "sig": "setOldPause(useOld:Bool):Void",
        "cat": "seiun",
        "d": {"en": "Switches the pause menu to the old (0.6.3-style) one, or back.", "zh": "切换暂停菜单到旧版（0.6.3 风格）或切回新版。"},
    },
    "resetOldPause": {
        "sig": "resetOldPause():Void",
        "cat": "seiun",
        "d": {"en": "Drops the script override and goes back to the pause-menu setting from ClientPrefs.", "zh": "取消脚本覆盖，恢复 ClientPrefs 里的暂停菜单设置。"},
    },
    # ---- text helpers ----
    "loadModTextFile": {
        "sig": "loadModTextFile(path:String):String",
        "cat": "file",
        "d": {
            "en": "Reads a text file through the mod search path (current mod first, then global mods) and returns its contents, or null when not found.",
            "zh": "沿模组搜索路径读取文本文件（先当前模组，再全局模组），返回内容；找不到时返回 null。",
        },
    },
    "parseTextConfig": {
        "sig": "parseTextConfig(content:String, ?prefix:String = null):Dynamic",
        "cat": "file",
        "d": {
            "en": "Parses key=value text into a map. Blank lines and lines starting with # are skipped; an optional prefix is prepended to every key.",
            "zh": "把 key=value 文本解析成映射表。空行和以 # 开头的行会跳过；可给所有键加统一前缀。",
        },
    },
}

ONLINE_CALLBACKS = {
    "onCustomMessage": {
        "en": "Runs when another player broadcasts a custom message (sendMessage). Args: type, message.",
        "zh": "其他玩家广播自定义消息（sendMessage）时执行。参数：type、message。",
    },
    "onMessageStartSong": {
        "en": "Runs when the host's start-song message arrives. Return Function_Stop to ignore it.",
        "zh": "收到房主的开始歌曲消息时执行，返回 Function_Stop 可忽略。",
    },
    "onMessageEndSong": {
        "en": "Runs when the host's end-song message arrives. Return Function_Stop to ignore it.",
        "zh": "收到房主的结束歌曲消息时执行，返回 Function_Stop 可忽略。",
    },
    "onMessageCharPlay": {
        "en": "Runs when a player broadcasts a character animation message. Args: sid, message.",
        "zh": "某玩家广播角色动画消息时执行。参数：sid、message。",
    },
    "onMessageNoteHit": {
        "en": "Runs when a player broadcasts a note-hit message. Args: sid, message.",
        "zh": "某玩家广播击中音符消息时执行。参数：sid、message。",
    },
    "onMessageNoteMiss": {
        "en": "Runs when a player broadcasts a note-miss message. Args: sid, message.",
        "zh": "某玩家广播漏掉音符消息时执行。参数：sid、message。",
    },
    "onMessageStrumPlay": {
        "en": "Runs when a player broadcasts a strum animation message. Args: sid, message.",
        "zh": "某玩家广播轨道动画消息时执行。参数：sid、message。",
    },
    "onPlayerBotplay": {
        "en": "Runs when a player toggles botplay. Args: sid, value.",
        "zh": "某玩家切换自动游玩（botplay）时执行。参数：sid、value。",
    },
    "onPlayerNoteHold": {
        "en": "Runs when a player's note-hold state changes. Args: sid, value.",
        "zh": "某玩家的长按（hold）状态变化时执行。参数：sid、value。",
    },
    "onPlayerPing": {
        "en": "Runs when a player's ping is updated. Args: sid, ping.",
        "zh": "某玩家的延迟（ping）更新时执行。参数：sid、ping。",
    },
    "onRecalculateRatingPlayer": {
        "en": "Runs before a player's rating is recalculated; return a value to override the result. Args: sid.",
        "zh": "重新计算某玩家评级前执行，返回值可覆盖结果。参数：sid。",
    },
    "onUpdateScorePlayer": {
        "en": "Runs when a player's score is updated. Args: sid, miss.",
        "zh": "某玩家分数刷新时执行。参数：sid、miss。",
    },
    "onUpdateScoreTeam": {
        "en": "Runs when a team's score is updated. Args: isRight, miss.",
        "zh": "某一方队伍分数刷新时执行。参数：isRight、miss。",
    },
}
