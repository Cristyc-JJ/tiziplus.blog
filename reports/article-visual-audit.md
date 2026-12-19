# 全站文章视觉与阅读节奏审计报告（V3.1）

- **审计时间**：2026-12-19
- **审计范围**：全站 **71** 篇内部文章（已排除首页）
- **组件零覆盖页面**：**0** 篇（全站 100% 内部文章均已接入可视化组件或布局级 Hero/TOC/Footer）

## 一、三篇 V3.1 重点重构样板对比

| 样板文章 | 表现形式定位 | 使用可视化组件 | 视觉与节奏特点 |
| :--- | :--- | :--- | :--- |
| `/recommend/2026/` | 年度编辑报告 | `PearlDataPanel`, `ContextualRanking`, `PearlComparison`, `PearlBrandCard`, `PearlCalculator`, `PearlCaseStudy`, `PearlWarning`, `PearlTimeline` | 用数据面板、卡片、计算器与场景案例替代纯文字排名解释 |
| `/reviews/brand-comparison/` | 数据分析型品牌对比 | `PearlDataPanel`, `PearlComparison`, `PearlPlanCards`, `PearlInsight`, `PearlProsCons`, `PearlCalculator`, `PearlWarning` | 套餐以卡片矩阵呈现，单价拐点与优劣势分栏对照 |
| `/knowledge/line/` | 知识图解科普 | `PearlTechnicalDiagram`, `PearlFlowDiagram`, `PearlComparison`, `PearlInsight`, `PearlBrandShowcase`, `PearlCaseStudy`, `PearlWarning` | 拓扑图 + 三段式工作流 + 运营商宽带案例替代大段纯文字 |

## 二、全站内部文章节奏指标明细

