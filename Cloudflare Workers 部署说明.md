# 用 Cloudflare Workers 发布 Stone 网站

网站使用 Workers Static Assets 和 worker.js。留言接口 /api/messages 通过 BOARD 绑定使用 SQLite Durable Object。首页和友链共用留言，每篇文章和笔记按 slug 分开。留言公开，昵称未经身份验证。访客可在原浏览器撤回自己的留言。

站长删除留言时，把留言旁的数字编号写入根目录 removed-messages.json，例如 [12, 35]，提交到 main。部署后下次启动留言服务时会永久删除这些编号的留言。保留已有编号。测试留言请使用下面的本地 Worker，单独运行 Vite 仅预览前端。

## 1. 在本地预检

使用 Node.js 24 和 npm。在 PowerShell 进入项目根目录。如果从 GitHub 获取源码，先选择 `main` 分支，确认同一层有 `package.json`、`wrangler.jsonc` 和 `index.html`。项目已有依赖时可跳过第一条安装命令。

```powershell
npm.cmd ci
npm.cmd run build
npx.cmd wrangler deploy --dry-run
npx.cmd wrangler dev --local --port 8787
```

最后一条会启动本地服务。打开 [本地 Worker](http://127.0.0.1:8787/) 和 [本地博客](http://127.0.0.1:8787/blog/)。检查导航、图片和深浅色。按 Ctrl+C 停止服务。修改源文件后要重新构建。日常编辑可用 `npm.cmd run dev`。

## 2. 设置 Workers Builds

在 Cloudflare 控制台进入 Workers & Pages，创建 Worker 并选择从 Git 仓库导入，或在对应 Worker 的构建设置中连接 GitHub。只授权所需仓库。检查选中的分支后再启用自动发布。

| 设置 | 填写内容 |
| --- | --- |
| GitHub 仓库 | [stone2China/my-website](https://github.com/stone2China/my-website/tree/main) |
| 生产分支 | `main` |
| Worker 名称 | `stone-dev-top`，与配置中的 name 一致。若已有同名服务，先确认它确实是预期目标 |
| 根目录 | 仓库根目录，留空或使用界面默认的 `/` |
| Node.js | 建议使用 24，可设置构建环境变量 `NODE_VERSION=24.15.0`，与本地验证环境一致 |
| 构建命令 | `npm run build` |
| 部署命令 | `npx wrangler deploy`。这条命令会真正发布 |
| 静态资源目录 | `./dist`，在 `wrangler.jsonc` 的 `assets.directory` 中配置 |
| 非生产分支 | 建议关闭其他分支的自动构建，避免旧版分支触发不相关的构建 |

Workers Builds 使用仓库中的 npm 锁文件和 Wrangler 依赖。保持平台自动安装依赖，包含开发依赖。不要将 GitHub 令牌、Cloudflare 令牌、账号密码或本地环境文件写进源码。若平台提示创建构建凭据，在 Cloudflare 控制台按目标账号和 Worker 授权。

## 3. 更新文章

按 [博客写作与上传说明](博客写作与上传说明.md) 在 `content/blog` 新建 Markdown 文件，图片放入 `public/blog-images`。先检查本地列表和正文，确认无草稿后再把文章与引用图片一起提交到生产分支。启用生产分支自动部署后，推送会触发构建。若使用独立写作分支，先审阅再合并到 `main`。无需提交 `dist`、依赖目录、缓存或源码 ZIP。

## 4. 发布后检查

先核对构建日志中的分支和提交，再打开 Cloudflare 显示的实际预览或生产地址。验证 `/`、`/sheets/`、`/links/`、`/donate/`、`/blog/` 和图片。文章链接采用 `/blog/文件名去掉扩展名/`，应可直接刷新。没有文章时显示「暂无文章」。未知路径应返回 HTTP 404。配置采用 `auto-trailing-slash` 处理目录路径，`404-page` 使用 `dist/404.html`。无需为所有路径添加首页重写。

如构建失败，先核对分支、项目根目录、Node 版本和依赖安装日志。若构建成功但找不到资源，核对 `dist` 下的文件名大小写。切换自定义域名是独立操作，本项目没有自动修改 DNS 或域名的脚本。

## 官方参考

[GitHub 集成](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/) · [Workers Builds 设置](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) · [静态资源](https://developers.cloudflare.com/workers/static-assets/) · [HTML 路径处理](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/)
