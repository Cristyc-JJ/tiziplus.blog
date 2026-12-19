# 梯子优选（tiziplus.blog）多视口与移动端审计报告

- **验收工具**：`chrome-devtools` MCP + `vitepress preview`（`http://localhost:4174/`）
- **实测结果**：
  - `1440×900` 桌面端：首页 `/` 与 `/recommend/2026/` 均 `overflow: false`，4D 立体玻璃装置（`.lg-hero-4d` + 3 张悬浮卡）正常渲染，正文列宽 `765px`，侧栏推广卡 `promoFitsAside: true`。
  - `500×844` 移动端：`overflow: false`，抽屉式导航与单栏布局正常，0 控制台报错。
