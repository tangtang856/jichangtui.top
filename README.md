# 机场节点知识库 (`jichangtui.top`) — 纯 HTML + 原生 CSS 静态站

无任何构建器、无 `node_modules`、无重型前端框架或外部组件库，纯 HTML + 原生 CSS + 极轻量原生 JS，确保本地双击（`file://`）与上线部署均能秒开加载并正常跳转。

## 核心特点

- **严格相对路径**：全站所有 CSS（`css/style.css` / `../css/style.css`）、JS（`js/site.js` / `../js/site.js`）、图片（`images/...` / `../images/...`）及站内跳转链接均使用标准相对路径，绝不使用 `/` 开头的根绝对路径。
- **双击即用（`file://` 友好）**：直接双击根目录 `index.html` 即可完整浏览全站、使用站内搜索与排行榜筛选。
- **完整 SEO & GEO 配置**：每页独立 `title` / `description`、`https://jichangtui.top` canonical URL、Open Graph、JSON-LD 结构化数据、`robots.txt` 与 `sitemap.xml`。

## 页面路径清单

| 栏目 / 页面 | 相对路径 |
| :--- | :--- |
| 首页 | `index.html` |
| 机场推荐 | `tuijian/index.html`、`tuijian/2026-jichang-tuijian-guide.html`、`tuijian/high-value-jichang-tuijian.html` |
| 机场排行 | `paihang/index.html` |
| 机场测评 | `ceping/index.html`、`ceping/yinxingren-review.html`、`ceping/breezenet-review.html`、`ceping/dalaoyun-review.html`、`ceping/feimaoyun-review.html` |
| 知识库 | `zhishiku/index.html` 及 4 篇主题词条 |
| 使用教程 | `jiaocheng/index.html` 及 2 篇桌面/移动端教程 |
| 博客文章 | `blog/index.html`、`blog/page-2.html` 及 4 篇文章 |
| 站内搜索 | `search/index.html`（离线索引 `js/search-data.js`） |
| 关于 / 联系 / 隐私 | `about/index.html`、`contact/index.html`、`privacy/index.html` |
| 404 页面 | `404.html` |
| 新文章模板 | `templates/article-template.html` |

## 部署方式

直接将整个文件夹上传至任意静态托管平台（Cloudflare Pages、GitHub Pages、Vercel、Netlify、OSS 或 Nginx 服务器），无需任何构建命令（构建命令留空、输出目录设为 `.`），绑定域名 `jichangtui.top` 即可上线。
