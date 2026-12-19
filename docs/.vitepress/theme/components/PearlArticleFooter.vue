<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import inventoryRaw from '../../../../data/content-inventory.json';
import { brandsData, formatPrice } from '../data/brands';
import { usePearlTemplate } from '../composables/usePearlTemplate';
import PearlBrandShowcase from './PearlBrandShowcase.vue';
import PearlRelatedArticles, { type RelatedLink } from './PearlRelatedArticles.vue';
import PearlFAQ, { type FaqItem } from './PearlFAQ.vue';

interface InventoryEntry {
  file: string;
  url: string;
  title: string;
  category: string;
  updatedAt: string;
}

const { frontmatter, page } = useData();
const { template, brandSlug } = usePearlTemplate();

const inventory = inventoryRaw as InventoryEntry[];

const currentUrl = computed(() => {
  const rel = (page.value.relativePath || '').replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
  if (!rel) return '/';
  return `/${rel.endsWith('/') ? rel : rel + '/'}`;
});

const sameCategoryLinks = computed<RelatedLink[]>(() => {
  const cat = frontmatter.value.category;
  const pool = inventory.filter((it) => it.url !== '/' && it.url !== currentUrl.value);
  const matched = cat ? pool.filter((it) => it.category === cat) : [];
  const rest = pool.filter((it) => it.category !== cat);
  return [...matched, ...rest].slice(0, 4).map((it) => ({
    title: it.title.split('｜')[0].trim(),
    href: it.url,
    tag: it.category
  }));
});

const nextRecommendation = computed(() => {
  const pool = inventory.filter((it) => it.url !== '/' && it.url !== currentUrl.value);
  const idx = inventory.findIndex((it) => it.url === currentUrl.value);
  if (idx >= 0 && idx + 1 < inventory.length) {
    return inventory[idx + 1];
  }
  return pool[0] || null;
});

const relatedBrands = computed(() => {
  return brandsData
    .filter((b) => b.slug !== brandSlug.value)
    .slice(0, 4);
});

const resolvedFaq = computed<FaqItem[]>(() => {
  if (Array.isArray(frontmatter.value.faq) && frontmatter.value.faq.length) {
    return frontmatter.value.faq;
  }
  if (template.value === 'ranking') {
    return [
      {
        q: '榜单中的排序和价格数据是如何核验的？',
        a: '所有品牌价格、流量配额与线路标签均依据公开官网与访客接口资料整理，未公开项一律标注待核实，不虚构测速数值或延迟跑分。'
      },
      {
        q: '初次选择梯子应该直接买年付还是先买月付？',
        a: '建议优先通过 ¥15 左右的月付体验档实测本地宽带与晚高峰连通表现，确认客户端兼容与售后响应后再决定是否切换季付或年付。'
      }
    ];
  }
  if (template.value === 'brand') {
    return [
      {
        q: '品牌档案中的套餐价格会变动吗？',
        a: '服务商可能随时调整促销折扣或套餐梯度，下单前请务必以官方面板结算页实时显示的应付金额与流量配额为准。'
      },
      {
        q: '支持全平台客户端与多设备同时使用吗？',
        a: '多数品牌支持 Clash Verge Rev、Mihomo、Shadowrocket、sing-box 与 v2rayN，具体并发设备上限请核对档案中的设备限制栏。'
      }
    ];
  }
  return [
    {
      q: '遇到晚高峰卡顿一定是协议或客户端的问题吗？',
      a: '不一定。多数晚高峰波动源自底层线路（如公网直连或单线中转）的国际出口拥塞，可先核对线路架构与 DNS 分流设置再做排查。'
    },
    {
      q: '如何避免国内流量误走代理浪费配额？',
      a: '请在客户端保持规则模式（Rule Mode），并定期更新 GeoIP / Rule Providers 规则集，确保大陆域名与内网地址走直连。'
    }
  ];
});
</script>

