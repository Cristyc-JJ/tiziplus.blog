<script setup lang="ts">
withDefaults(defineProps<{
  title?: string;
  items?: string[];
}>(), {
  title: '避坑提示与核验注意'
});
</script>

<template>
  <aside class="pe-warning" aria-label="避坑提示">
    <div class="pe-warning-head">
      <span class="lg-pill lg-pill-rose">风险与避坑提示</span>
      <strong class="pe-warning-title">{{ title }}</strong>
    </div>
    <ul v-if="items?.length" class="pe-warning-list">
      <li v-for="(it, idx) in items" :key="idx">{{ it }}</li>
    </ul>
    <div class="pe-warning-slot">
      <slot />
    </div>
  </aside>
</template>

<style scoped>
.pe-warning {
  margin: 26px 0;
  padding: 20px 24px;
  border-radius: var(--r-card);
  border: 1px solid rgba(232, 191, 194, 0.72);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.88), rgba(232, 191, 194, 0.16));
  box-shadow: var(--sh-content);
}

.pe-warning-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.pe-warning-title {
  font-size: 16px;
  color: #5b2e33;
}

.pe-warning-list {
  margin: 8px 0 0 !important;
  padding-left: 1.3em;
}

.pe-warning-list li {
  margin: 6px 0 !important;
  font-size: 14.5px !important;
  color: var(--ap-text);
}
</style>
