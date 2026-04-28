# AGENT.md

## 项目概览

这是一个面向 `Hermes Agent` 的中文静态文档站点，用于介绍安装、配置、学习和部署流程。项目由纯静态前端文件组成，适合部署到 Cloudflare Pages。

## 维护目标

- 保持站点可直接静态部署
- 保持内容准确，尤其是安装命令、链接地址和域名信息
- 避免提交任何敏感信息到 GitHub
- 修改页面时尽量保持原有结构与视觉风格一致

## 当前技术结构

- `index.html`：首页与站点入口
- `learn.html`：阅读/学习页面
- `roots.html`：章节目录
- `root-detail.html`：章节详情页
- `flashcard.html`：速查卡片页
- `progress.html`：学习进度页
- `css/minimal.css`：统一样式
- `js/siteConfig.js`：站点文案与配置
- `js/wordData.js`：内容数据
- `js/storage.js`：本地状态存储
- `sw.js`：Service Worker
- `manifest.json`：PWA 配置

## 部署说明

### Cloudflare Pages

- 这是纯静态站点，不需要构建步骤
- 输出目录应为仓库根目录
- 如果未来加入构建工具，再补充构建命令和输出目录

### 发布前需要检查

1. `index.html` 中的 canonical、Open Graph、Twitter Card 地址是否为正式域名
2. `manifest.json` 中的 `start_url` 是否符合最终部署路径
3. `sitemap.xml` 与 `robots.txt` 是否与正式域名一致
4. 所有外部链接是否仍然有效
5. Service Worker 缓存逻辑是否与资源更新策略一致

## 禁止提交到 GitHub 的内容

提交前务必排查并排除以下内容：

- `.env`、`.env.*`、`*.local`
- API key、token、secret、cookie、密码
- 个人编辑器配置和本地机器设置
- 系统垃圾文件，例如 `Thumbs.db`、`.DS_Store`
- 调试日志、临时文件、缓存文件
- 任何真实环境下的数据库连接串或第三方服务凭据
- 误导性的生产截图、导出文件、备份文件

## 建议新增的仓库级文件

- `.gitignore`：排除临时文件、环境文件、编辑器文件
- `LICENSE`：明确开源协议
- 可选的部署检查脚本或 GitHub Actions 工作流

## 修改原则

- 优先保持纯静态实现，避免不必要的框架化重构
- 若要改 SEO，优先同步更新 `README.md`、页面元标签和站点地图
- 若要改导航或页面结构，确保所有页面链接保持一致
- 新增内容时注意可访问性、移动端适配和离线体验

## 内容校验清单

每次较大改动后，建议检查：

- 页面是否仍能在静态服务器下正常打开
- 资源路径是否全部相对正确
- 浏览器控制台是否有报错
- PWA 是否仍可正常注册
- 站点信息是否与 README 保持一致

## 长期维护建议

如果后续要长期迭代，建议将站点信息集中到单一配置源，减少多文件重复修改造成的不一致。
