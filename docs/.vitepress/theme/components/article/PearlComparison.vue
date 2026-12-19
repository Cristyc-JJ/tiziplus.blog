<script setup lang="ts">
import { computed } from 'vue';
import { brandsData, getBrandBySlug, formatPrice } from '../../data/brands';

const props = defineProps<{
  title?: string;
  slugs?: string[];
  headers?: string[];
  rows?: string[][];
  highlightCol?: number;
}>();

const brandRows = computed(() => {
  if (!props.slugs?.length) return [];
  return props.slugs
    .map((s) => getBrandBySlug(s))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));
});

const defaultBrands = computed(() => (props.slugs?.length ? brandRows.value : brandsData.slice(0, 6)));
</script>

<template>
  <section class="pa-comp" aria-label="多品牌与参数对比表">
    <div v-if="title" class="pa-comp-head">{{ title }}</div>
    <div class="pa-comp-scroll">
      <table v-if="headers?.length && rows?.length" class="pa-comp-table">
        <thead>
          <tr>
            <th v-for="(h, i) in headers" :key="i" :class="{ 'is-hl': i === highlightCol }">{{ h }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(r, rIdx) in rows" :key="rIdx">
            <td v-for="(c, cIdx) in r" :key="cIdx" :class="{ 'is-hl': cIdx === highlightCol }">{{ c }}</td>
          </tr>
        </tbody>
      </table>

      <table v-else class="pa-comp-table">
        <thead>
          <tr>
            <th>品牌名称</th>
            <th>月付起步</th>
            <th>年付起步</th>
            <th>线路架构</th>
            <th>流量倍率</th>
            <th>设备限制</th>
            <th>退款条款</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in defaultBrands" :key="b.slug">
            <td>
              <a :href="`/brands/${b.slug}/`" class="pa-comp-link">
                <strong>{{ b.name }}</strong>
              </a>
            </td>
            <td class="is-hl">{{ formatPrice(b.startingMonthlyPrice) }}</td>
            <td>{{ formatPrice(b.startingYearlyPrice) }}</td>
            <td>{{ b.routeType }}</td>
            <td>{{ b.multiplier }}</td>
            <td>{{ b.deviceLimit }}</td>
            <td>{{ b.refundPolicy }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.pa-comp {
  margin: 28px 0;
  border-radius: var(--r-card);
  border: 1px solid var(--border-champagne);
  background: var(--glass-content);
  box-shadow: var(--sh-content);
  overflow: hidden;
}

.pa-comp-head {
  padding: 14px 20px;
  font-size: 14.5px;
  font-weight: 700;
  color: var(--ap-text);
  background: rgba(248, 245, 240, 0.88);
  border-bottom: 1px solid var(--border-champagne);
}

.pa-comp-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.pa-comp-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 640px;
  margin: 0 !important;
  border: none !important;
  box-shadow: none !important;
}

.pa-comp-table th,
.pa-comp-table td {
  padding: 14px 16px;
  text-align: left;
  border-bottom: 1px solid var(--border-champagne);
  font-size: 13.5px;
  line-height: 1.6;
  min-width: 112px;
}

.pa-comp-table th {
  background: rgba(240, 238, 233, 0.72);
  color: var(--ap-text-2);
  font-weight: 650;
  white-space: nowrap;
}

.pa-comp-table tr:last-child td {
  border-bottom: none;
}

.pa-comp-table .is-hl {
  background: rgba(168, 216, 200, 0.14);
  font-weight: 600;
}

.pa-comp-link {
  color: var(--ap-accent-deep) !important;
  text-decoration: none !important;
}

.pa-comp-link:hover {
  text-decoration: underline !important;
}
</style>
