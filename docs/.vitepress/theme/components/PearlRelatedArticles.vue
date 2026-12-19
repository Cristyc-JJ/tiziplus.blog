<script setup lang="ts">
export interface RelatedLink {
  title: string;
  href: string;
  tag?: string;
}

withDefaults(defineProps<{
  title?: string;
  links: RelatedLink[];
}>(), {
  title: '延伸阅读索引'
});
</script>

<template>
  <section v-if="links.length" class="pe-related" aria-label="延伸阅读索引">
    <div class="pe-related-head">
      <span class="pe-related-eyebrow">FURTHER READING</span>
      <h3 class="pe-related-title">{{ title }}</h3>
    </div>
    <div class="pe-related-grid">
      <a v-for="l in links" :key="l.href" :href="l.href" class="pe-related-item pe-glass-card">
        <span v-if="l.tag" class="lg-pill lg-pill-blue">{{ l.tag }}</span>
        <span class="pe-related-name">{{ l.title }}</span>
        <span class="pe-related-arrow">→</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.pe-related {
  margin: 0;
}

.pe-related-head {
  margin-bottom: 12px;
}

.pe-related-eyebrow {
  display: block;
  font-size: 11px;
  font-weight: 750;
  letter-spacing: 0.08em;
  color: var(--ap-accent-deep);
  margin-bottom: 3px;
}

.pe-related-title {
  margin: 0 !important;
  font-size: 18px !important;
}

.pe-related-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.pe-related-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 13px 16px;
  text-decoration: none !important;
  color: var(--ap-text) !important;
}

.pe-related-name {
  flex: 1;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.45;
}

.pe-related-arrow {
  color: var(--ap-accent-deep);
  font-weight: 700;
}

@media (max-width: 768px) {
  .pe-related-grid {
    grid-template-columns: 1fr;
  }
}
</style>
