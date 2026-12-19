<script setup lang="ts">
withDefaults(defineProps<{
  title?: string;
  badge?: string;
  tone?: 'mint' | 'lavender' | 'champagne';
}>(), {
  badge: '核心洞察',
  tone: 'mint'
});
</script>

<template>
  <aside :class="['pa-insight', `pa-tone-${tone}`]" aria-label="编辑洞察">
    <div class="pa-insight-head">
      <span class="pa-insight-badge">{{ badge }}</span>
      <strong v-if="title" class="pa-insight-title">{{ title }}</strong>
    </div>
    <div class="pa-insight-body">
      <slot />
    </div>
  </aside>
</template>

<style scoped>
.pa-insight {
  margin: 26px 0;
  padding: 18px 22px;
  border-radius: var(--r-card);
  border-left: 4px solid var(--ap-accent);
  border-top: 1px solid var(--border-champagne);
  border-right: 1px solid var(--border-champagne);
  border-bottom: 1px solid var(--border-champagne);
  box-shadow: var(--sh-content);
}

.pa-tone-mint {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(168, 216, 200, 0.14));
}

.pa-tone-lavender {
  border-left-color: var(--ap-lavender);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(200, 185, 232, 0.16));
}

.pa-tone-champagne {
  border-left-color: var(--ap-champagne);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(217, 203, 185, 0.2));
}

.pa-insight-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.pa-insight-badge {
  font-size: 11px;
  font-weight: 750;
  color: var(--ap-accent-deep);
  background: #ffffff;
  border: 1px solid var(--border-champagne);
  padding: 2px 9px;
  border-radius: 999px;
}

.pa-insight-title {
  font-size: 15.5px;
  color: var(--ap-text);
}

.pa-insight-body :deep(p:first-child) {
  margin-top: 0;
}

.pa-insight-body :deep(p:last-child) {
  margin-bottom: 0;
}
</style>
