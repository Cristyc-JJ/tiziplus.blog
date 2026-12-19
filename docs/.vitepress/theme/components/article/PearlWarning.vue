<script setup lang="ts">
import PearlWarningPanel from '../PearlWarningPanel.vue';

defineProps<{
  title?: string;
  items?: string[];
}>();
</script>

<template>
  <PearlWarningPanel :title="title" :items="items">
    <slot />
  </PearlWarningPanel>
</template>
