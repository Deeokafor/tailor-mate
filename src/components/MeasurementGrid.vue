<template>
  <div class="space-y-4">
    <h3 class="text-lg font-bold text-zinc-900">Measurements</h3>
    <div class="grid grid-cols-2 gap-4">
      <div v-for="m in measurements" :key="m.label" class="bg-white/50 p-4 rounded-lg">
        <p class="text-sm text-zinc-500">{{ m.label }}</p>
        <p class="text-lg font-medium text-zinc-900">{{ m.value }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  measurements: {
    type: Array,
    required: true,
    // Expected format: [{ label: 'Chest', value: '36"' }, ...]
  }
});
</script>