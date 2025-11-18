<script setup>
import { Icon } from "@iconify/vue";

// Define props expected by the component
const props = defineProps({
  customerName: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  lastVisit: {
    type: String,
    default: 'N/A'
  }
});
</script>

<template>
  <div class="flex items-center gap-4 p-3 rounded-lg bg-white">
    <img 
      :alt="customerName" 
      :src="imageUrl" 
      class="w-12 h-12 rounded-full object-cover"
    />
    <div class="flex-1">
      <p class="font-semibold text-slate-900">{{ customerName }}</p>
      <p class="text-sm text-slate-500">Last Visit: {{ lastVisit }}</p>
    </div>
    <button class="text-slate-400">
      <chevron-right />
    </button>
  </div>
</template>
