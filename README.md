# Hermes Agent 安装配置指南

一个面向 `Hermes Agent` 的中文静态文档站点，主要用于介绍安装、配置、学习与部署流程。项目是纯前端静态站点，适合直接部署到 **Cloudflare Pages**，也可发布到 GitHub Pages 或其他静态托管平台。

## 项目定位

本仓库提供一个可直接上线的静态文档站点，包含：

- 首页总览与快速开始
- 章节目录与详情页
- 速查卡片与学习进度页
- PWA 离线能力
- 基础 SEO 配置

## 技术栈

- 原生 HTML / CSS / JavaScript
- 静态资源直出，无需后端
- Service Worker 离线缓存
- 适合静态托管平台

## 目录结构

```text
.
├── index.html
├── learn.html
├── roots.html
├── root-detail.html
├── flashcard.html
├── progress.html
├── manifest.json
├── robots.txt
├── sitemap.xml
├── sw.js
├── css/
│   └── minimal.css
└── js/
    ├── siteConfig.js
    ├── storage.js
    └── wordData.js
```

## 本地预览

任意静态服务器都可以直接打开。

### 方式一：VS Code Live Server

安装 Live Server 扩展后，右键 `index.html` 选择打开。

### 方式二：Python

```bash
python -m http.server 8080
```

然后访问：

```text
http://localhost:8080
```

### 方式三：Node.js

```bash
npx serve .
```

## Cloudflare Pages 部署

这是一个纯静态站点，因此 Cloudflare Pages 是很合适的部署方式。

### 推荐配置

- **Framework preset**：None
- **Build command**：留空
- **Build output directory**：仓库根目录 `/`

### 部署步骤

1. 将项目推送到 GitHub 仓库
2. 在 Cloudflare Pages 中连接该仓库
3. 选择默认分支作为生产分支
4. 确认输出目录为仓库根目录
5. 部署完成后绑定自定义域名（如需要）

### 发布前需要检查的内容

- `index.html` 中的 canonical、Open Graph、Twitter Card 地址是否替换为正式域名
- `manifest.json` 中的 `start_url` 是否符合最终站点路径
- `sitemap.xml` 与 `robots.txt` 是否与正式域名一致
- 外链地址是否都可访问
- Service Worker 缓存策略是否符合发布节奏

## 不要推送到 GitHub 的文件

推送前请确认仓库中没有以下敏感或无关文件：

- `.env`、`.env.*`、`*.local`
- API key、token、secret、cookie、密码
- 真实环境配置文件和数据库连接串
- 个人编辑器配置，例如 `.vscode/` 中的本地设置
- 系统垃圾文件，例如 `.DS_Store`、`Thumbs.db`
- 日志、缓存、临时文件
- 任何包含私密信息的截图、导出文件、备份文件

如果后续新增构建流程，还应继续排除构建产物和临时中间文件。

## 建议的仓库基础文件

- `.gitignore`：排除环境文件、编辑器文件、系统垃圾文件
- `LICENSE`：明确项目许可协议
- `AGENT.md`：记录后续维护与协作约定

## 后续改进建议

- 将站点域名、SEO 元信息替换为正式发布地址
- 为发布流程补充 GitHub Actions 或预览检查
- 增加更严格的资源更新策略和版本标记
- 如需长期维护，可把站点配置集中到单一数据源

## 许可证

如需开源，请补充适合你的许可证文件，例如 MIT、Apache-2.0 或 CC BY 4.0。
