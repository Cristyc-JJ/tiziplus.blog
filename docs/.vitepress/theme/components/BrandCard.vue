<script setup lang="ts">
import type { BrandRecord } from '../data/brands';
import { formatPrice, randomizeAffiliateHref } from '../data/brands';

defineProps<{
  brand: BrandRecord;
}>();
</script>

<template>
  <article class="lg-card lg-bcard" :class="{ 'is-featured': brand.featured }">
    <div class="lg-bcard-top">
      <div style="display:flex;align-items:center;gap:6px;">
        <span class="lg-pill lg-pill-blue">#{{ String(brand.rank).padStart(2, '0') }}</span>
        <span v-if="brand.featured" class="lg-pill lg-pill-cyan">唯一主推</span>
      </div>
      <span class="lg-pill lg-pill-silver">{{ brand.plans.length > 1 ? '公开套餐已核验' : '参考价已核验' }}</span>
    </div>

    <div class="lg-bcard-id">
      <div class="lg-logo-box">
        <img :src="brand.logo" :alt="`${brand.name} 官方 Logo`" width="42" height="42" loading="lazy" />
      </div>
      <div style="min-width:0;flex:1;">
        <h3 class="lg-bcard-name">{{ brand.name }}</h3>
        <span class="lg-bcard-en">{{ brand.englishName || brand.slug }}</span>
      </div>
    </div>

    <p class="lg-bcard-desc">{{ brand.introduction }}</p>

    <div class="lg-kv-grid">
      <div class="lg-kv-item">
        <div class="lg-kv-label">月付起价</div>
        <div class="lg-kv-val">{{ formatPrice(brand.startingMonthlyPrice) }}</div>
      </div>
      <div class="lg-kv-item">
        <div class="lg-kv-label">年付起价</div>
        <div class="lg-kv-val">{{ formatPrice(brand.startingYearlyPrice) }}</div>
      </div>
    </div>

    <div class="lg-bcard-actions">
      <a :href="`/brands/${brand.slug}/`" class="lg-btn-ghost">查看档案</a>
      <a :href="brand.affiliateUrl" target="_blank" rel="noopener noreferrer sponsored" class="lg-btn-primary" @click="randomizeAffiliateHref($event, brand)" @auxclick="randomizeAffiliateHref($event, brand)">官网入口</a>
    </div>
  </article>
</template>

<style scoped>
.lg-bcard {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.lg-bcard.is-featured {
  border-color: var(--border-mint);
  background: linear-gradient(180deg, rgba(168, 216, 200, 0.18), rgba(255, 255, 255, 0.94));
}

.lg-bcard-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.lg-bcard-id {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.lg-bcard-name {
  margin: 0 !important;
  font-size: 17px !important;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.lg-bcard-en {
  font-size: 12px;
  color: var(--lg-text-2);
}

.lg-bcard-desc {
  margin: 0 !important;
  font-size: 13.5px !important;
  line-height: 1.65 !important;
  color: var(--lg-text-2) !important;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.lg-bcard-actions {
  display: flex;
  gap: 10px;
  margin-top: auto;
}

.lg-bcard-actions a {
  flex: 1;
  padding: 9px 12px;
  font-size: 13.5px;
}
</style>
