<script setup lang="ts">
withDefaults(defineProps<{
  title: string;
  badge?: string;
  tone?: 'mint' | 'lavender' | 'champagne';
}>(), {
  badge: '知识卡片',
  tone: 'mint'
});
</script>

<template>
  <aside :class="['pe-knowledge', `pe-tone-${tone}`]">
    <div class="pe-knowledge-head">
      <span class="pe-knowledge-badge">{{ badge }}</span>
      <h3 class="pe-knowledge-title">{{ title }}</h3>
    </div>
    <div class="pe-knowledge-body">
      <slot />
    </div>
  </aside>
</template>

<style scoped>
.pe-knowledge {
  margin: 26px 0;
  padding: 20px 24px;
  border-radius: var(--r-card);
  border: 1px solid var(--border-champagne);
  box-shadow: var(--sh-content);
}

.pe-tone-mint {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.88), rgba(168, 216, 200, 0.16));
  border-color: var(--border-mint);
}

.pe-tone-lavender {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.88), rgba(200, 185, 232, 0.18));
}

.pe-tone-champagne {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.88), rgba(217, 203, 185, 0.22));
}

.pe-knowledge-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.pe-knowledge-badge {
  font-size: 11px;
  font-weight: 750;
  padding: 3px 9px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid var(--border-champagne);
  color: var(--ap-accent-deep);
}

.pe-knowledge-title {
  margin: 0 !important;
  font-size: 17px !important;
  font-weight: 750 !important;
  color: var(--ap-text);
}

.pe-knowledge-body :deep(p:first-child) {
  margin-top: 0;
}

.pe-knowledge-body :deep(p:last-child) {
  margin-bottom: 0;
}
</style>
