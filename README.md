# 许婉仪 · 电商视觉设计作品集

> 详情页设计 / AIGC 场景生成 / 线下物料 / 主图 Banner

一个无构建、无外部依赖的单页作品集：纯 HTML + 内联 CSS/JS，字体与作品图全部本地化，克隆后双击 `index.html` 即可离线查看。

**在线访问：<https://xuwanyi-portfolio.pages.dev>**

## 本地查看

- 直接双击 `index.html`；或 `python -m http.server 8000` 后访问 `http://localhost:8000`
- GitHub Pages：仓库 Settings → Pages → Source 选 `main` 分支根目录即可（已带 `.nojekyll`）

## 部署

- **Cloudflare Pages（GitHub 集成，与 `tie-lei-design-portfolio` 同一方式）**
  - 仓库：`JD5645/xuwanyi-portfolio`，生产分支 `main`
  - Build command：`node build.mjs`，Output directory：`dist`
  - 推送 `main` 即自动构建上线：<https://xuwanyi-portfolio.pages.dev>
- 本地复现产物：`node build.mjs` 后查看 `dist/`

## 内容结构

| 区块 | 内容 |
| --- | --- |
| Hero | 姓名与身份 + 精选作品（AIGC 人物融合浴缸场景 / 椅子客厅场景） |
| 01 关于我 | 工作经历（2024–2026）与能力矩阵 |
| 02 详情页设计 | 古伦比亚三角扇形浴缸 / 浪鲸独立式浴缸 / 卡得利平移储物床 |
| 03 AIGC 设计 | 白底图延展场景 / 人物融合 / 小红书海报 / 瀑布浴缸效果演绎 |
| 04 线下物料 | 易拉宝 / 品牌海报 / 开业海报 / 灯箱软膜 |
| 05 主图 Banner | 618、年货节、母亲节首页、水槽与智能马桶主图 |
| 联系 | 电话 / 邮箱（点击复制） |

## 交互

- **滚动揭示**：IntersectionObserver 驱动的轻量入场，同排按列错峰，只播一次
- **详情长图**：左右两栏各自独立滚动，带进度百分比与「放大」按钮
- **灯箱**：点击作品放大，`←` / `→` 切换全部 38 项，`Esc` 关闭，关闭后焦点归还
- **移动端**：汉堡菜单；无 JS 或 `prefers-reduced-motion` 下内容全部直接可见

## 目录

```
index.html            单文件页面（HTML + 内联 CSS/JS，约 79KB）
build.mjs             Cloudflare Pages 构建脚本（复制到 dist/）
package.json          npm run build -> node build.mjs
_headers              静态资源缓存头（Pages 读取）
assets/
  avatar.png
  slices/             作品图 36 张（6 张详情页超长图为 1230×21000~30000px 的 JPEG）
  fonts/              Nunito / Noto Sans SC 本地 woff2 子集 + fonts.css
.nojekyll
```

## 说明

- 页面由许婉仪作品集原站 1:1 本地化而来，并做了首屏视觉锚点、层级梯度、滚动揭示、灯箱键盘操作与缩略图对齐等优化。
- 全部文案、图片与作品版权归许婉仪所有，仅供作品展示。
- 仓库体积约 86MB。六张详情页超长图以 JPEG（quality 92、4:4:4）存储，合计约 29.6MB，较原始 PNG（135MB）缩小 4.6 倍，并满足 Cloudflare Pages 单文件 25MiB 上限；原始 PNG 保留在仓库历史提交 `267619b` 中。
