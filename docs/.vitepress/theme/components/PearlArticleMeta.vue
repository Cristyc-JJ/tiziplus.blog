<script setup lang="ts">
import { ref } from 'vue';
import { useData } from 'vitepress';
import { usePearlTemplate } from '../composables/usePearlTemplate';

withDefaults(defineProps<{
  mins?: number;
}>(), {
  mins: 5
});

const { frontmatter } = useData();
const { templateLabel } = usePearlTemplate();
const scale = ref<'sm' | 'md' | 'lg'>('md');

function setScale(s: 'sm' | 'md' | 'lg') {
  scale.value = s;
  const map = { sm: '15.5px', md: '16.5px', lg: '18px' };
  if (typeof document !== 'undefined') {
    document.documentElement.style.setProperty('--tp-doc-font-size', map[s]);
  }
}
</script>

<template>
  <div class="pe-meta-bar">
    <div class="pe-meta-tags">
      <span v-if="frontmatter.category" class="lg-pill lg-pill-blue">{{ frontmatter.category }}</span>
      <span class="lg-pill lg-pill-cyan">{{ templateLabel }}</span>
      <span v-if="frontmatter.updatedAt" class="pe-meta-stat">
        核验更新：<strong>{{ String(frontmatter.updatedAt).slice(0, 10) }}</strong>
      </span>
      <span class="pe-meta-stat">预计阅读：<strong>{{ mins }} 分钟</strong></span>
    </div>
    <div class="pe-scale-switch" role="group" aria-label="正文字号调节">
      <button type="button" class="pe-scale-btn" :class="{ active: scale === 'sm' }" @click="setScale('sm')">紧凑</button>
      <button type="button" class="pe-scale-btn" :class="{ active: scale === 'md' }" @click="setScale('md')">标准</button>
      <button type="button" class="pe-scale-btn" :class="{ active: scale === 'lg' }" @click="setScale('lg')">大号</button>
    </div>
  </div>
</template>

<style scoped>
.pe-meta-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.pe-meta-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
}

.pe-meta-stat {
  font-size: 12.5px;
  color: var(--ap-text-2);
  white-space: nowrap;
}

.pe-meta-stat strong {
  color: var(--ap-text);
  font-weight: 600;
}

.pe-scale-switch {
  display: inline-flex;
  gap: 3px;
  padding: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid var(--border-champagne);
}

.pe-scale-btn {
  border: none;
  background: transparent;
  color: var(--ap-text-2);
  font-size: 12px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pe-scale-btn.active {
  background: var(--ap-accent);
  color: #ffffff;
}
</style>
