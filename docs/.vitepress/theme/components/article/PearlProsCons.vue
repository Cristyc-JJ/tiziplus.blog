<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug } from '../../data/brands';

const props = defineProps<{
  slug?: string;
  prosTitle?: string;
  consTitle?: string;
  pros?: string[];
  cons?: string[];
}>();

const brand = computed(() => (props.slug ? getBrandBySlug(props.slug) : undefined));
const resolvedPros = computed(() => props.pros || brand.value?.advantages || []);
const resolvedCons = computed(() => props.cons || brand.value?.limitations || []);
</script>

<template>
  <section v-if="resolvedPros.length || resolvedCons.length" class="pa-proscons" aria-label="优势与局限对比">
    <div class="pa-pc-col pe-glass-card pa-pc-pros">
      <div class="pa-pc-head">
        <span class="lg-pill lg-pill-blue">已确认优势</span>
        <strong v-if="prosTitle">{{ prosTitle }}</strong>
      </div>
      <ul>
        <li v-for="(p, i) in resolvedPros" :key="i">{{ p }}</li>
      </ul>
    </div>

    <div class="pa-pc-col pe-glass-card pa-pc-cons">
      <div class="pa-pc-head">
        <span class="lg-pill lg-pill-rose">局限与待核实</span>
        <strong v-if="consTitle">{{ consTitle }}</strong>
      </div>
      <ul>
        <li v-for="(c, i) in resolvedCons" :key="i">{{ c }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.pa-proscons {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin: 26px 0;
}

.pa-pc-col {
  padding: 20px 22px;
}

.pa-pc-pros {
  border-color: var(--border-mint);
}

.pa-pc-cons {
  border-color: rgba(232, 191, 194, 0.72);
}

.pa-pc-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.pa-pc-col ul {
  margin: 0 !important;
  padding-left: 1.25em !important;
}

.pa-pc-col li {
  margin: 7px 0 !important;
  font-size: 14.5px !important;
  line-height: 1.7 !important;
}

@media (max-width: 768px) {
  .pa-proscons {
    grid-template-columns: 1fr;
  }
}
</style>
