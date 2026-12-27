# Stone 个人网站

基于 [nocpiun/nocp.space](https://github.com/nocpiun/nocp.space) 的独立 React + Vite 静态站点。保留原模板的 MIT LICENSE 和 NriotHrreion 版权。页面和图片来自 stone-dev.top，头像由 Stone 提供。Google Sans Code 字体许可见 public/fonts。

[博客写作与上传说明](博客写作与上传说明.md) · [Cloudflare Workers 部署说明](Cloudflare%20Workers%20部署说明.md)

## 本机预览和开发

使用 Node.js 22.12 以上版本，已在 Node 24 测试。Windows 可双击 preview.cmd，首次使用源码包时自动安装依赖并构建，之后展示已有 dist。原目录已经安装依赖。修改后请用 npm run dev 实时预览，或先 npm run build 再启动预览。

- npm ci 安装锁定版本的依赖
- npm run dev 启动开发服务器
- npm run build 生成 dist 下的静态网页
- npm run preview -- --host 127.0.0.1 --port 4287 查看构建结果

网站从域名根路径提供服务。直接双击 index.html 无法加载模块。

## 编辑位置

- profile.ts 管理联系信息、社交链接与 Apple Music 歌单。头像和打赏图在 public/static。
- app/banner.tsx 管理主页介绍。app/tech-stacks.tsx 管理技术栈标题、介绍和背景图。
- data/info 管理友链和项目排除名单。data/info/interests.json 管理模板原精选项目位置的三项兴趣。编辑 name 和 description，图片放入 public/static 后将 image 填为 /static/文件名。
- app/globals.css 与 components 管理主题、导航、页脚和动效。

## 迁移范围

包含首页、歌单、友链、打赏和博客五页。独立博客页位于 app/blog/page.tsx，从 content/blog 读取本地 Markdown。具体步骤见《博客写作与上传说明.md》。原站 Gitalk 仓库接口返回 404，留言和交换友链改用邮件，未迁移账户和留言数据库。歌单页嵌入用户提供的 Apple Music 官方播放器，保留同一歌单的外链。页面不主动触发播放。原站页脚源码仓库无法公开访问，页脚标明模板来源。

使用上游模板中已通过 ZIP 条目 CRC 校验的首页、导航、页脚、布局、按钮、动效、主题样式、字体和技术栈 SVG 等源码与素材。移除不需要的服务端、作者内容和分析脚本。没有发布或连接生产后台。

## 首页项目列表

浏览器访问首页时根据 profile.ts 的 githubAccount 读取 GitHub 公开仓库，无需令牌。列表从最近推送的 100 个仓库里挑选 6 个，跳过 Fork、已归档、禁用仓库及 data/info/excluded-repos.json 列出的仓库。排除名单按完整仓库名匹配，不区分大小写，在实时请求和缓存读取时都生效。公开项目会显示仓库名、简介（如有）和推送日期。完整仓库列表可以通过「查看全部」打开。

每个浏览器按账号缓存一小时，过期后再次打开首页会尝试更新。网络中断或接口限流时，最多使用七天内的缓存并提示用户。没有缓存时仍提供 GitHub 链接。数量可以在 lib/github-projects.ts 中调整。
