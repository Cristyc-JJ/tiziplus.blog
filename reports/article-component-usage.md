# 全站文章可视化组件使用清单（V3.1）

- **审计时间**：2026-12-19
- **说明**：除下表正文内嵌组件外，所有 71 篇内部文章均通过 `Layout.vue` 自动装配 `PearlArticleHero`、`PearlArticleMeta`、`PearlArticleTOC`、`PearlAnswerFirst` 与 `PearlArticleFooter`。

## 一、各组件全站调用频次统计

| 组件名称 | 调用总次数 |
| :--- | :---: |
| `PearlBrandCard` | 3 |
| `PearlPlanCards` | 2 |
| `PearlComparison` | 6 |
| `PearlDataPanel` | 3 |
| `PearlInsight` | 3 |
| `PearlProsCons` | 2 |
| `PearlTechnicalDiagram` | 2 |
| `PearlFlowDiagram` | 7 |
| `PearlCaseStudy` | 4 |
| `PearlStepGuide` | 1 |
| `PearlWarning` | 3 |
| `PearlCalculator` | 5 |
| `PearlTimeline` | 2 |
| `PearlBrandShowcase` | 27 |
| `PearlKnowledgePanel` | 2 |
| `PearlComparisonTable` | 6 |
| `PearlWarningPanel` | 3 |
| `ContextualRanking` | 10 |
| `BrandProfile` | 12 |
| `CompareMatrix` | 4 |
| `CostCalculator` | 3 |

## 二、逐篇组件分布明细

