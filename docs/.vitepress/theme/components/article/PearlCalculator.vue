<script setup lang="ts">
import { computed, ref } from 'vue';
import { brandsData, formatPrice } from '../../data/brands';

const monthlyGb = ref(120);
const cycle = ref<'month' | 'year' | 'onetime'>('month');

const recommendations = computed(() => {
  const results: {
    brandName: string;
    slug: string;
    planName: string;
    trafficGB: number;
    price: number;
    perGb: string;
    routeType: string;
    multiplier: string;
  }[] = [];

  for (const b of brandsData) {
    if (!b.plans?.length) continue;
    for (const p of b.plans) {
      if (!p.trafficGB) continue;
      let price: number | null = null;
      if (cycle.value === 'month') price = p.monthPrice;
      else if (cycle.value === 'year') price = p.yearPrice;
      else price = p.onetimePrice;

      if (price === null) continue;
      if (cycle.value !== 'onetime' && p.trafficGB < monthlyGb.value * 0.7) continue;

      results.push({
        brandName: b.name,
        slug: b.slug,
        planName: p.name,
        trafficGB: p.trafficGB,
        price,
        perGb: (price / p.trafficGB).toFixed(3),
        routeType: b.routeType,
        multiplier: b.multiplier
      });
    }
  }

  return results.sort((a, b) => a.price - b.price).slice(0, 6);
});
</script>

<template>
  <section class="pa-calc pe-glass-card" aria-label="交互式套餐成本计算器">
    <div class="pa-calc-head">
      <div>
        <span class="lg-pill lg-pill-blue">交互式套餐成本计算器</span>
        <h3 class="pa-calc-title">按真实月均流量筛选公开核验套餐</h3>
      </div>
      <span class="pa-calc-note">数据源自 data/brands.json（仅展示公开完整档位）</span>
    </div>

    <div class="pa-calc-controls">
      <div class="pa-calc-slider-box">
        <label for="pa-gb-range">月均流量需求：<strong>{{ monthlyGb }} GB / 月</strong></label>
        <input id="pa-gb-range" v-model.number="monthlyGb" type="range" min="40" max="600" step="10" />
      </div>

      <div class="pa-calc-tabs" role="group" aria-label="计费周期选择">
        <button type="button" :class="{ active: cycle === 'month' }" @click="cycle = 'month'">月付对比</button>
        <button type="button" :class="{ active: cycle === 'year' }" @click="cycle = 'year'">年付对比</button>
        <button type="button" :class="{ active: cycle === 'onetime' }" @click="cycle = 'onetime'">一次性不限时</button>
      </div>
    </div>

    <div class="pa-calc-grid">
      <a v-for="(item, idx) in recommendations" :key="`${item.slug}-${item.planName}-${idx}`" :href="`/brands/${item.slug}/`" class="pa-calc-item">
        <div class="pa-calc-top">
          <strong>{{ item.brandName }}</strong>
          <span class="pa-calc-price">{{ formatPrice(item.price) }}</span>
        </div>
        <div class="pa-calc-plan">{{ item.planName }} · {{ item.trafficGB }} GB</div>
        <div class="pa-calc-meta">
          <span>单价：¥{{ item.perGb }}/GB</span>
          <span>{{ item.multiplier }}</span>
        </div>
      </a>
    </div>
  </section>
</template>

<style scoped>
.pa-calc {
  margin: 28px 0;
  padding: 22px 24px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(168, 216, 200, 0.14));
}

.pa-calc-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 16px;
}

.pa-calc-title {
  margin: 6px 0 0 !important;
  font-size: 18px !important;
}

.pa-calc-note {
  font-size: 12px;
  color: var(--ap-text-2);
}

.pa-calc-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 18px;
  padding: 14px 16px;
  border-radius: 16px;
  background: var(--ap-bg);
  border: 1px solid var(--border-champagne);
}

.pa-calc-slider-box {
  flex: 1 1 260px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13.5px;
}

.pa-calc-slider-box input[type='range'] {
  width: 100%;
  accent-color: var(--ap-accent);
}

.pa-calc-tabs {
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid var(--border-champagne);
}

.pa-calc-tabs button {
  border: none;
  background: transparent;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ap-text-2);
  cursor: pointer;
}

.pa-calc-tabs button.active {
  background: var(--ap-accent);
  color: #ffffff;
}

.pa-calc-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
}

.pa-calc-item {
  padding: 14px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid var(--border-champagne);
  text-decoration: none !important;
  color: var(--ap-text) !important;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.pa-calc-item:hover {
  border-color: var(--ap-accent);
  transform: translateY(-2px);
}

.pa-calc-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
}

.pa-calc-price {
  font-size: 18px;
  font-weight: 800;
  color: var(--ap-accent-deep);
}

.pa-calc-plan {
  font-size: 13px;
  color: var(--ap-text-2);
}

.pa-calc-meta {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--ap-text-2);
  margin-top: 4px;
}
</style>
