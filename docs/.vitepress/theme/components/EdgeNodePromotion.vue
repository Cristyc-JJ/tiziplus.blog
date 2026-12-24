<script setup lang="ts">
import { computed } from 'vue';
import { getFeaturedBrand, formatPrice, randomizeAffiliateHref } from '../data/brands';

const props = withDefaults(defineProps<{
  variant?: 'hero' | 'ranking' | 'inline' | 'footer' | 'sidebar';
}>(), {
  variant: 'inline'
});

const brand = computed(() => getFeaturedBrand());
</script>

<template>
  <aside
    :class="['lg-promo lg-card', `lg-promo-${props.variant}`]"
    aria-label="重点推荐品牌商业推广"
  >
    <div class="lg-promo-top">
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
        <span class="lg-pill lg-pill-blue">重点推荐 · 商业推广入口</span>
        <span v-if="props.variant !== 'sidebar'" style="font-size:12px;color:var(--lg-text-2);">
          核验日期：{{ brand.lastVerified }}
        </span>
      </div>
      <span v-if="props.variant !== 'sidebar'" class="lg-pill lg-pill-cyan">{{ brand.verificationStatus }}</span>
    </div>

    <div class="lg-promo-body">
      <div class="lg-logo-box">
        <img :src="brand.logo" :alt="`${brand.name} 官方 Logo`" width="42" height="42" loading="lazy" />
      </div>
      <div class="lg-promo-info">
        <div style="font-size:17px;font-weight:700;color:var(--lg-text);">
          {{ brand.name }}
          <span v-if="brand.englishName" style="font-size:13px;font-weight:500;color:var(--lg-text-2);">（{{ brand.englishName }}）</span>
        </div>
        <p class="lg-promo-desc">
          {{ props.variant === 'sidebar' ? '全线 IPLC · x1 倍率 · 不限设备' : brand.brandPositioning }}
        </p>
        <div v-if="props.variant !== 'sidebar' && props.variant !== 'inline'" class="lg-promo-meta">
          <span>月付起：<b>{{ formatPrice(brand.startingMonthlyPrice) }}</b></span>
          <span>年付起：<b>{{ formatPrice(brand.startingYearlyPrice) }}</b></span>
          <span>线路：<b>{{ brand.routeType }}</b></span>
        </div>
      </div>
      <div class="lg-promo-actions">
        <a :href="brand.affiliateUrl" target="_blank" rel="noopener noreferrer sponsored" class="lg-btn-primary" @click="randomizeAffiliateHref($event, brand)" @auxclick="randomizeAffiliateHref($event, brand)">
          前往官方注册
        </a>
        <a v-if="props.variant !== 'sidebar'" :href="`/brands/${brand.slug}/`" class="lg-btn-ghost">
          品牌档案
        </a>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.lg-promo {
  padding: 22px 24px;
  margin: 24px 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(248, 245, 240, 0.85), rgba(168, 216, 200, 0.16));
  border-color: var(--border-mint);
}

.lg-promo-sidebar {
  padding: 14px;
  margin: 18px 0 0;
  width: 100%;
  box-sizing: border-box;
  overflow: hidden;
}

.lg-promo-sidebar .lg-promo-body {
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.lg-promo-sidebar .lg-promo-info {
  flex: none;
  width: 100%;
}

.lg-promo-sidebar .lg-promo-actions,
.lg-promo-sidebar .lg-promo-actions a {
  width: 100%;
}

.lg-promo-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.lg-promo-body {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}

.lg-promo-info {
  flex: 1 1 260px;
  min-width: 0;
}

.lg-promo-desc {
  margin: 4px 0 6px !important;
  font-size: 13.5px !important;
  color: var(--lg-text-2) !important;
}

.lg-promo-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12.5px;
  color: var(--lg-text-2);
}

.lg-promo-meta b {
  color: var(--lg-text);
}

.lg-promo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
