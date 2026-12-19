<script setup lang="ts">
export interface FlowNode {
  step: string;
  title: string;
  detail: string;
  branch?: string;
}

withDefaults(defineProps<{
  title?: string;
  badge?: string;
  nodes: FlowNode[];
}>(), {
  badge: '可视化决策流'
});
</script>

<template>
  <section class="pa-flow pe-glass-card" aria-label="决策与诊断流程图">
    <div v-if="title || badge" class="pa-flow-head">
      <span class="lg-pill lg-pill-cyan">{{ badge }}</span>
      <strong v-if="title" class="pa-flow-title">{{ title }}</strong>
    </div>

    <div class="pa-flow-track">
      <div v-for="(n, idx) in nodes" :key="idx" class="pa-flow-item">
        <div class="pa-flow-box">
          <div class="pa-flow-step">{{ n.step }}</div>
          <div class="pa-flow-name">{{ n.title }}</div>
          <p class="pa-flow-desc">{{ n.detail }}</p>
          <div v-if="n.branch" class="pa-flow-branch">{{ n.branch }}</div>
        </div>
        <div v-if="idx < nodes.length - 1" class="pa-flow-arrow" aria-hidden="true">→</div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pa-flow {
  margin: 28px 0;
  padding: 20px 22px;
}

.pa-flow-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.pa-flow-title {
  font-size: 15.5px;
  color: var(--ap-text);
}

.pa-flow-track {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 10px;
}

.pa-flow-item {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1 1 190px;
}

.pa-flow-box {
  flex: 1;
  height: 100%;
  padding: 14px 16px;
  border-radius: 16px;
  background: var(--ap-bg);
  border: 1px solid var(--border-champagne);
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.pa-flow-step {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: var(--ap-accent-deep);
}

.pa-flow-name {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--ap-text);
}

.pa-flow-desc {
  margin: 0 !important;
  font-size: 13px !important;
  line-height: 1.6 !important;
  color: var(--ap-text-2) !important;
}

.pa-flow-branch {
  margin-top: auto;
  padding-top: 6px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--ap-accent-deep);
}

.pa-flow-arrow {
  font-size: 18px;
  font-weight: 700;
  color: var(--ap-accent);
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .pa-flow-track {
    flex-direction: column;
  }
  .pa-flow-item {
    flex-direction: column;
    align-items: stretch;
  }
  .pa-flow-arrow {
    text-align: center;
    transform: rotate(90deg);
  }
}
</style>