| URL | 分类 | 正文内嵌组件 |
| :--- | :--- | :--- |
| `/ai/chatgpt/` | AI 网络 | PearlBrandShowcase(1) |
| `/ai/claude/` | AI 网络 | PearlBrandShowcase(1) |
| `/ai/codex/` | AI 网络 | PearlBrandShowcase(1) |
| `/ai/gemini/` | AI 网络 | PearlBrandShowcase(1) |
| `/ai/` | AI 网络 | PearlBrandShowcase(1) |
| `/annual/` | 年度行业观察 | PearlComparisonTable(1) |
| `/brands/dalaoyun/` | 品牌档案 | BrandProfile(1) |
| `/brands/edge-node/` | 品牌档案 | BrandProfile(1) |
| `/brands/guangnianti/` | 品牌档案 | BrandProfile(1) |
| `/brands/huanqiuti/` | 品牌档案 | BrandProfile(1) |
| `/brands/` | 机场品牌库 | PearlComparison(1) |
| `/brands/jilianyun/` | 品牌档案 | BrandProfile(1) |
| `/brands/ke-xin-yun/` | 品牌档案 | BrandProfile(1) |
| `/brands/kuaili/` | 品牌档案 | BrandProfile(1) |
| `/brands/liulianyun/` | 品牌档案 | BrandProfile(1) |
| `/brands/shandianshu/` | 品牌档案 | BrandProfile(1) |
| `/brands/shenxing/` | 品牌档案 | BrandProfile(1) |
| `/brands/sujie/` | 品牌档案 | BrandProfile(1) |
| `/brands/yunjiexian/` | 品牌档案 | BrandProfile(1) |
| `/clients/clash-verge/` | 网络使用实验室 | PearlStepGuide(1), PearlBrandShowcase(1), PearlWarningPanel(1) |
| `/clients/` | 客户端教程 | PearlBrandShowcase(1) |
| `/clients/openclash/` | 客户端教程 | PearlBrandShowcase(1) |
| `/clients/quantumult-x/` | 客户端教程 | PearlBrandShowcase(1) |
| `/clients/shadowrocket/` | 客户端教程 | PearlBrandShowcase(1) |
| `/clients/sing-box/` | 客户端教程 | PearlBrandShowcase(1) |
| `/clients/stash/` | 客户端教程 | PearlBrandShowcase(1) |
| `/clients/surge/` | 客户端教程 | PearlBrandShowcase(1) |
| `/clients/v2rayn/` | 客户端教程 | PearlBrandShowcase(1) |
| `/compare/annual/` | 套餐对比 | PearlCalculator(1), CompareMatrix(1) |
| `/compare/` | 套餐对比 | CompareMatrix(1), CostCalculator(1) |
| `/compare/monthly/` | 套餐对比 | PearlCalculator(1), CompareMatrix(1) |
| `/compare/multiplier/` | 套餐经济学 | PearlComparisonTable(1) |
| `/compare/traffic/` | 套餐对比 | PearlCalculator(1), CostCalculator(1) |
| `/dictionary/` | 梯子术语词典 | PearlDataPanel(1) |
| `/faq/` | 常见问题中心 | PearlInsight(1) |
| `/guide/beginner/` | 选购指南 | PearlBrandShowcase(1) |
| `/guide/` | 选购指南 | PearlBrandShowcase(1) |
| `/guide/pricing/` | 选购指南 | PearlBrandShowcase(1) |
| `/guide/refund/` | 选购指南 | PearlBrandShowcase(1) |
| `/guide/risk/` | 选购指南 | PearlBrandShowcase(1) |
| `/guide/traffic/` | 选购指南 | PearlBrandShowcase(1) |
| `/knowledge/dns/` | 网络技术百科 | PearlTechnicalDiagram(1), PearlKnowledgePanel(1), PearlComparisonTable(1) |
| `/knowledge/` | 网络科普 | PearlBrandShowcase(1) |
| `/knowledge/ip/` | 网络科普 | PearlBrandShowcase(1) |
| `/knowledge/line/` | 网络技术百科 | PearlComparison(1), PearlInsight(1), PearlTechnicalDiagram(1), PearlFlowDiagram(1), PearlCaseStudy(2), PearlWarning(1), PearlBrandShowcase(1) |
| `/knowledge/network-performance/` | 网络科普 | PearlBrandShowcase(1) |
| `/knowledge/protocol/` | 网络科普 | PearlBrandShowcase(1) |
| `/knowledge/proxy/` | 网络科普 | PearlBrandShowcase(1) |
| `/ranking/airport/` | 梯子排行榜 | ContextualRanking(1) |
| `/ranking/budget/` | 梯子选择研究 | PearlComparisonTable(1), PearlWarningPanel(1) |
| `/ranking/high-speed/` | 梯子排行榜 | ContextualRanking(1) |
| `/ranking/` | 梯子排行榜 | ContextualRanking(1) |
| `/ranking/stable/` | 梯子排行榜 | ContextualRanking(1) |
| `/ranking/value/` | 梯子排行榜 | ContextualRanking(1) |
| `/recommend/2026/` | 梯子选择研究 | PearlBrandCard(3), PearlComparison(1), PearlDataPanel(1), PearlCaseStudy(2), PearlWarning(1), PearlCalculator(1), PearlTimeline(1), ContextualRanking(1) |
| `/recommend/2027/` | 年度支柱 | ContextualRanking(1) |
| `/recommend/beginner/` | 梯子选择研究 | PearlKnowledgePanel(1), PearlComparisonTable(1), PearlWarningPanel(1) |
| `/recommend/good/` | 梯子推荐 | ContextualRanking(1) |
| `/recommend/` | 梯子推荐 | ContextualRanking(1) |
| `/recommend/long-term/` | 梯子推荐 | ContextualRanking(1) |
| `/reviews/brand-comparison/` | 套餐经济学 | PearlPlanCards(2), PearlComparison(2), PearlDataPanel(1), PearlInsight(1), PearlProsCons(2), PearlWarning(1), PearlCalculator(1) |
| `/reviews/edge-node/` | 服务与品牌识别 | PearlBrandShowcase(1), PearlComparisonTable(1) |
| `/reviews/` | 品牌评测 | PearlComparison(1) |
| `/tools/` | 套餐计算工具 | CompareMatrix(1), CostCalculator(1) |
| `/troubleshooting/dns/` | 故障排查 | PearlFlowDiagram(1) |
| `/troubleshooting/` | 故障排查 | PearlFlowDiagram(1) |
| `/troubleshooting/slow/` | 故障排查 | PearlFlowDiagram(1) |
| `/troubleshooting/subscription/` | 故障排查 | PearlFlowDiagram(1) |
| `/troubleshooting/timeout/` | 故障排查 | PearlFlowDiagram(1) |
| `/troubleshooting/tun/` | 故障排查 | PearlFlowDiagram(1) |
| `/updates/` | 品牌资料更新日志 | PearlTimeline(1) |
