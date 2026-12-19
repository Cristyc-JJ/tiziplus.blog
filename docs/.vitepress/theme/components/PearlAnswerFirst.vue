<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import { usePearlTemplate } from '../composables/usePearlTemplate';

const props = withDefaults(defineProps<{
  title?: string;
  summary?: string;
  points?: string[];
}>(), {});

const { frontmatter } = useData();
const { template } = usePearlTemplate();

const heading = computed(() => {
  if (props.title) return props.title;
  if (template.value === 'ranking') return 'Answer-First · 本榜核心结论';
  if (template.value === 'brand') return '档案摘要 · 品牌定位与核验结论';
  return '概念摘要 · 本文核心要点';
});

const body = computed(() => props.summary || frontmatter.value.description || '');
</script>

<template>
  <section v-if="body" class="pe-answer" aria-label="核心摘要">
    <div class="pe-answer-rail" aria-hidden="true"></div>
    <div class="pe-answer-body">
      <div class="pe-answer-head">
        <span class="pe-answer-badge">{{ heading }}</span>
        <span class="pe-answer-basis">资料口径：公开接口与文档核验</span>
      </div>
      <p class="pe-answer-text">{{ body }}</p>
      <ul v-if="points?.length" class="pe-answer-points">
        <li v-for="(pt, i) in points" :key="i">{{ pt }}</li>
      </ul>
      <slot />
    </div>
  </section>
</template>

<style scoped>
.pe-answer {
  position: relative;
  display: flex;
  margin: 24px 0 32px;
  border-radius: var(--r-card);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.86), rgba(168, 216, 200, 0.14));
  border: 1px solid var(--border-mint);
  box-shadow: var(--sh-content);
  overflow: hidden;
}

.pe-answer-rail {
  width: 6px;
  flex-shrink: 0;
  background: linear-gradient(180deg, var(--ap-accent), var(--ap-lavender));
}

.pe-answer-body {
  flex: 1;
  padding: 20px 24px;
}

.pe-answer-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.pe-answer-badge {
  font-size: 12.5px;
  font-weight: 750;
  color: var(--ap-accent-deep);
  letter-spacing: 0.02em;
}

.pe-answer-basis {
  font-size: 12px;
  color: var(--ap-text-2);
}

.pe-answer-text {
  margin: 0 !important;
  font-size: 15.5px !important;
  line-height: 1.82 !important;
  color: var(--ap-text) !important;
}

.pe-answer-points {
  margin: 12px 0 0 !important;
  padding-left: 1.25em;
}

.pe-answer-points li {
  margin: 6px 0 !important;
  font-size: 14.5px !important;
}

@media (max-width: 768px) {
  .pe-answer-body {
    padding: 16px 18px;
  }
}
</style>
