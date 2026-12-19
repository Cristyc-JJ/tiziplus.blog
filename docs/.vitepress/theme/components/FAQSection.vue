<script setup lang="ts">
import { ref } from 'vue';
defineProps<{ items: { q: string; a: string }[] }>();
const openIdx = ref<number | null>(0);
</script>

<template>
  <div style="display:flex;flex-direction:column;gap:12px;margin:20px 0;">
    <div v-for="(it, idx) in items" :key="idx" class="lg-panel" style="overflow:hidden;">
      <button
        type="button"
        style="width:100%;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 20px;border:none;background:transparent;text-align:left;font-size:15px;font-weight:600;color:var(--lg-text);cursor:pointer;"
        @click="openIdx = openIdx === idx ? null : idx"
      >
        <span>{{ it.q }}</span>
        <span style="color:var(--lg-blue);font-size:18px;">{{ openIdx === idx ? '−' : '+' }}</span>
      </button>
      <div v-show="openIdx === idx" style="padding:0 20px 16px;font-size:14px;line-height:1.78;color:var(--lg-text-2);">
        {{ it.a }}
      </div>
    </div>
  </div>
</template>
