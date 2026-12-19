<script setup lang="ts">
defineProps<{ links: { title: string; href: string; tag?: string }[] }>();
</script>

<template>
  <section class="lg-panel" style="padding:20px;margin-top:32px;" aria-label="相关阅读内链">
    <h3 style="margin:0 0 14px !important;font-size:16px !important;">相关阅读与专题推荐</h3>
    <div class="lg-grid-2" style="gap:12px;">
      <a
        v-for="l in links"
        :key="l.href"
        :href="l.href"
        class="lg-card"
        style="padding:12px 14px;display:flex;align-items:center;gap:8px;text-decoration:none;font-size:13.5px;font-weight:500;color:var(--lg-text);"
      >
        <span v-if="l.tag" class="lg-pill lg-pill-blue">{{ l.tag }}</span>
        <span>{{ l.title }}</span>
      </a>
    </div>
  </section>
</template>
