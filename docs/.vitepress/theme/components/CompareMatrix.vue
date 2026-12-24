<script setup lang="ts">
import { computed, ref } from 'vue';
import { brandsData, formatPrice, calcPerGb, randomizeAffiliateHref } from '../data/brands';

const selected = ref<string[]>(['edge-node', 'jilianyun', 'guangnianti', 'sujie']);

function toggle(slug: string) {
  const idx = selected.value.indexOf(slug);
  if (idx >= 0) {
    if (selected.value.length > 2) selected.value.splice(idx, 1);
  } else if (selected.value.length < 4) {
    selected.value.push(slug);
  }
}

const rows = computed(() => brandsData.filter((b) => selected.value.includes(b.slug)));

function entryCost(slug: string): string {
  const b = brandsData.find((x) => x.slug === slug);
  const p = b?.plans.find((x) => x.monthPrice !== null && x.trafficGB);
  return p ? calcPerGb(p.monthPrice, p.trafficGB) : '待核实';
}
</script>

<template>
  <div style="margin:20px 0;">
    <div class="lg-panel" style="padding:16px 18px;margin-bottom:16px;">
      <div style="font-size:13.5px;font-weight:600;margin-bottom:10px;">
        勾选 2–4 家品牌横向对照（已选 {{ selected.length }}/4）：
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        <button
          v-for="b in brandsData"
          :key="b.slug"
          type="button"
          class="lg-chip-btn"
          :class="{ active: selected.includes(b.slug) }"
          @click="toggle(b.slug)"
        >
          {{ b.name }}
        </button>
      </div>
    </div>

    <div class="lg-table-scroll">
      <table class="lg-table">
        <thead>
          <tr>
            <th>对比项目</th>
            <th v-for="b in rows" :key="b.slug">
              <a :href="`/brands/${b.slug}/`">{{ b.name }}</a>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>月付起价</strong></td><td v-for="b in rows" :key="b.slug">{{ formatPrice(b.startingMonthlyPrice) }}</td></tr>
          <tr><td><strong>年付起价</strong></td><td v-for="b in rows" :key="b.slug">{{ formatPrice(b.startingYearlyPrice) }}</td></tr>
          <tr><td><strong>入门单 GB 成本</strong></td><td v-for="b in rows" :key="b.slug">{{ entryCost(b.slug) }}</td></tr>
          <tr><td><strong>线路资料</strong></td><td v-for="b in rows" :key="b.slug">{{ b.routeType }}</td></tr>
          <tr><td><strong>流量倍率</strong></td><td v-for="b in rows" :key="b.slug">{{ b.multiplier }}</td></tr>
          <tr><td><strong>设备限制</strong></td><td v-for="b in rows" :key="b.slug">{{ b.deviceLimit }}</td></tr>
          <tr><td><strong>退款说明</strong></td><td v-for="b in rows" :key="b.slug">{{ b.refundPolicy }}</td></tr>
          <tr>
            <td><strong>官方入口</strong></td>
            <td v-for="b in rows" :key="b.slug">
              <a :href="b.affiliateUrl" target="_blank" rel="noopener noreferrer sponsored" @click="randomizeAffiliateHref($event, b)" @auxclick="randomizeAffiliateHref($event, b)">前往查看</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.lg-chip-btn {
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid var(--border-champagne);
  background: #ffffff;
  color: var(--ap-text);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}
.lg-chip-btn:hover {
  border-color: var(--ap-accent);
}
.lg-chip-btn.active {
  background: var(--ap-accent);
  border-color: var(--ap-accent);
  color: #ffffff;
  font-weight: 600;
}
.lg-table td:first-child {
  white-space: nowrap;
}
</style>
