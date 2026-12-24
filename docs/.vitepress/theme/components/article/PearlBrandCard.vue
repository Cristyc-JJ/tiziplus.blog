<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug, formatPrice, randomizeAffiliateHref } from '../../data/brands';

const props = withDefaults(defineProps<{
  slug: string;
  compact?: boolean;
}>(), {
  compact: false
});

const brand = computed(() => getBrandBySlug(props.slug));
</script>

<template>
  <article v-if="brand" class="pa-brand-card pe-glass-card">
    <div class="pa-brand-top">
      <div class="pa-brand-id">
        <div class="pa-brand-logo">
          <img :src="brand.logo" :alt="`${brand.name} 官方 Logo`" width="48" height="48" loading="lazy" />
        </div>
        <div>
          <div class="pa-brand-badges">
            <span class="lg-pill lg-pill-silver">#{{ String(brand.rank).padStart(2, '0') }}</span>
            <span v-if="brand.featured" class="lg-pill lg-pill-blue">唯一重点推荐 · 商业推广</span>
            <span class="lg-pill lg-pill-cyan">{{ brand.verificationStatus }}</span>
          </div>
          <h3 class="pa-brand-name">
            {{ brand.name }}
            <span v-if="brand.englishName" class="pa-brand-en">（{{ brand.englishName }}）</span>
          </h3>
        </div>
      </div>
      <div class="pa-brand-actions">
        <a :href="`/brands/${brand.slug}/`" class="lg-btn-ghost">完整档案</a>
        <a
          v-if="brand.featured"
          :href="brand.affiliateUrl"
          target="_blank"
          rel="noopener noreferrer sponsored"
          class="lg-btn-primary"
          @click="randomizeAffiliateHref($event, brand)"
          @auxclick="randomizeAffiliateHref($event, brand)"
        >
          官方入口
        </a>
      </div>
    </div>

    <p class="pa-brand-pos">{{ brand.brandPositioning }}</p>

    <div class="pa-brand-specs">
      <div class="pa-spec"><span>月付起价</span><strong>{{ formatPrice(brand.startingMonthlyPrice) }}</strong></div>
      <div class="pa-spec"><span>年付起价</span><strong>{{ formatPrice(brand.startingYearlyPrice) }}</strong></div>
      <div class="pa-spec"><span>线路架构</span><strong>{{ brand.routeType }}</strong></div>
      <div class="pa-spec"><span>流量倍率</span><strong>{{ brand.multiplier }}</strong></div>
      <div class="pa-spec"><span>并发设备</span><strong>{{ brand.deviceLimit }}</strong></div>
      <div class="pa-spec"><span>核验日期</span><strong>{{ brand.lastVerified }}</strong></div>
    </div>

    <div v-if="!compact" class="pa-brand-foot">
      <div><strong>核心优势：</strong>{{ brand.advantages.slice(0, 2).join('；') }}</div>
      <div><strong>限制提示：</strong>{{ brand.limitations.slice(0, 2).join('；') }}</div>
    </div>
  </article>
</template>

<style scoped>
.pa-brand-card {
  margin: 26px 0;
  padding: 22px 24px;
}

.pa-brand-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 12px;
}

.pa-brand-id {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 1 1 280px;
}

.pa-brand-logo {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid var(--border-champagne);
  padding: 4px;
  flex-shrink: 0;
}

.pa-brand-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 10px !important;
}

.pa-brand-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
}

.pa-brand-name {
  margin: 0 !important;
  font-size: 18px !important;
  font-weight: 750 !important;
  color: var(--ap-text);
}

.pa-brand-en {
  font-size: 13px;
  font-weight: 500;
  color: var(--ap-text-2);
}

.pa-brand-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pa-brand-pos {
  margin: 0 0 14px !important;
  font-size: 14.5px !important;
  line-height: 1.75 !important;
  color: var(--ap-text-2) !important;
}

.pa-brand-specs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.pa-spec {
  padding: 10px 12px;
  border-radius: 14px;
  background: var(--ap-bg);
  border: 1px solid var(--border-champagne);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.pa-spec span {
  font-size: 11.5px;
  color: var(--ap-text-2);
}

.pa-spec strong {
  font-size: 13.5px;
  color: var(--ap-text);
  word-break: break-word;
}

.pa-brand-foot {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--border-champagne);
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13.5px;
  color: var(--ap-text-2);
}

@media (max-width: 768px) {
  .pa-brand-card {
    padding: 16px;
  }
  .pa-brand-specs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
