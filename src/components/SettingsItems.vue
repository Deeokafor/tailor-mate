<template>
  <RouterLink :to="to" class="flex items-center gap-4 bg-white p-4 min-h-14 justify-between rounded-xl">
    <div class="flex items-center gap-4">
      <div class="text-primary flex items-center justify-center rounded-lg bg-primary/20 shrink-0 size-10">
        <Icon :icon="icon" />
      </div>
      <p class="text-zinc-800 text-base font-normal leading-normal flex-1 truncate">{{ title }}</p>
    </div>
    <div class="shrink-0">
      <div class="text-zinc-400 flex size-7 items-center justify-center">
        <ChevronRight />
      </div>
    </div>
  </RouterLink>
</template>

<script setup>
import { defineProps } from 'vue';
import { RouterLink } from 'vue-router';
import { Icon } from "@iconify/vue";

defineProps({
  icon: {
    type: String,
    required: true, 
  },
  title: {
    type: String,
    required: true, 
  },
  to: {
    type: String,
    required: true, 
  },
});
</script>