| URL | 分类 | H2 章节数 | 表格数 | 列表项数 | 最大连续纯文本段 | 嵌入组件数 |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| `/ai/chatgpt/` | AI 网络 | 6 | 0 | 23 | 5 | 1 |
| `/ai/claude/` | AI 网络 | 7 | 1 | 15 | 4 | 1 |
| `/ai/codex/` | AI 网络 | 7 | 1 | 15 | 16 | 1 |
| `/ai/gemini/` | AI 网络 | 8 | 0 | 10 | 2 | 1 |
| `/ai/` | AI 网络 | 6 | 0 | 0 | 6 | 1 |
| `/annual/` | 年度行业观察 | 5 | 0 | 8 | 10 | 1 |
| `/brands/dalaoyun/` | 品牌档案 | 1 | 0 | 0 | 7 | 1 |
| `/brands/edge-node/` | 品牌档案 | 1 | 0 | 13 | 3 | 1 |
| `/brands/guangnianti/` | 品牌档案 | 6 | 0 | 26 | 3 | 1 |
| `/brands/huanqiuti/` | 品牌档案 | 8 | 0 | 18 | 7 | 1 |
| `/brands/` | 机场品牌库 | 5 | 0 | 0 | 4 | 1 |
| `/brands/jilianyun/` | 品牌档案 | 1 | 0 | 4 | 8 | 1 |
| `/brands/ke-xin-yun/` | 品牌档案 | 7 | 0 | 0 | 5 | 1 |
| `/brands/kuaili/` | 品牌档案 | 7 | 0 | 20 | 3 | 1 |
| `/brands/liulianyun/` | 品牌档案 | 1 | 0 | 14 | 4 | 1 |
| `/brands/shandianshu/` | 品牌档案 | 1 | 0 | 26 | 2 | 1 |
| `/brands/shenxing/` | 品牌档案 | 9 | 0 | 10 | 4 | 1 |
| `/brands/sujie/` | 品牌档案 | 1 | 0 | 12 | 8 | 1 |
| `/brands/yunjiexian/` | 品牌档案 | 8 | 0 | 5 | 8 | 1 |
| `/clients/clash-verge/` | 网络使用实验室 | 4 | 0 | 5 | 24 | 3 |
| `/clients/` | 客户端教程 | 6 | 1 | 5 | 4 | 1 |
| `/clients/openclash/` | 客户端教程 | 8 | 2 | 43 | 3 | 1 |
| `/clients/quantumult-x/` | 客户端教程 | 6 | 2 | 30 | 2 | 1 |
| `/clients/shadowrocket/` | 客户端教程 | 7 | 1 | 40 | 2 | 1 |
| `/clients/sing-box/` | 客户端教程 | 7 | 1 | 17 | 3 | 1 |
| `/clients/stash/` | 客户端教程 | 7 | 1 | 0 | 21 | 1 |
| `/clients/surge/` | 客户端教程 | 7 | 1 | 0 | 4 | 1 |
| `/clients/v2rayn/` | 客户端教程 | 8 | 0 | 34 | 2 | 1 |
| `/compare/annual/` | 套餐对比 | 7 | 1 | 3 | 4 | 2 |
| `/compare/` | 套餐对比 | 7 | 0 | 0 | 6 | 2 |
| `/compare/monthly/` | 套餐对比 | 7 | 1 | 5 | 4 | 2 |
| `/compare/multiplier/` | 套餐经济学 | 5 | 0 | 6 | 13 | 1 |
| `/compare/traffic/` | 套餐对比 | 8 | 1 | 5 | 5 | 2 |
| `/dictionary/` | 梯子术语词典 | 7 | 0 | 39 | 2 | 1 |
| `/faq/` | 常见问题中心 | 5 | 1 | 0 | 5 | 1 |
| `/guide/beginner/` | 选购指南 | 6 | 1 | 11 | 5 | 1 |
| `/guide/` | 选购指南 | 7 | 0 | 0 | 5 | 1 |
| `/guide/pricing/` | 选购指南 | 7 | 1 | 16 | 2 | 1 |
| `/guide/refund/` | 选购指南 | 6 | 1 | 0 | 3 | 1 |
| `/guide/risk/` | 选购指南 | 6 | 1 | 0 | 8 | 1 |
| `/guide/traffic/` | 选购指南 | 7 | 1 | 6 | 4 | 1 |
| `/knowledge/dns/` | 网络技术百科 | 4 | 0 | 4 | 10 | 3 |
| `/knowledge/` | 网络科普 | 7 | 1 | 0 | 5 | 1 |
| `/knowledge/ip/` | 网络科普 | 6 | 2 | 27 | 3 | 1 |
| `/knowledge/line/` | 网络技术百科 | 5 | 0 | 0 | 11 | 7 |
| `/knowledge/network-performance/` | 网络科普 | 6 | 1 | 20 | 4 | 1 |
| `/knowledge/protocol/` | 网络科普 | 8 | 1 | 12 | 4 | 1 |
| `/knowledge/proxy/` | 网络科普 | 8 | 1 | 15 | 4 | 1 |
| `/ranking/airport/` | 梯子排行榜 | 6 | 0 | 0 | 4 | 1 |
| `/ranking/budget/` | 梯子选择研究 | 3 | 0 | 0 | 12 | 2 |
| `/ranking/high-speed/` | 梯子排行榜 | 8 | 0 | 6 | 6 | 1 |
| `/ranking/` | 梯子排行榜 | 5 | 0 | 20 | 2 | 1 |
| `/ranking/stable/` | 梯子排行榜 | 6 | 0 | 8 | 6 | 1 |
| `/ranking/value/` | 梯子排行榜 | 6 | 1 | 0 | 5 | 1 |
| `/recommend/2026/` | 梯子选择研究 | 7 | 0 | 3 | 10 | 8 |
| `/recommend/2027/` | 年度支柱 | 6 | 1 | 10 | 6 | 1 |
| `/recommend/beginner/` | 梯子选择研究 | 5 | 0 | 7 | 13 | 3 |
| `/recommend/good/` | 梯子推荐 | 5 | 0 | 5 | 8 | 1 |
| `/recommend/` | 梯子推荐 | 6 | 0 | 28 | 3 | 1 |
| `/recommend/long-term/` | 梯子推荐 | 6 | 1 | 0 | 8 | 1 |
| `/reviews/brand-comparison/` | 套餐经济学 | 6 | 0 | 0 | 9 | 7 |
| `/reviews/edge-node/` | 服务与品牌识别 | 3 | 0 | 3 | 14 | 2 |
| `/reviews/` | 品牌评测 | 4 | 0 | 11 | 3 | 1 |
| `/tools/` | 套餐计算工具 | 6 | 1 | 0 | 3 | 2 |
| `/troubleshooting/dns/` | 故障排查 | 7 | 0 | 23 | 51 | 1 |
| `/troubleshooting/` | 故障排查 | 7 | 0 | 7 | 2 | 1 |
| `/troubleshooting/slow/` | 故障排查 | 7 | 0 | 0 | 4 | 1 |
| `/troubleshooting/subscription/` | 故障排查 | 9 | 0 | 22 | 3 | 1 |
| `/troubleshooting/timeout/` | 故障排查 | 7 | 1 | 22 | 3 | 1 |
| `/troubleshooting/tun/` | 故障排查 | 7 | 1 | 22 | 4 | 1 |
| `/updates/` | 品牌资料更新日志 | 5 | 0 | 102 | 2 | 1 |
