# SeiunEngine Lua Script API

基于原 psychengine.lua-main 文档站改写的 SeiunEngine Lua 脚本 API 参考站。
English: SeiunEngine Lua script API reference, rewritten from the original
psychengine.lua-main static docs site.

## 功能 / Features

- 四个引擎版本全覆盖：Psych Engine 0.6.3 / 0.7.3 / 1.0.4 + SeiunEngine。
  Covers all four engines: Psych 0.6.3 / 0.7.3 / 1.0.4 + SeiunEngine.
- 每个函数/变量/回调都带版本徽标：绿色=该版本有，灰色=该版本没有。
  Every entry carries per-version badges: green = available, gray = missing.
- 右上角版本下拉框可按版本过滤 API。
  The version dropdown filters API by target version.
- 多语言：English / 简体中文 / 繁體中文（UI 与条目说明）。
  Multi-language UI and entry descriptions.
- 搜索、主题切换、深链（#cat=xxx）。
  Search, theme toggle, deep links.

## 重新生成 / Regenerate

数据由 `tools/gen_docs.py` 从 `tools/_scratch` 与 `tools/desc_*.py` 数据生成：

```bat
cd tools
python gen_docs.py
```

## 部署到 GitHub Pages / Deploy to GitHub Pages

本目录是纯静态站（HTML/CSS/JS，无构建步骤），可以直接部署到 GitHub Pages。

This is a plain static site (HTML/CSS/JS, no build step), so it can be
deployed to GitHub Pages as-is.

### 方法 A：仓库设置一键开启（最简单）/ Method A: enable Pages in repo settings

1. 在 GitHub 新建仓库（建议名 `SeiunEngine-Lua-API`，设为 Public）。
   Create a new public repo, e.g. `SeiunEngine-Lua-API`.
2. 在本目录初始化 git 并推送：
   Push this folder's contents:
   ```bat
   git init
   git add .
   git commit -m "SeiunEngine Lua API docs"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/SeiunEngine-Lua-API.git
   git push -u origin main
   ```
3. 打开仓库 Settings → Pages，在 Build and deployment 里选 **Deploy from a
   branch**，Branch 选 `main`，目录选 `/ (root)`，点 Save。
   In the repo's Settings → Pages, pick **Deploy from a branch**, branch
   `main`, folder `/ (root)`.
4. 等 1~2 分钟，访问 `https://<你的用户名>.github.io/SeiunEngine-Lua-API/`
   （仓库名不同则网址随之变化）。
   Your site is live at `https://<username>.github.io/SeiunEngine-Lua-API/`
   (the URL depends on the repo name).

### 方法 B：GitHub Actions 自动部署（推荐）/ Method B: GitHub Actions (recommended)

仓库内已带 `.github/workflows/pages.yml`，推送 `main` 后自动部署：

The repo already ships `.github/workflows/pages.yml`; after pushing `main`,
Actions deploys automatically.

1. 同方法 A 第 1~2 步建仓并推送。
2. 在 Settings → Pages 把 Build and deployment 改为 **GitHub Actions**。
3. 之后每次 `git push` 都会自动更新站点。

> 注意：方法 A 与方法 B 在 Settings → Pages 里二选一，不要同时开启。

### 自定义域名（可选）/ Custom domain (optional)

在仓库根目录放一个 `CNAME` 文件（内容为你的域名），在 DNS 服务商加一条
CNAME 记录指向 `<你的用户名>.github.io`，再到 Settings → Pages 填 Custom
domain。GitHub 会自动签发 HTTPS 证书。

Put a `CNAME` file at the repo root with your domain, add a DNS CNAME
pointing to `<username>.github.io`, and set the custom domain in Pages.

### 更新内容 / Updating

改完 `tools/_scratch` 下的数据后，在 `tools` 目录运行 `python gen_docs.py`
重新生成，然后 `git add . && git commit && git push`，站点自动更新。

After changing data under `tools/_scratch`, run `python gen_docs.py` from the
`tools` folder, then commit and push — the site updates automatically.

## Special Thanks to Contributors (original site)

- LarryFrost - Pointing out countless errors in the Wiki.
- tposejank - Pull Request for better Mobile support.
- Frakits - Minor HTML/CSS advices for better support in other OS's.
