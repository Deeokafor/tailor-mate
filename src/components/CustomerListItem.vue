<template>
  <li class="px-4 py-3.5">
    <div class="flex items-center justify-between gap-4">
      <div class="flex-grow">
        <p class="font-semibold text-black">{{ name }}</p>
        <p class="text-sm text-black/60">{{ contact }}</p>
      </div>
      <div class="shrink-0">
        <p class="text-sm text-black/60">Updated {{ lastUpdate }}</p>
      </div>
    </div>
  </li>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  name: {
    type: String,
    required: true
  },
  contact: {
    type: String,
    required: true
  },
  lastUpdate: {
    type: String,
    required: true
  }
});
</script>