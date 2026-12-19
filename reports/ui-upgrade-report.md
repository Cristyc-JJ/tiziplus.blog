# 梯子优选（tiziplus.blog）V2.0 Aurora Pearl UI 升级报告

- **升级范围**：保留全部 72 个正式页面、URL 路由、SEO 配置、品牌数据库与边缘节点推广入口，彻底重构视觉系统与首页构图。
- **修改文件清单**：
  - `docs/.vitepress/theme/styles/variables.css`：切换至 Aurora Pearl 极光珍珠配色（`#F8F5F0` / `#F0EEE9` / `#243A38` / `#6F9F8B` / `#D9CBB9` / `#A8D8C8` / `#C8B9E8` / `#E8BFC2`）与四层玻璃材质变量。
  - `docs/.vitepress/theme/styles/luminous.css`：升级珍珠玻璃导航栏、`20px` 独立浮层菜单、卡片香槟高光扫光与分级浮动动画。
  - `docs/.vitepress/theme/styles/layout.css`：正文宽度升级为 `800px`（实测 `785px`）、`240px` 目录、`<1280px` 自动隐藏侧栏推广。
  - `docs/.vitepress/theme/components/SpatialHero.vue`：重构为 10 屏不对称编辑式首页与 4D 珍珠玻璃装置（透明珍珠球体 + 香槟双环 + 薄荷/柔雾紫/淡玫瑰悬浮组件）。
  - `docs/.vitepress/theme/components/EdgeNodePromotion.vue`、`BrandCard.vue`、`Layout.vue`、`config.mts`、`logo.svg`、`favicon.svg`。
