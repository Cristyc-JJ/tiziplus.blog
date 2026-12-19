<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug, formatPrice, calcPerGb } from '../../data/brands';

const props = defineProps<{
  slug: string;
  limit?: number;
}>();

const brand = computed(() => getBrandBySlug(props.slug));
const plans = computed(() => {
  const list = brand.value?.plans || [];
  return props.limit ? list.slice(0, props.limit) : list;
});
</script>

<template>
  <section v-if="brand" class="pa-plans" aria-label="套餐卡片展示">
    <div class="pa-plans-head">
      <div>
        <span class="pa-eyebrow">PLAN MATRIX · {{ brand.plansStatus }}</span>
        <h3 class="pa-plans-title">{{ brand.name }} 公开套餐梯度</h3>
      </div>
      <span class="lg-pill lg-pill-silver">核验：{{ brand.lastVerified }}</span>
    </div>

    <div v-if="plans.length" class="pa-plans-grid">
      <div v-for="(p, idx) in plans" :key="idx" class="pa-plan-card pe-glass-card">
        <div class="pa-plan-name">{{ p.name }}</div>
        <div class="pa-plan-traffic">{{ p.trafficGB ? `${p.trafficGB} GB` : '待核实' }}</div>
        <div class="pa-plan-price">
          <template v-if="p.monthPrice !== null">
            <strong>{{ formatPrice(p.monthPrice) }}</strong><span>/月</span>
          </template>
          <template v-else-if="p.onetimePrice !== null">
            <strong>{{ formatPrice(p.onetimePrice) }}</strong><span>/一次性</span>
          </template>
          <template v-else-if="p.yearPrice !== null">
            <strong>{{ formatPrice(p.yearPrice) }}</strong><span>/年</span>
          </template>
          <template v-else>
            <strong>待核实</strong>
          </template>
        </div>
        <div class="pa-plan-meta">
          <span v-if="p.monthPrice && p.trafficGB">月付单价：{{ calcPerGb(p.monthPrice, p.trafficGB) }}</span>
          <span v-else-if="p.onetimePrice && p.trafficGB">永久单价：{{ calcPerGb(p.onetimePrice, p.trafficGB) }}</span>
          <span v-if="p.yearPrice !== null">年付：{{ formatPrice(p.yearPrice) }}</span>
        </div>
        <p v-if="p.note" class="pa-plan-note">{{ p.note }}</p>
      </div>
    </div>

    <div v-else class="pa-plans-empty pe-glass-card">
      当前访客接口仅公开起步参考价（月付 {{ formatPrice(brand.startingMonthlyPrice) }} 起），完整多档位套餐需登录官方面板核对。
    </div>
  </section>
</template>

<style scoped>
.pa-plans {
  margin: 28px 0;
}

.pa-plans-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.pa-eyebrow {
  display: block;
  font-size: 11px;
  font-weight: 750;
  letter-spacing: 0.08em;
  color: var(--ap-accent-deep);
}

.pa-plans-title {
  margin: 2px 0 0 !important;
  font-size: 18px !important;
}

.pa-plans-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 14px;
}

.pa-plan-card {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.pa-plan-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--ap-text);
}

.pa-plan-traffic {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ap-accent-deep);
}

.pa-plan-price strong {
  font-size: 22px;
  font-weight: 800;
  color: var(--ap-text);
}

.pa-plan-price span {
  font-size: 12.5px;
  color: var(--ap-text-2);
  margin-left: 3px;
}

.pa-plan-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12px;
  color: var(--ap-text-2);
}

.pa-plan-note {
  margin: 4px 0 0 !important;
  padding-top: 6px;
  border-top: 1px dashed var(--border-champagne);
  font-size: 12px !important;
  line-height: 1.55 !important;
  color: var(--ap-text-2) !important;
}

.pa-plans-empty {
  padding: 16px 20px;
  font-size: 14px;
  color: var(--ap-text-2);
}
</style>
