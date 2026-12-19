# 梯子优选（tiziplus.blog）V2.0 响应式与浏览器验收报告

- **验收工具**：`chrome-devtools` MCP + `vitepress preview`（`http://localhost:4174/`）
- **实测结果**：
  - `1440×900` 桌面端：首页背景 `rgb(248, 245, 240)`（`#F8F5F0`）、`.ap-hero` 与 2 个珍珠球体 / 12 个纵向品牌索引 / 12 个横向数据带正常渲染，`overflow: false`。
  - `/ranking/`：`contentWidth: 785px`，`overflow: false`。
  - `/brands/edge-node/`：`tables: 1`，`overflow: false`。
  - `500×844` 移动端：`overflow: false`，0 控制台报错。
