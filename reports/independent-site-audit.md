# tiziplus.blog 全站独立性只读审计报告（Phase 1）

- **审计时间**：2026-12-19
- **扫描范围**：`docs/` 共 **72** 篇 Markdown 页面（1 篇首页 + 71 篇内页）
- **对标参考站点**：`tizituijianrank.blog`（89 篇）、`vpnjichangrank.top`（99 篇）

## 一、核心结构性问题诊断

1. **主题目录与 URL 组织同质化**：当前 `recommend/`、`ranking/`、`brands/`、`clients/`、`knowledge/`、`troubleshooting/`、`compare/`、`guide/` 的目录骨架与 `tizituijianrank.blog`、`vpnjichangrank.top` 几乎完全一致，属于典型的「机场排行榜博客」信息架构，尚未形成「梯子选择研究与网络知识平台」的独立六大支柱体系。
2. **文章写作结构高度模板化**：内页普遍遵循「导语 + 固定品牌介绍（边缘节点/极连云/光年梯等）+ 分类拆解 + 常见误区 + FAQ」的同构写法，缺乏按研究型、技术型、决策型、教程型、品牌档案、年度报告区分的任务型写作结构。
3. **搜索意图冲突（Intra-site Intent Cannibalization）**：
   - `/annual/` 与 `/recommend/2026/`、`/recommend/2027/`：均围绕「2026/2027 年度梯子推荐」争夺相同决策意图
   - `/recommend/good/` 与 `/recommend/beginner/`、`/recommend/`：均围绕「好用梯子推荐」展开，角度区分不够锐利
   - `/ranking/value/` 与 `/ranking/budget/`：均围绕「性价比/便宜梯子」展开，存在搜索意图重叠
   - `/reviews/edge-node/` 与 `/brands/edge-node/`：两个页面同时做边缘节点深度评测与档案，存在明显的品牌评测意图冲突
   - `/compare/annual/`、`/compare/monthly/`、`/compare/traffic/`、`/compare/multiplier/`：四个对比子页与 `/compare/` 主页共享相似品牌矩阵与提问框架
4. **站内正文相似度（4-gram 汉语切分 Jaccard）**：最高相似度集中在同类对比与同品牌评测页（如 `/brands/edge-node/` 与 `/reviews/edge-node/`、`/ranking/value/` 与 `/ranking/budget/`），最高达 **10.8%**。

## 二、逐篇页面审计台账（72 篇）

