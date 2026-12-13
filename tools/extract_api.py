# -*- coding: utf-8 -*-
"""Extract the Lua / HScript API surface from an engine source tree.

    python extract_api.py <engine-source-root> [-o surface.json]

Only registration sites are read, never call sites, so the result is the set of
names a mod script can actually use:

    lua_functions   Lua_helper.add_callback(lua, "name", ...)
    hs_functions    vars.set("name", function ...)        HScript global functions
    hs_classes      vars.set("name", Some.Class)          HScript class globals
    hs_constants    vars.set("name", Some.Enum.VALUE)     HScript constants
    lua_variables   set('name', ...) inside FunkinLua.hx  Lua globals
    callbacks       callOnLuas / callOnHScript / callOnScripts('name')
    lua_classes     Lua_helper.add_class(...) when present

Comments are stripped before matching, so names that only appear in a
commented-out registration (getGlobals, getPropertyAdvanced, ...) stay out.
"""

import argparse
import json
import os
import re
import sys

Q = r'[\x22\x27]'          # a single or double quote
NQ = r'[^\x22\x27]'        # anything but a quote


def strip_comments(src):
    """Remove // and /* */ comments while leaving string literals intact."""
    out = []
    i = 0
    n = len(src)
    while i < n:
        c = src[i]
        nxt = src[i + 1] if i + 1 < n else ''
        if c == '/' and nxt == '/':
            j = src.find('\n', i)
            i = n if j < 0 else j
            continue
        if c == '/' and nxt == '*':
            j = src.find('*/', i + 2)
            i = n if j < 0 else j + 2
            continue
        if c == '"' or c == "'":
            quote = c
            out.append(c)
            i += 1
            while i < n:
                ch = src[i]
                if ch == '\\' and i + 1 < n:
                    out.append(src[i:i + 2])
                    i += 2
                    continue
                out.append(ch)
                i += 1
                if ch == quote:
                    break
            continue
        out.append(c)
        i += 1
    return ''.join(out)


RE_LUA_CB = re.compile(r'Lua_helper\s*\.\s*add_callback\s*\(\s*[A-Za-z_][\w.]*\s*,\s*' + Q + r'(' + NQ + r'+)')
RE_LUA_CLASS = re.compile(r'Lua_helper\s*\.\s*add_class\s*\(\s*[A-Za-z_][\w.]*\s*,\s*' + Q + r'(' + NQ + r'+)')
RE_HS_SET = re.compile(r'vars\s*\.\s*set\s*\(\s*' + Q + r'(' + NQ + r'+)' + Q + r'\s*,\s*([^)]{0,160})')
# Psych Engine 0.6.3 / 0.7.3 / 1.0.4 register HScript globals with a bare set(...)
RE_HS_SET_BARE = re.compile(r'(?<![\w.])set\s*\(\s*' + Q + r'(' + NQ + r'+)' + Q + r'\s*,\s*([^)]{0,160})')
RE_LUA_SET = re.compile(r'(?<![\w.])set\s*\(\s*' + Q + r'(' + NQ + r'+)' + Q + r'\s*,')
RE_CB = re.compile(r'callOn(?:Luas|HScript|Scripts)\s*\(\s*' + Q + r'(' + NQ + r'+)')
RE_CLASS_RHS = re.compile(r'^[A-Za-z_][\w.]*\s*[,)]?\s*$')


def extract(root):
    lua_functions = set()
    lua_classes = set()
    hs_functions = set()
    hs_classes = set()
    hs_constants = set()
    lua_variables = set()
    callbacks = set()

    for dirpath, _dirnames, filenames in os.walk(root):
        for fn in filenames:
            if not fn.endswith('.hx'):
                continue
            path = os.path.join(dirpath, fn)
            try:
                src = open(path, encoding='utf-8', errors='replace').read()
            except OSError:
                continue
            src = strip_comments(src)

            for m in RE_LUA_CB.finditer(src):
                lua_functions.add(m.group(1))
            for m in RE_LUA_CLASS.finditer(src):
                lua_classes.add(m.group(1))
            for m in RE_CB.finditer(src):
                callbacks.add(m.group(1))

            hs_matches = list(RE_HS_SET.finditer(src))
            if fn == 'HScript.hx':
                hs_matches += list(RE_HS_SET_BARE.finditer(src))
            for m in hs_matches:
                name = m.group(1)
                rhs = m.group(2).strip()
                if rhs.startswith('function') or (rhs.startswith('(') and 'function' in rhs):
                    hs_functions.add(name)
                elif RE_CLASS_RHS.match(rhs) and rhs[:1].isupper():
                    hs_classes.add(name)
                else:
                    hs_constants.add(name)

            if fn == 'FunkinLua.hx':
                for m in RE_LUA_SET.finditer(src):
                    name = m.group(1)
                    if name[:1].isalpha():
                        lua_variables.add(name)

    return {
        'lua_functions': sorted(lua_functions),
        'lua_classes': sorted(lua_classes),
        'hs_functions': sorted(hs_functions),
        'hs_classes': sorted(hs_classes),
        'hs_constants': sorted(hs_constants),
        'lua_variables': sorted(lua_variables),
        'callbacks': sorted(callbacks),
    }


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('root', help='engine source root (the folder holding psychlua/, states/, ...)')
    ap.add_argument('-o', '--out', help='write JSON here instead of stdout')
    args = ap.parse_args(argv)

    root = os.path.abspath(args.root)
    if not os.path.isdir(root):
        ap.error('not a directory: ' + root)
    surface = extract(root)
    surface['root'] = root
    text = json.dumps(surface, ensure_ascii=False, indent=1)
    if args.out:
        with open(args.out, 'w', encoding='utf-8') as f:
            f.write(text + '\n')
        print('wrote ' + args.out)
    else:
        print(text)
    print('lua=%d hs_fn=%d hs_cls=%d hs_const=%d vars=%d cbs=%d' % (
        len(surface['lua_functions']), len(surface['hs_functions']),
        len(surface['hs_classes']), len(surface['hs_constants']),
        len(surface['lua_variables']), len(surface['callbacks'])), file=sys.stderr)
    return 0


if __name__ == '__main__':
    sys.exit(main())