<template>
  <footer class="pe-article-footer" aria-label="文章底部阅读闭环">
    <!-- 1. 本文核心知识总结 + 2. 资料核验说明 + 3. 更新时间 -->
    <section class="pe-footer-summary pe-glass-card">
      <div class="pe-footer-sum-top">
        <span class="lg-pill lg-pill-blue">本文核心知识总结</span>
        <span class="pe-footer-date">最近更新时间：<strong>{{ String(frontmatter.updatedAt || '2026-12-19').slice(0, 10) }}</strong></span>
      </div>
      <p class="pe-footer-sum-text">
        {{ frontmatter.description || '本文基于梯子优选公开资料核验体系整理，帮助读者建立清晰的决策与排错依据。' }}
      </p>
      <div class="pe-footer-verify">
        <strong>资料核验说明：</strong>
        本站所有品牌价格、套餐梯度、流量倍率与协议支持均来自官方公开页面与访客接口核验；未公开条款标注「待核实」，不编造跑分测速或永久解锁承诺。
      </div>
    </section>

    <!-- 4. 延伸阅读索引 -->
    <PearlRelatedArticles :links="sameCategoryLinks" />

    <!-- 5. 相关品牌 -->
    <section class="pe-footer-brands" aria-label="相关品牌参考">
      <div class="pe-footer-subhead">
        <span class="pe-footer-eyebrow">BRAND DIRECTORY</span>
        <h3>相关品牌档案</h3>
      </div>
      <div class="pe-brand-strip">
        <a
          v-for="b in relatedBrands"
          :key="b.slug"
          :href="`/brands/${b.slug}/`"
          class="pe-brand-mini pe-glass-card"
        >
          <img :src="b.logo" :alt="`${b.name} Logo`" width="32" height="32" loading="lazy" />
          <div class="pe-brand-mini-info">
            <strong>{{ b.name }}</strong>
            <span>{{ formatPrice(b.startingMonthlyPrice) }}/月起 · {{ b.routeType }}</span>
          </div>
        </a>
      </div>
    </section>

    <!-- 6. 下一篇推荐 -->
    <section v-if="nextRecommendation" class="pe-next-card pe-glass-card" aria-label="下一篇推荐">
      <div>
        <span class="pe-footer-eyebrow">NEXT RECOMMENDED READ</span>
        <a :href="nextRecommendation.url" class="pe-next-link">
          {{ nextRecommendation.title.split('｜')[0].trim() }} →
        </a>
      </div>
      <span class="lg-pill lg-pill-silver">{{ nextRecommendation.category }}</span>
    </section>

    <!-- 7. 边缘节点轻量推广 -->
    <PearlBrandShowcase v-if="frontmatter.showPromo !== false" variant="footer-light" />

    <!-- 8. FAQ -->
    <PearlFAQ :items="resolvedFaq" />
  </footer>
</template>

<style scoped>
.pe-article-footer {
  margin-top: 52px;
  padding-top: 32px;
  border-top: 1px solid var(--border-champagne);
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.pe-footer-summary {
  padding: 22px 24px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(248, 245, 240, 0.85));
}

.pe-footer-sum-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.pe-footer-date {
  font-size: 13px;
  color: var(--ap-text-2);
}

.pe-footer-sum-text {
  margin: 0 0 12px !important;
  font-size: 15px !important;
  line-height: 1.8 !important;
}

.pe-footer-verify {
  padding: 12px 14px;
  border-radius: 14px;
  background: var(--ap-bg);
  border: 1px solid var(--border-champagne);
  font-size: 13px;
  line-height: 1.68;
  color: var(--ap-text-2);
}

.pe-footer-subhead {
  margin-bottom: 12px;
}

.pe-footer-subhead h3 {
  margin: 0 !important;
  font-size: 18px !important;
}

.pe-footer-eyebrow {
  display: block;
  font-size: 11px;
  font-weight: 750;
  letter-spacing: 0.08em;
  color: var(--ap-accent-deep);
  margin-bottom: 3px;
}

.pe-brand-strip {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.pe-brand-mini {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  text-decoration: none !important;
  color: var(--ap-text) !important;
}

.pe-brand-mini img {
  width: 34px;
  height: 34px;
  border-radius: 10px !important;
  object-fit: contain;
  background: #ffffff;
  border: 1px solid var(--border-champagne);
  padding: 2px;
  flex-shrink: 0;
}

.pe-brand-mini-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.pe-brand-mini-info strong {
  font-size: 14.5px;
}

.pe-brand-mini-info span {
  font-size: 12px;
  color: var(--ap-text-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pe-next-card {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 18px 22px;
}

.pe-next-link {
  font-size: 16px;
  font-weight: 700;
  color: var(--ap-text) !important;
  text-decoration: none !important;
}

.pe-next-link:hover {
  color: var(--ap-accent-deep) !important;
}

@media (max-width: 768px) {
  .pe-brand-strip {
    grid-template-columns: 1fr;
  }
  .pe-footer-summary {
    padding: 18px 16px;
  }
}
</style>
