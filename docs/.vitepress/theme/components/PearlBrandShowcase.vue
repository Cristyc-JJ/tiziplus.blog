<script setup lang="ts">
import { computed } from 'vue';
import { getFeaturedBrand, formatPrice, randomizeAffiliateHref } from '../data/brands';

const props = withDefaults(defineProps<{
  variant?: 'spotlight' | 'dossier' | 'editorial' | 'post-solution' | 'footer-light';
}>(), {
  variant: 'editorial'
});

const brand = computed(() => getFeaturedBrand());
const isCompact = computed(() => props.variant === 'editorial' || props.variant === 'footer-light');
</script>

<template>
  <aside
    :class="['pe-showcase', `pe-showcase-${props.variant}`]"
    aria-label="重点推荐品牌商业推广"
  >
    <div class="pe-showcase-head">
      <div class="pe-showcase-badges">
        <span class="lg-pill lg-pill-silver">商业推广 · 重点品牌展示台</span>
        <span class="pe-showcase-verify">核验于 {{ brand.lastVerified }}</span>
      </div>
      <span class="lg-pill lg-pill-blue">{{ brand.verificationStatus }}</span>
    </div>

    <div class="pe-showcase-body">
      <div class="pe-showcase-brand">
        <div class="pe-showcase-logo">
          <img :src="brand.logo" :alt="`${brand.name} 官方 Logo`" width="46" height="46" loading="lazy" />
        </div>
        <div class="pe-showcase-copy">
          <div class="pe-showcase-name">
            {{ brand.name }}
            <span v-if="brand.englishName" class="pe-showcase-en">{{ brand.englishName }}</span>
          </div>
          <p class="pe-showcase-desc">
            <template v-if="props.variant === 'post-solution'">
              若已完成本地客户端与分流排查、仍需更换底层专线通道，可参考本站核验的 IPLC 专线样本。
            </template>
            <template v-else-if="isCompact">
              全线 IPLC 专线 · 全节点 x1 倍率 · 不限同时在线设备数，含 ¥15 体验档与不限时流量包。
            </template>
            <template v-else>
              {{ brand.brandPositioning }}
            </template>
          </p>
        </div>
      </div>

      <div v-if="!isCompact" class="pe-showcase-specs">
        <div class="pe-spec-chip">
          <span>月付起步</span>
          <strong>{{ formatPrice(brand.startingMonthlyPrice) }}</strong>
        </div>
        <div class="pe-spec-chip">
          <span>年付起步</span>
          <strong>{{ formatPrice(brand.startingYearlyPrice) }}</strong>
        </div>
        <div class="pe-spec-chip">
          <span>线路架构</span>
          <strong>{{ brand.routeType }}</strong>
        </div>
        <div class="pe-spec-chip">
          <span>计费倍率</span>
          <strong>{{ brand.multiplier }}</strong>
        </div>
      </div>

      <div class="pe-showcase-actions">
        <a
          :href="brand.affiliateUrl"
          target="_blank"
          rel="noopener noreferrer sponsored"
          class="lg-btn-primary"
          @click="randomizeAffiliateHref($event, brand)"
          @auxclick="randomizeAffiliateHref($event, brand)"
        >
          前往官方注册入口
        </a>
        <a :href="`/brands/${brand.slug}/`" class="lg-btn-ghost">
          查看品牌档案
        </a>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.pe-showcase {
  position: relative;
  overflow: hidden;
  margin: 28px 0;
  padding: 22px 24px;
  border-radius: var(--r-card);
  border: 1px solid var(--border-mint);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.88) 0%, rgba(248, 245, 240, 0.8) 55%, rgba(168, 216, 200, 0.2) 100%);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: var(--sh-content);
}

.pe-showcase-editorial,
.pe-showcase-footer-light {
  padding: 18px 20px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.82), rgba(240, 238, 233, 0.72));
  border-color: var(--border-champagne);
}

.pe-showcase-post-solution {
  border-color: rgba(200, 185, 232, 0.55);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.88), rgba(200, 185, 232, 0.14));
}

.pe-showcase-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}

.pe-showcase-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.pe-showcase-verify {
  font-size: 12px;
  color: var(--ap-text-2);
}

.pe-showcase-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.pe-showcase-brand {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.pe-showcase-logo {
  width: 54px;
  height: 54px;
  flex-shrink: 0;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid var(--border-champagne);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5px;
}

.pe-showcase-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 10px !important;
}

.pe-showcase-copy {
  flex: 1;
  min-width: 0;
}

.pe-showcase-name {
  font-size: 18px;
  font-weight: 750;
  color: var(--ap-text);
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px;
}

.pe-showcase-en {
  font-size: 13px;
  font-weight: 500;
  color: var(--ap-text-2);
}

.pe-showcase-desc {
  margin: 5px 0 0 !important;
  font-size: 14px !important;
  line-height: 1.65 !important;
  color: var(--ap-text-2) !important;
}

.pe-showcase-specs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.pe-spec-chip {
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid var(--border-champagne);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.pe-spec-chip span {
  font-size: 11.5px;
  color: var(--ap-text-2);
}

.pe-spec-chip strong {
  font-size: 13.5px;
  color: var(--ap-text);
  font-weight: 650;
}

.pe-showcase-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 768px) {
  .pe-showcase {
    padding: 16px;
  }
  .pe-showcase-specs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .pe-showcase-actions a {
    flex: 1 1 160px;
  }
}
</style>
