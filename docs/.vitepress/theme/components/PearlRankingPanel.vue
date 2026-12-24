<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import rankingsRaw from '../../../../data/rankings.json';
import { getBrandBySlug, formatPrice, randomizeAffiliateHref } from '../data/brands';

const props = defineProps<{
  rankingId?: string;
}>();

const { frontmatter } = useData();
const resolvedId = computed(() => props.rankingId || frontmatter.value.rankingId || 'annual-2026');
const ranking = computed(() => {
  const dict = rankingsRaw as Record<string, any>;
  return dict[resolvedId.value] || dict['annual-2026'];
});

const items = computed(() =>
  ranking.value.items
    .map((entry: any) => {
      const brand = getBrandBySlug(entry.slug);
      return brand ? { ...entry, brand } : null;
    })
    .filter(Boolean)
);
</script>

<template>
  <section class="pe-ranking" aria-label="独立主题排行榜">
    <div class="pe-ranking-head">
      <div>
        <div class="pe-ranking-eyebrow">INDEPENDENT RANKING · 核验更新 {{ ranking.updatedAt }}</div>
        <h2 class="pe-ranking-title">{{ ranking.title }}</h2>
        <p class="pe-ranking-sub">{{ ranking.subtitle }}</p>
      </div>
      <div class="pe-ranking-criteria">
        <span v-for="(c, idx) in ranking.criteria" :key="idx" class="lg-pill lg-pill-silver">{{ c }}</span>
      </div>
    </div>

    <div class="pe-ranking-list">
      <article v-for="item in items" :key="item.slug" :class="['pe-rank-item pe-glass-card', { 'is-top': item.rank === 1 }]">
        <div class="pe-rank-left">
          <div class="pe-rank-medal">#{{ String(item.rank).padStart(2, '0') }}</div>
          <div class="pe-rank-logo">
            <img :src="item.brand.logo" :alt="`${item.brand.name} 官方 Logo`" width="40" height="40" loading="lazy" />
          </div>
        </div>

        <div class="pe-rank-center">
          <div class="pe-rank-name-row">
            <strong class="pe-rank-name">{{ item.brand.name }}</strong>
            <span v-if="item.brand.featured" class="lg-pill lg-pill-blue">唯一主推</span>
            <span class="lg-pill lg-pill-cyan">{{ item.highlight }}</span>
          </div>
          <p class="pe-rank-reason">{{ item.reason }}</p>
          <div class="pe-rank-meta">
            <span>月付起：<b>{{ formatPrice(item.brand.startingMonthlyPrice) }}</b></span>
            <span>年付起：<b>{{ formatPrice(item.brand.startingYearlyPrice) }}</b></span>
            <span>架构：<b>{{ item.brand.routeType }}</b></span>
            <span>倍率：<b>{{ item.brand.multiplier }}</b></span>
          </div>
        </div>

        <div class="pe-rank-actions">
          <a :href="`/brands/${item.brand.slug}/`" class="lg-btn-ghost">品牌档案</a>
          <a
            v-if="item.brand.featured"
            :href="item.brand.affiliateUrl"
            target="_blank"
            rel="noopener noreferrer sponsored"
            class="lg-btn-primary"
            @click="randomizeAffiliateHref($event, item.brand)"
            @auxclick="randomizeAffiliateHref($event, item.brand)"
          >
            官方入口
          </a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.pe-ranking {
  margin: 30px 0;
}

.pe-ranking-head {
  padding: 22px 24px;
  border-radius: var(--r-card);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.88), rgba(240, 238, 233, 0.78));
  border: 1px solid var(--border-champagne);
  margin-bottom: 16px;
}

.pe-ranking-eyebrow {
  font-size: 11px;
  font-weight: 750;
  letter-spacing: 0.08em;
  color: var(--ap-accent-deep);
  margin-bottom: 6px;
}

.pe-ranking-title {
  margin: 0 0 6px !important;
  padding: 0 !important;
  border: none !important;
  font-size: 22px !important;
}

.pe-ranking-title::before {
  display: none !important;
}

.pe-ranking-sub {
  margin: 0 0 14px !important;
  font-size: 14px !important;
  color: var(--ap-text-2) !important;
}

.pe-ranking-criteria {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pe-ranking-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.pe-rank-item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 18px;
  align-items: center;
  padding: 20px 22px;
}

.pe-rank-item.is-top {
  border-color: var(--border-mint);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.92), rgba(168, 216, 200, 0.14));
}

.pe-rank-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pe-rank-medal {
  font-size: 20px;
  font-weight: 850;
  color: var(--ap-accent-deep);
  min-width: 38px;
}

.pe-rank-logo {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid var(--border-champagne);
  padding: 4px;
  flex-shrink: 0;
}

.pe-rank-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 9px !important;
}

.pe-rank-name-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.pe-rank-name {
  font-size: 17px;
  color: var(--ap-text);
}

.pe-rank-reason {
  margin: 0 0 10px !important;
  font-size: 14px !important;
  line-height: 1.68 !important;
  color: var(--ap-text-2) !important;
}

.pe-rank-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  font-size: 12.5px;
  color: var(--ap-text-2);
}

.pe-rank-meta b {
  color: var(--ap-text);
}

.pe-rank-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

@media (max-width: 820px) {
  .pe-rank-item {
    grid-template-columns: 1fr;
    gap: 14px;
    padding: 16px;
  }
  .pe-rank-actions {
    flex-direction: row;
    flex-wrap: wrap;
  }
  .pe-rank-actions a {
    flex: 1 1 140px;
  }
}
</style>
