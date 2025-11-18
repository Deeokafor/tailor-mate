<template>
  <ul class="divide-y divide-black/10">
    <CustomerListItem 
      v-for="customer in customers"
      :key="customer.name"
      :name="customer.name"
      :contact="customer.contact"
      :last-update="customer.lastUpdate"
    />
  </ul>
</template>

<script setup>
import { defineProps } from 'vue';
import CustomerListItem from './CustomerListItem.vue'; // Assume relative path

const props = defineProps({
  customers: {
    type: Array,
    required: true
  }
});
</script>