<script setup lang="ts">
import PearlRankingPanel from './PearlRankingPanel.vue';

defineProps<{
  rankingId?: string;
}>();
</script>

<template>
  <PearlRankingPanel :ranking-id="rankingId" />
</template>