| URL | 分类 | 主关键词 | 汉字数 | H2 数 | 含品牌介绍 | 含 FAQ | 站内最相似页（4-gram Jaccard） |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| `/ai/chatgpt/` | AI 网络 | ChatGPT 网络连接失败排查 | 7385 | 6 | 是 | 否 | `/ai/claude/` (3.1%) |
| `/ai/claude/` | AI 网络 | Claude 连接异常网络排查 | 6131 | 7 | 是 | 否 | `/ai/` (4.4%) |
| `/ai/codex/` | AI 网络 | Codex 网络环境与命令行终端代理配置（TUN vs 环境变量） | 7007 | 7 | 是 | 否 | `/ai/` (2.5%) |
| `/ai/gemini/` | AI 网络 | Gemini 访问受限原因分析 | 5507 | 8 | 是 | 否 | `/ai/` (3.4%) |
| `/ai/` | AI 网络 | AI 网络使用指南 | 6406 | 6 | 是 | 否 | `/ai/claude/` (4.4%) |
| `/annual/` | 年度行业观察 | 2026–2027 跨境网络服务年度行业观察报告（独立研究版） | 944 | 5 | 是 | 否 | `/recommend/2026/` (2.4%) |
| `/brands/dalaoyun/` | 品牌档案 | 大佬云（Dalaoyun）品牌档案 | 5361 | 1 | 否 | 否 | `/brands/liulianyun/` (2.9%) |
| `/brands/edge-node/` | 品牌档案 | 边缘节点（EdgeNova）品牌档案 | 5767 | 1 | 是 | 否 | `/brands/jilianyun/` (3.2%) |
| `/brands/guangnianti/` | 品牌档案 | 光年梯（Lightyear）品牌档案 | 5512 | 6 | 是 | 否 | `/brands/jilianyun/` (2.8%) |
| `/brands/huanqiuti/` | 品牌档案 | 环球梯（Huanqiuti）品牌档案 | 5514 | 8 | 否 | 否 | `/brands/liulianyun/` (3.5%) |
| `/brands/` | 机场品牌库 | 12 家机场品牌资料库 | 5835 | 5 | 是 | 否 | `/reviews/` (9.2%) |
| `/brands/jilianyun/` | 品牌档案 | 极连云（JilianCloud）品牌档案 | 5743 | 1 | 是 | 否 | `/brands/edge-node/` (3.2%) |
| `/brands/ke-xin-yun/` | 品牌档案 | 可信云（Kosing）品牌档案 | 5462 | 7 | 是 | 否 | `/ranking/airport/` (2.9%) |
| `/brands/kuaili/` | 品牌档案 | 快狸（KuaiLi）品牌档案 | 5243 | 7 | 是 | 否 | `/ranking/` (3.2%) |
| `/brands/liulianyun/` | 品牌档案 | 榴莲云（Liulianyun）品牌档案 | 5339 | 1 | 是 | 否 | `/brands/huanqiuti/` (3.5%) |
| `/brands/shandianshu/` | 品牌档案 | 闪电鼠（Shandianshu）品牌档案 | 5579 | 1 | 否 | 否 | `/brands/huanqiuti/` (3.5%) |
| `/brands/shenxing/` | 品牌档案 | 神行加速（Shenxing）品牌档案 | 5624 | 9 | 否 | 否 | `/brands/huanqiuti/` (3.4%) |
| `/brands/sujie/` | 品牌档案 | 速界（SpeedWorld）品牌档案 | 5442 | 1 | 是 | 否 | `/ranking/` (2.9%) |
| `/brands/yunjiexian/` | 品牌档案 | 云界线（Yunjiexian）品牌档案 | 5718 | 8 | 是 | 否 | `/brands/huanqiuti/` (3.0%) |
| `/clients/clash-verge/` | 网络使用实验室 | Clash Verge Rev（Mihomo 内核）使用实验室 | 419 | 4 | 否 | 否 | `/clients/` (0.4%) |
| `/clients/` | 客户端教程 | 客户端教程中心 | 7642 | 6 | 否 | 是 | `/knowledge/proxy/` (2.5%) |
| `/clients/openclash/` | 客户端教程 | OpenClash 路由器插件安装与 OpenWrt 旁路由配置指南 | 7029 | 8 | 否 | 是 | `/clients/` (1.5%) |
| `/clients/quantumult-x/` | 客户端教程 | Quantumult X（圈X）订阅导入与分流规则配置教程 | 6726 | 6 | 否 | 是 | `/clients/shadowrocket/` (2.5%) |
| `/clients/shadowrocket/` | 客户端教程 | Shadowrocket（小火箭）订阅导入与 iPhone 分流教程 | 8017 | 7 | 否 | 是 | `/clients/quantumult-x/` (2.5%) |
| `/clients/sing-box/` | 客户端教程 | sing-box 配置文件基础与现代统一内核使用说明 | 7964 | 7 | 否 | 是 | `/knowledge/proxy/` (1.7%) |
| `/clients/stash/` | 客户端教程 | Stash 客户端使用指南 | 6721 | 7 | 否 | 是 | `/clients/surge/` (2.1%) |
| `/clients/surge/` | 客户端教程 | Surge 使用指南 | 8023 | 7 | 是 | 是 | `/knowledge/proxy/` (2.3%) |
| `/clients/v2rayn/` | 客户端教程 | v2rayN 安装与多内核节点管理教程（Windows / Linux） | 6775 | 8 | 否 | 是 | `/clients/` (2.3%) |
| `/compare/annual/` | 套餐对比 | 年付套餐对比 | 7387 | 7 | 是 | 是 | `/guide/pricing/` (4.5%) |
| `/compare/` | 套餐对比 | 机场套餐对比中心 | 6951 | 7 | 是 | 是 | `/recommend/2026/` (5.9%) |
| `/compare/monthly/` | 套餐对比 | 月付套餐对比 | 6729 | 7 | 是 | 是 | `/ranking/` (5.4%) |
| `/compare/multiplier/` | 套餐经济学 | 套餐经济学 | 766 | 5 | 是 | 否 | `/annual/` (1.5%) |
| `/compare/traffic/` | 套餐对比 | 流量与永久不限时套餐对比 | 8099 | 8 | 是 | 是 | `/guide/pricing/` (4.6%) |
| `/dictionary/` | 梯子术语词典 | 梯子术语词典 | 8116 | 7 | 是 | 否 | `/ranking/high-speed/` (2.9%) |
| `/faq/` | 常见问题中心 | 常见问题中心（FAQ） | 8257 | 5 | 否 | 是 | `/troubleshooting/` (2.6%) |
| `/guide/beginner/` | 选购指南 | 新手选购梯子指南 | 8384 | 6 | 是 | 是 | `/recommend/good/` (4.3%) |
| `/guide/` | 选购指南 | 梯子选购指南总览 | 6851 | 7 | 是 | 是 | `/recommend/2026/` (5.8%) |
| `/guide/pricing/` | 选购指南 | 梯子价格与付款周期分析 | 6177 | 7 | 是 | 是 | `/recommend/2026/` (5.0%) |
| `/guide/refund/` | 选购指南 | 机场退款与售后规则指南 | 6695 | 6 | 是 | 是 | `/compare/monthly/` (3.4%) |
| `/guide/risk/` | 选购指南 | 梯子购买风险与避坑清单 | 7740 | 6 | 是 | 是 | `/guide/refund/` (3.4%) |
| `/guide/traffic/` | 选购指南 | 每月流量规划指南 | 6228 | 7 | 是 | 是 | `/reviews/` (5.0%) |
| `/knowledge/dns/` | 网络技术百科 | DNS 解析机制与代理防泄露研究 | 1113 | 4 | 否 | 否 | `/troubleshooting/dns/` (1.4%) |
| `/knowledge/` | 网络科普 | 网络科普百科 | 8163 | 7 | 否 | 是 | `/dictionary/` (2.6%) |
| `/knowledge/ip/` | 网络科普 | IPv4/IPv6 与住宅 IP、机房 IP 区别 | 7666 | 6 | 否 | 是 | `/ai/chatgpt/` (1.7%) |
| `/knowledge/line/` | 网络科普 | 跨境线路架构科普 | 8070 | 9 | 否 | 是 | `/knowledge/` (2.3%) |
| `/knowledge/network-performance/` | 网络科普 | 网络延迟、抖动、丢包与 MTU 解析 | 6494 | 6 | 否 | 是 | `/knowledge/` (1.4%) |
| `/knowledge/protocol/` | 网络科普 | 代理传输协议解析 | 8493 | 8 | 否 | 是 | `/knowledge/` (2.1%) |
| `/knowledge/proxy/` | 网络科普 | 代理工作原理与传统 VPN 区别 | 6741 | 8 | 否 | 是 | `/clients/` (2.5%) |
| `/ranking/airport/` | 梯子排行榜 | 机场品牌排行榜 | 6231 | 6 | 是 | 是 | `/recommend/2026/` (6.8%) |
| `/ranking/budget/` | 梯子选择研究 | 2026 低门槛梯子与轻量年付小包分析（¥15–¥99 区间） | 173 | 3 | 是 | 否 | `/compare/multiplier/` (0.9%) |
| `/ranking/high-speed/` | 梯子排行榜 | 高速梯子排行榜 | 7720 | 8 | 是 | 是 | `/recommend/2026/` (6.0%) |
| `/ranking/` | 梯子排行榜 | 梯子优选综合排行榜 | 5868 | 5 | 是 | 否 | `/reviews/` (10.8%) |
| `/ranking/stable/` | 梯子排行榜 | 稳定梯子排行榜 | 5726 | 6 | 是 | 否 | `/reviews/` (7.4%) |
| `/ranking/value/` | 梯子排行榜 | 性价比梯子排行榜 | 6500 | 6 | 是 | 是 | `/ranking/` (5.4%) |
| `/recommend/2026/` | 年度支柱 | 2026梯子推荐榜 | 6548 | 6 | 是 | 是 | `/ranking/` (8.1%) |
| `/recommend/2027/` | 年度支柱 | 2027梯子推荐榜 | 10640 | 6 | 是 | 是 | `/recommend/2026/` (5.0%) |
| `/recommend/beginner/` | 梯子选择研究 | 初次选择梯子研究 | 1031 | 5 | 是 | 否 | `/annual/` (1.4%) |
| `/recommend/good/` | 梯子推荐 | 好用的梯子推荐 | 5453 | 5 | 是 | 否 | `/recommend/` (6.3%) |
| `/recommend/` | 梯子推荐 | 梯子推荐中心 | 6382 | 6 | 是 | 否 | `/reviews/` (8.9%) |
| `/recommend/long-term/` | 梯子推荐 | 长期使用梯子参考 | 6828 | 6 | 是 | 是 | `/guide/pricing/` (4.3%) |
| `/reviews/brand-comparison/` | 品牌评测 | 主流机场品牌横向评测 | 8729 | 6 | 是 | 是 | `/compare/` (5.6%) |
| `/reviews/edge-node/` | 服务与品牌识别 | 边缘节点（EdgeNova）套餐梯度与优惠规则专题拆解 | 320 | 3 | 是 | 否 | `/brands/edge-node/` (0.6%) |
| `/reviews/` | 品牌评测 | 品牌评测专栏 | 6041 | 4 | 是 | 否 | `/ranking/` (10.8%) |
| `/tools/` | 套餐计算工具 | 套餐计算工具中心 | 6330 | 6 | 否 | 是 | `/compare/` (1.6%) |
| `/troubleshooting/dns/` | 故障排查 | DNS 解析异常与泄漏排查 | 5588 | 7 | 是 | 否 | `/knowledge/proxy/` (2.1%) |
| `/troubleshooting/` | 故障排查 | 故障排查中心 | 5967 | 7 | 是 | 否 | `/troubleshooting/timeout/` (3.0%) |
| `/troubleshooting/slow/` | 故障排查 | 晚高峰连接缓慢与视频缓冲排查 | 6112 | 7 | 是 | 否 | `/guide/beginner/` (2.8%) |
| `/troubleshooting/subscription/` | 故障排查 | 订阅更新失败或节点没有变化怎么办？常见报错解决 | 5940 | 9 | 是 | 否 | `/troubleshooting/` (2.8%) |
| `/troubleshooting/timeout/` | 故障排查 | 所有节点超时（Timeout）应该如何排查？六步自检清单 | 7184 | 7 | 是 | 否 | `/troubleshooting/` (3.0%) |
| `/troubleshooting/tun/` | 故障排查 | TUN 虚拟网卡无法启动与系统代理冲突处理指南 | 5752 | 7 | 是 | 否 | `/troubleshooting/` (2.2%) |
| `/updates/` | 品牌资料更新日志 | 品牌资料更新日志 | 5588 | 5 | 是 | 否 | `/reviews/` (10.8%) |
