<script setup lang="ts">
export interface CaseItem {
  label: string;
  value: string;
}

withDefaults(defineProps<{
  badge?: string;
  title: string;
  scenario: string;
  specs: CaseItem[];
  conclusion: string;
}>(), {
  badge: '真实场景案例'
});
</script>

<template>
  <article class="pa-case pe-glass-card" aria-label="场景案例分析">
    <div class="pa-case-head">
      <span class="lg-pill lg-pill-silver">{{ badge }}</span>
      <h3 class="pa-case-title">{{ title }}</h3>
    </div>
    <p class="pa-case-scenario">{{ scenario }}</p>
    <div class="pa-case-specs">
      <div v-for="(s, idx) in specs" :key="idx" class="pa-case-spec">
        <span>{{ s.label }}</span>
        <strong>{{ s.value }}</strong>
      </div>
    </div>
    <div class="pa-case-conclusion">
      <strong>匹配建议：</strong>{{ conclusion }}
    </div>
  </article>
</template>

<style scoped>
.pa-case {
  margin: 26px 0;
  padding: 20px 24px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(217, 203, 185, 0.14));
}

.pa-case-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.pa-case-title {
  margin: 0 !important;
  font-size: 17px !important;
}

.pa-case-scenario {
  margin: 0 0 14px !important;
  font-size: 14.5px !important;
  line-height: 1.75 !important;
  color: var(--ap-text-2) !important;
}

.pa-case-specs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}

.pa-case-spec {
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid var(--border-champagne);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.pa-case-spec span {
  font-size: 11.5px;
  color: var(--ap-text-2);
}

.pa-case-spec strong {
  font-size: 13.5px;
  color: var(--ap-text);
}

.pa-case-conclusion {
  padding: 10px 14px;
  border-radius: 12px;
  background: rgba(168, 216, 200, 0.18);
  font-size: 13.5px;
  color: var(--ap-text);
}
</style>
