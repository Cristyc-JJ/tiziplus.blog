<script setup lang="ts">
export interface StepItem {
  title: string;
  detail: string;
  note?: string;
}

withDefaults(defineProps<{
  heading?: string;
  steps: StepItem[];
}>(), {
  heading: '标准操作步骤'
});
</script>

<template>
  <section class="pe-steps" aria-label="操作步骤">
    <h3 class="pe-steps-heading">{{ heading }}</h3>
    <ol class="pe-steps-list">
      <li v-for="(s, idx) in steps" :key="idx" class="pe-step-card pe-glass-card">
        <div class="pe-step-num">{{ String(idx + 1).padStart(2, '0') }}</div>
        <div class="pe-step-content">
          <div class="pe-step-title">{{ s.title }}</div>
          <p class="pe-step-detail">{{ s.detail }}</p>
          <div v-if="s.note" class="pe-step-note">提示：{{ s.note }}</div>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.pe-steps {
  margin: 28px 0;
}

.pe-steps-heading {
  margin: 0 0 14px !important;
  font-size: 19px !important;
}

.pe-steps-list {
  list-style: none !important;
  padding: 0 !important;
  margin: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pe-step-card {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 18px 20px;
  margin: 0 !important;
}

.pe-step-num {
  width: 34px;
  height: 34px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--ap-accent), var(--ap-mint));
  color: #ffffff;
  font-size: 13px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pe-step-content {
  flex: 1;
  min-width: 0;
}

.pe-step-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--ap-text);
  margin-bottom: 4px;
}

.pe-step-detail {
  margin: 0 !important;
  font-size: 14.5px !important;
  line-height: 1.75 !important;
  color: var(--ap-text-2) !important;
}

.pe-step-note {
  margin-top: 8px;
  padding: 6px 10px;
  border-radius: 10px;
  background: var(--ap-bg);
  font-size: 12.5px;
  color: var(--ap-accent-deep);
}
</style>
