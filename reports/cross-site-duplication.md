# 跨站内容与结构查重报告（Cross-Site Duplication Audit）

- **审计时间**：2026-12-19
- **当前站点**：`tiziplus.blog`（72 篇）
- **对比工程 A**：`C:\Users\Administrator\Desktop\tizituijianrank.blog\docs`（89 篇）
- **对比工程 B**：`C:\Users\Administrator\Desktop\vpnjichangrank.top\docs`（99 篇）

## 一、URL 与栏目结构重叠度

- 与 `tizituijianrank.blog` 完全相同 URL 路径数：**45 / 71**
- 与 `vpnjichangrank.top` 完全相同 URL 路径数：**29 / 71**
- **结论**：虽然正文文字经过重写（4-gram 字面重合率大多在 5%–15% 之间），但**栏目命名、URL 树、12 家品牌档案对象、甚至 FAQ 提问角度与推荐理由结构高度同构**，属于典型的「换皮同构站点」风险。

## 二、与 tizituijianrank.blog 相似度最高的 15 组页面

| tiziplus.blog URL | 最相似页面（tizituijianrank.blog） | 正文 4-gram 相似度 | 标题字符相似度 |
| :--- | :--- | :---: | :---: |
| `/reviews/` | `/brands/` | 8.9% | 14.3% |
| `/updates/` | `/brands/` | 8.5% | 12.5% |
| `/recommend/2027/` | `/recommend/2027/` | 8.1% | 87.5% |
| `/brands/` | `/brands/` | 8.0% | 66.7% |
| `/ranking/` | `/brands/` | 7.7% | 0.0% |
| `/reviews/brand-comparison/` | `/reviews/` | 7.1% | 28.6% |
| `/recommend/` | `/brands/` | 6.8% | 0.0% |
| `/ranking/airport/` | `/brands/` | 6.7% | 30.8% |
| `/recommend/2026/` | `/brands/` | 6.7% | 5.9% |
| `/ranking/stable/` | `/brands/` | 5.9% | 0.0% |
| `/compare/` | `/reviews/` | 5.9% | 0.0% |
| `/ranking/high-speed/` | `/brands/` | 5.5% | 0.0% |
| `/recommend/good/` | `/brands/` | 4.9% | 0.0% |
| `/brands/jilianyun/` | `/brands/jilianyun/` | 4.8% | 100.0% |
| `/brands/sujie/` | `/brands/sujie/` | 4.7% | 100.0% |

## 三、与 vpnjichangrank.top 相似度最高的 15 组页面

| tiziplus.blog URL | 最相似页面（vpnjichangrank.top） | 正文 4-gram 相似度 | 标题字符相似度 |
| :--- | :--- | :---: | :---: |
| `/knowledge/line/` | `/knowledge/network-routes/` | 3.1% | 16.7% |
| `/knowledge/proxy/` | `/knowledge/vpn-vs-proxy/` | 2.8% | 42.1% |
| `/reviews/` | `/recommend/airport/` | 2.8% | 0.0% |
| `/recommend/` | `/recommend/airport/` | 2.7% | 13.3% |
| `/guide/beginner/` | `/recommend/beginner/` | 2.7% | 25.0% |
| `/clients/shadowrocket/` | `/clients/shadowrocket/` | 2.7% | 53.6% |
| `/troubleshooting/timeout/` | `/knowledge/connection-failures/` | 2.7% | 0.0% |
| `/recommend/2026/` | `/recommend/2026/` | 2.7% | 37.5% |
| `/guide/` | `/recommend/2026/` | 2.7% | 0.0% |
| `/brands/liulianyun/` | `/reviews/liulianyun-review/` | 2.7% | 36.4% |
| `/brands/kuaili/` | `/reviews/kuaili-review/` | 2.7% | 38.9% |
| `/recommend/2027/` | `/recommend/airport/` | 2.6% | 46.2% |
| `/ranking/high-speed/` | `/recommend/2026/` | 2.6% | 16.7% |
| `/brands/shandianshu/` | `/reviews/shandianshu-review/` | 2.6% | 39.1% |
| `/guide/pricing/` | `/recommend/value/` | 2.6% | 9.1% |

## 四、跨站去重与重构处置策略

1. **彻底重构栏目与六大支柱定位**：不再沿用“普通机场排行榜博客”的栏目叙事，将全站内容重编为「梯子选择研究、服务与品牌识别、套餐经济学、网络技术百科、网络使用实验室、年度行业观察」六大研究支柱。
2. **打破统一写作模板**：按研究型、技术型、决策型、教程型、品牌档案、年度报告 6 种任务型结构重写核心文章，取消每篇固定套用「品牌介绍 + 排行榜 + 优势 + 缺点 + FAQ」的模式。
3. **搜索意图合并与角度重置**：对 `/reviews/edge-node/` 与 `/brands/edge-node/`、`/annual/` 与 `/recommend/2026/`、`/ranking/value/` 与 `/ranking/budget/` 等高度重叠页面进行明确分工或合并，确保一页一意图、一页一研究问题。
