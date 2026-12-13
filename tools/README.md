# tools — how the docs site is generated

Everything under `data/`, `index.html`, `js/app.js` and `pages/` is generated.
Do not hand-edit those files; change the inputs here and regenerate.

```
tools/
  extract_api.py     read one engine source tree -> API surface JSON
  build_matrix.py    run the extractor over 0.6.3 / 0.7.3 / 1.0.4 / SeiunEngine
                     and rewrite _scratch/_matrix.json
  gen_docs.py        matrix + descriptions -> data/api.js, data/i18n.js,
                     index.html, js/app.js, pages/*.html
  desc_*.py          the hand-written prose (en + zh-CN) for every entry
  app_template.js    the site renderer (copied to js/app.js verbatim)
```

## Regenerating

```sh
cd tools
python build_matrix.py            # dry run: prints what would change
python build_matrix.py --write    # rewrite _scratch/_matrix.json
python gen_docs.py                # rewrite data/api.js + the site
```

`build_matrix.py` expects the four engine trees next to this repository:

| column   | default path                                          |
| -------- | ----------------------------------------------------- |
| `063`    | `../../0.6.3 old/PsychEngine-0.6.3 source`             |
| `073`    | `../../0.7.3source`                                   |
| `104`    | `../../104 source`                                    |
| `seiun`  | `../../FNF-SeiunEngine/source`                        |

Override any of them with `--063 <path>`, `--073 <path>`, `--104 <path>` or
`--seiun <path>`.

## What is frozen and what is live

The 0.6.3 / 0.7.3 / 1.0.4 columns are frozen history: those engines are not going
to change, so their flags are copied from the existing matrix untouched.

The `seiun` column is re-derived from the current SeiunEngine checkout on every
run, so the docs and the VS Code extension follow the engine instead of a
snapshot of it. Adding a `Lua_helper.add_callback(lua, "name", ...)` or a
`vars.set("name", function ...)` in the engine is enough for the next run to
pick it up.

## Adding descriptions for new API

`build_matrix.py` will list every name it added. A name with no description
still ships (the entry just looks bare), so add one:

* Lua functions and HScript globals -> `desc_funcs_a.py` / `desc_funcs_b.py`,
  or `desc_online.py` for the online-multiplayer block
* callbacks -> `desc_callbacks.py`
* variables -> `desc_vars.py`
* SeiunEngine-only entries with a signature -> `desc_seiun.py`

Each entry is `{"en": "...", "zh": "..."}`. Chinese text is required — the site
is trilingual and falls back to English when a zh string is missing.
