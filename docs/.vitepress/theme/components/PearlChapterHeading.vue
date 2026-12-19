<script setup lang="ts">
withDefaults(defineProps<{
  number?: string;
  title: string;
  lead?: string;
  tag?: string;
  id?: string;
}>(), {
  number: '01'
});
</script>

<template>
  <header class="pe-chapter-head">
    <div class="pe-chapter-meta">
      <span class="pe-chapter-num">CHAPTER {{ number }}</span>
      <span v-if="tag" class="lg-pill lg-pill-silver">{{ tag }}</span>
    </div>
    <h2 :id="id" class="pe-chapter-title">{{ title }}</h2>
    <p v-if="lead" class="pe-chapter-lead">{{ lead }}</p>
  </header>
</template>

<style scoped>
.pe-chapter-head {
  margin: 44px 0 22px;
  padding-top: 26px;
  border-top: 1px solid var(--border-champagne);
}

.pe-chapter-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.pe-chapter-num {
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--ap-accent-deep);
}

.pe-chapter-title {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 26px !important;
}

.pe-chapter-title::before {
  display: none !important;
}

.pe-chapter-lead {
  margin: 10px 0 0 !important;
  font-size: 15px !important;
  color: var(--ap-text-2) !important;
  line-height: 1.75 !important;
}
</style>
