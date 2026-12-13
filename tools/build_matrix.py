# -*- coding: utf-8 -*-
"""Rebuild tools/_scratch/_matrix.json from the four engine source trees.

    python build_matrix.py                 # dry run: print what would change
    python build_matrix.py --write         # rewrite _scratch/_matrix.json

The matrix records, for every documented API name, which engine versions expose
it.  Three of the columns (063 / 073 / 104) are frozen history: those engines are
not going to change again.  The 'seiun' column is re-derived from the current
SeiunEngine checkout every time this runs, so the docs site and the VS Code
extension follow the engine instead of a snapshot of it.

Source trees default to siblings of this repository (see DEFAULT_ROOTS); override
any of them with --063 / --073 / --104 / --seiun.
"""

import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from extract_api import extract  # noqa: E402
from desc_seiun import SEIUN_FUNCS, SEIUN_CALLBACKS, SEIUN_CLASSES, LUAAPI_METHODS  # noqa: E402
from desc_vars import CLASS_DESC  # noqa: E402

VERSIONS = ['063', '073', '104', 'seiun']
DEFAULT_ROOTS = {
    '063': os.path.join(HERE, '..', '..', '0.6.3 old', 'PsychEngine-0.6.3 source'),
    '073': os.path.join(HERE, '..', '..', '0.7.3source'),
    '104': os.path.join(HERE, '..', '..', '104 source'),
    'seiun': os.path.join(HERE, '..', '..', 'FNF-SeiunEngine', 'source'),
}

# Names that are part of the scripting API but are not registration sites, so the
# extractor cannot see them: engine methods a script may call, and the strum
# position variables that every engine fills in from a loop.
KEEP = {
    'callOnHScript', 'callOnLuas', 'setOnHScript', 'setOnLuas', 'setOnScripts',
    'onDestroy',
}

# Documented by hand in desc_seiun.py / desc_vars.py; adding them to the matrix
# would shadow those hand-written entries with empty ones.
DOC_ONLY = set(SEIUN_FUNCS) | set(LUAAPI_METHODS) | set(SEIUN_CLASSES) | set(CLASS_DESC)


def strum_vars():
    out = set()
    for side in ('Player', 'Opponent'):
        for i in range(4):
            out.add('default%sStrumX%d' % (side, i))
            out.add('default%sStrumY%d' % (side, i))
    return out


def load_surface(version, root):
    if not os.path.isdir(root):
        raise SystemExit('missing source tree for %s: %s' % (version, root))
    s = extract(root)
    s['functions'] = set(s['lua_functions']) | set(s['hs_functions'])
    return s


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--write', action='store_true', help='rewrite _scratch/_matrix.json')
    ap.add_argument('--matrix', default=os.path.join(HERE, '_scratch', '_matrix.json'))
    for v in VERSIONS:
        ap.add_argument('--' + v, dest=v, default=DEFAULT_ROOTS[v],
                        help='source tree for the %s column' % v)
    args = ap.parse_args(argv)

    surfaces = {v: load_surface(v, getattr(args, v)) for v in VERSIONS}
    old = json.load(open(args.matrix, encoding='utf-8'))
    keep_names = KEEP | strum_vars()

    # ---- functions ----
    old_fns = {f['name']: f for f in old['functions']}
    names = set(old_fns) | set(surfaces['seiun']['functions'])
    names -= (DOC_ONLY - set(old_fns))
    functions = []
    added, flipped_on, flipped_off = [], [], []
    for name in sorted(names):
        versions = {}
        for v in VERSIONS:
            if v == 'seiun' or name not in old_fns:
                present = name in surfaces[v]['functions']
                if name in keep_names:
                    present = present or bool(old_fns.get(name, {}).get('versions', {}).get(v))
            else:
                # 0.6.3 / 0.7.3 / 1.0.4 are frozen: those trees never change again, and
                # their registrations use shapes the extractor does not model.
                present = bool(old_fns[name]['versions'].get(v))
            versions[v] = present
        if name not in old_fns:
            added.append(name)
        else:
            before = old_fns[name]['versions']
            if versions['seiun'] and not before.get('seiun'):
                flipped_on.append(name)
            if before.get('seiun') and not versions['seiun']:
                flipped_off.append(name)
        entry = {'name': name, 'versions': versions}
        if name in old_fns and 'doc' in old_fns[name]:
            entry['doc'] = old_fns[name]['doc']
        functions.append(entry)

    # ---- variables: frozen except for the seiun flag ----
    variables = old['variables']

    # ---- callbacks ----
    old_cbs = {c['name']: c for c in old['callbacks']}
    cb_names = set(old_cbs) | set(surfaces['seiun']['callbacks'])
    callbacks = []
    cb_added = []
    for name in sorted(cb_names):
        versions = {}
        for v in VERSIONS:
            if v == 'seiun' or name not in old_cbs:
                present = name in surfaces[v]['callbacks']
                if name in keep_names:
                    present = present or bool(old_cbs.get(name, {}).get('versions', {}).get(v))
            else:
                present = bool(old_cbs[name]['versions'].get(v))
            versions[v] = present
        if name not in old_cbs:
            cb_added.append(name)
        callbacks.append({'name': name, 'versions': versions})

    print('functions: %d -> %d  (+%d new)' % (len(old_fns), len(functions), len(added)))
    if added:
        print('  new: ' + ', '.join(added))
    if flipped_on:
        print('  seiun False -> True (%d): %s' % (len(flipped_on), ', '.join(flipped_on)))
    if flipped_off:
        print('  seiun True -> False (%d): %s' % (len(flipped_off), ', '.join(flipped_off)))
    print('callbacks: %d -> %d  (+%d new)' % (len(old_cbs), len(callbacks), len(cb_added)))
    if cb_added:
        print('  new: ' + ', '.join(cb_added))
    print('variables: %d (unchanged)' % len(variables))

    if not args.write:
        print('\ndry run - pass --write to update ' + os.path.relpath(args.matrix))
        return 0

    out = {'functions': functions, 'variables': variables, 'callbacks': callbacks}
    with open(args.matrix, 'w', encoding='utf-8') as f:
        f.write(json.dumps(out, ensure_ascii=False, indent=1))
        f.write('\n')
    print('\nwrote ' + args.matrix)
    return 0


if __name__ == '__main__':
    sys.exit(main())
