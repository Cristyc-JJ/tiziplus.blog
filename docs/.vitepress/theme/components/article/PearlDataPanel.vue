<script setup lang="ts">
export interface DataMetric {
  label: string;
  value: string;
  note?: string;
}

withDefaults(defineProps<{
  title?: string;
  badge?: string;
  metrics: DataMetric[];
}>(), {
  badge: '实证数据面板'
});
</script>

<template>
  <section class="pa-data-panel pe-glass-card" aria-label="核心数据面板">
    <div v-if="title || badge" class="pa-data-head">
      <span class="lg-pill lg-pill-blue">{{ badge }}</span>
      <strong v-if="title" class="pa-data-title">{{ title }}</strong>
    </div>
    <div class="pa-data-grid">
      <div v-for="(m, idx) in metrics" :key="idx" class="pa-data-cell">
        <span class="pa-data-label">{{ m.label }}</span>
        <strong class="pa-data-val">{{ m.value }}</strong>
        <small v-if="m.note" class="pa-data-note">{{ m.note }}</small>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pa-data-panel {
  margin: 26px 0;
  padding: 20px 22px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.88), rgba(248, 245, 240, 0.82));
}

.pa-data-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.pa-data-title {
  font-size: 15.5px;
  color: var(--ap-text);
}

.pa-data-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 12px;
}

.pa-data-cell {
  padding: 13px 15px;
  border-radius: 16px;
  background: var(--ap-bg);
  border: 1px solid var(--border-champagne);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pa-data-label {
  font-size: 12px;
  color: var(--ap-text-2);
}

.pa-data-val {
  font-size: 20px;
  font-weight: 800;
  color: var(--ap-text);
  line-height: 1.25;
}

.pa-data-note {
  font-size: 11.5px;
  color: var(--ap-accent-deep);
}
</style>
