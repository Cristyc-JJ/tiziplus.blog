<script setup lang="ts">
import { computed } from 'vue';
import brandHistoryRaw from '../../../../../data/brand-history.json';

export interface TimelineEntry {
  date: string;
  title?: string;
  event: string;
}

const props = defineProps<{
  title?: string;
  slug?: string;
  items?: TimelineEntry[];
}>();

const resolvedItems = computed<TimelineEntry[]>(() => {
  if (props.items?.length) return props.items;
  const history = brandHistoryRaw as { slug: string; name: string; timeline: { date: string; event: string }[] }[];
  if (props.slug) {
    const found = history.find((h) => h.slug === props.slug);
    return found ? found.timeline : [];
  }
  return history.slice(0, 6).flatMap((h) =>
    (h.timeline || []).slice(0, 1).map((t) => ({
      date: t.date,
      title: h.name,
      event: t.event
    }))
  );
});
</script>

<template>
  <section v-if="resolvedItems.length" class="pa-timeline pe-glass-card" aria-label="资料核验时间线">
    <div class="pa-tl-head">
      <span class="lg-pill lg-pill-silver">核验与变更时间线</span>
      <strong v-if="title">{{ title }}</strong>
    </div>
    <ol class="pa-tl-list">
      <li v-for="(it, idx) in resolvedItems" :key="idx" class="pa-tl-row">
        <span class="pa-tl-dot" aria-hidden="true"></span>
        <div class="pa-tl-date">{{ it.date }}</div>
        <div class="pa-tl-content">
          <strong v-if="it.title">{{ it.title }} · </strong>{{ it.event }}
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.pa-timeline {
  margin: 26px 0;
  padding: 20px 24px;
}

.pa-tl-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.pa-tl-list {
  list-style: none !important;
  padding: 0 0 0 14px !important;
  margin: 0 !important;
  border-left: 2px solid var(--border-champagne);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pa-tl-row {
  position: relative;
  margin: 0 !important;
  padding-left: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px 12px;
  font-size: 14px !important;
}

.pa-tl-dot {
  position: absolute;
  left: -20px;
  top: 7px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--ap-accent);
  border: 2px solid #ffffff;
}

.pa-tl-date {
  font-weight: 700;
  color: var(--ap-accent-deep);
  flex-shrink: 0;
}

.pa-tl-content {
  color: var(--ap-text-2);
}
</style>
