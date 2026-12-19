<script setup lang="ts">
import { ref } from 'vue';

export interface FaqItem {
  q: string;
  a: string;
}

withDefaults(defineProps<{
  title?: string;
  items: FaqItem[];
}>(), {
  title: '常见问题解答（FAQ）'
});

const openIdx = ref<number | null>(0);
</script>

<template>
  <section v-if="items.length" class="pe-faq" aria-label="常见问题">
    <div class="pe-faq-head">
      <span class="pe-faq-eyebrow">EDITORIAL FAQ</span>
      <h2 class="pe-faq-title">{{ title }}</h2>
    </div>

    <div class="pe-faq-list">
      <div v-for="(it, idx) in items" :key="idx" class="pe-faq-item pe-glass-card">
        <button
          type="button"
          class="pe-faq-q"
          :aria-expanded="openIdx === idx"
          @click="openIdx = openIdx === idx ? null : idx"
        >
          <span>{{ it.q }}</span>
          <span class="pe-faq-icon">{{ openIdx === idx ? '−' : '+' }}</span>
        </button>
        <div v-show="openIdx === idx" class="pe-faq-a">
          {{ it.a }}
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pe-faq {
  margin: 28px 0 0;
}

.pe-faq-head {
  margin-bottom: 14px;
}

.pe-faq-eyebrow {
  display: block;
  font-size: 11px;
  font-weight: 750;
  letter-spacing: 0.08em;
  color: var(--ap-accent-deep);
  margin-bottom: 4px;
}

.pe-faq-title {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 20px !important;
}

.pe-faq-title::before {
  display: none !important;
}

.pe-faq-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.pe-faq-item {
  padding: 0;
}

.pe-faq-q {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  border: none;
  background: transparent;
  text-align: left;
  font-size: 15px;
  font-weight: 650;
  color: var(--ap-text);
  cursor: pointer;
}

.pe-faq-icon {
  font-size: 18px;
  font-weight: 700;
  color: var(--ap-accent-deep);
  flex-shrink: 0;
}

.pe-faq-a {
  padding: 0 20px 18px;
  font-size: 14.5px;
  line-height: 1.8;
  color: var(--ap-text-2);
}
</style>
