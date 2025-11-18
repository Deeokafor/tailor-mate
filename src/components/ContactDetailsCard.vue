<template>
  <div class="space-y-4">
    <h3 class="text-lg font-bold text-zinc-900">Contact Details</h3>
    <div class="bg-white/50 rounded-lg divide-y divide-zinc-200">
      
      <div class="p-4 grid grid-cols-3 gap-4 items-center">
        <span class="font-medium text-zinc-500">Phone</span>
        <span class="col-span-2 text-zinc-900">{{ phone }}</span>
      </div>
      
      <div class="p-4 grid grid-cols-3 gap-4 items-center">
        <span class="font-medium text-zinc-500">Address</span>
        <span class="col-span-2 text-zinc-900">{{ address }}</span>
      </div>
      
      <div class="p-4 grid grid-cols-3 gap-4 items-center">
        <span class="font-medium text-zinc-500">Email</span>
        <span class="col-span-2 text-zinc-900">{{ email }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  phone: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  }
});
</script>