<script setup lang="ts">
import { computed, ref } from 'vue';

const price = ref<number>(23.5);
const gb = ref<number>(120);
const mult = ref<number>(1);
const months = ref<number>(1);

const effectiveGb = computed(() => (gb.value > 0 && mult.value > 0 ? +(gb.value / mult.value).toFixed(1) : 0));
const perGb = computed(() => (effectiveGb.value > 0 && months.value > 0 ? (price.value / (effectiveGb.value * months.value)).toFixed(2) : '0.00'));
</script>

<template>
  <section class="lg-card" style="padding:22px;margin:22px 0;" aria-label="套餐单GB成本计算器">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
      <span class="lg-pill lg-pill-cyan">交互工具</span>
      <h3 style="margin:0 !important;">套餐真实每 GB 成本与倍率计算器</h3>
    </div>
    <div class="lg-grid-4">
      <label class="lg-field"><span>周期实付金额（元）</span><input v-model.number="price" type="number" min="1" step="0.5" /></label>
      <label class="lg-field"><span>每月标称流量（GB）</span><input v-model.number="gb" type="number" min="1" step="10" /></label>
      <label class="lg-field">
        <span>节点倍率</span>
        <select v-model.number="mult">
          <option :value="0.5">0.5x</option>
          <option :value="1">1x（标准）</option>
          <option :value="2">2x</option>
          <option :value="3">3x</option>
        </select>
      </label>
      <label class="lg-field">
        <span>付款周期</span>
        <select v-model.number="months">
          <option :value="1">月付 (1月)</option>
          <option :value="3">季付 (3月)</option>
          <option :value="12">年付 (12月)</option>
        </select>
      </label>
    </div>
    <div class="lg-kv-grid" style="margin-top:14px;margin-bottom:0;">
      <div class="lg-kv-item"><div class="lg-kv-label">每月实际有效流量</div><div class="lg-kv-val">{{ effectiveGb }} GB</div></div>
      <div class="lg-kv-item"><div class="lg-kv-label">真实每 GB 成本</div><div class="lg-kv-val" style="color:var(--lg-blue-deep);">¥{{ perGb }} / GB</div></div>
    </div>
  </section>
</template>

<style scoped>
.lg-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12.5px;
  color: var(--lg-text-2);
}
.lg-field input,
.lg-field select {
  padding: 9px 12px;
  border-radius: 12px;
  border: 1px solid var(--lg-border);
  background: #ffffff;
  color: var(--lg-text);
  font-size: 14px;
}
</style>
