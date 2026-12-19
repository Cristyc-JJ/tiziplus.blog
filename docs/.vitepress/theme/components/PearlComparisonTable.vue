<script setup lang="ts">
withDefaults(defineProps<{
  title?: string;
  headers: string[];
  rows: string[][];
  highlightCol?: number;
}>(), {
  highlightCol: -1
});
</script>

<template>
  <section class="pe-table-wrap" aria-label="对照表格">
    <div v-if="title" class="pe-table-head">{{ title }}</div>
    <div class="pe-table-scroll">
      <table class="pe-table">
        <thead>
          <tr>
            <th v-for="(h, i) in headers" :key="i" :class="{ 'is-highlight': i === highlightCol }">{{ h }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, rIdx) in rows" :key="rIdx">
            <td v-for="(cell, cIdx) in row" :key="cIdx" :class="{ 'is-highlight': cIdx === highlightCol }">
              {{ cell }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.pe-table-wrap {
  margin: 26px 0;
  border-radius: var(--r-card);
  border: 1px solid var(--border-champagne);
  background: var(--glass-content);
  box-shadow: var(--sh-content);
  overflow: hidden;
}

.pe-table-head {
  padding: 14px 20px;
  font-size: 14.5px;
  font-weight: 700;
  color: var(--ap-text);
  border-bottom: 1px solid var(--border-champagne);
  background: rgba(248, 245, 240, 0.85);
}

.pe-table-scroll {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.pe-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 600px;
  margin: 0 !important;
  border: none !important;
  box-shadow: none !important;
}

.pe-table th,
.pe-table td {
  padding: 14px 18px;
  text-align: left;
  border-bottom: 1px solid var(--border-champagne);
  font-size: 14px;
  line-height: 1.6;
}

.pe-table th {
  background: rgba(240, 238, 233, 0.72);
  color: var(--ap-text-2);
  font-weight: 650;
}

.pe-table tr:last-child td {
  border-bottom: none;
}

.pe-table .is-highlight {
  background: rgba(168, 216, 200, 0.14);
  font-weight: 600;
}
</style>
