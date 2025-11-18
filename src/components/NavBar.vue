<template>
  <nav class="sticky bottom-0 bg-background-light border-t border-slate-200">
    <div class="flex justify-around p-2">
      <RouterLink class="flex flex-col items-center gap-1 p-2 rounded-lg text-primary" to="">
        <Icon icon="lucide:layout-dashboard" />
        <span class="text-xs font-medium">Dashboard</span>
      </RouterLink>
      
      <a class="flex flex-col items-center gap-1 p-2 rounded-lg text-slate-500 hover:text-primary transition-colors" href="#">
        <Icon icon="lucide:users" />
        <span class="text-xs font-medium">Customers</span>
      </a>
      
      <a class="flex flex-col items-center gap-1 p-2 rounded-lg text-slate-500 hover:text-primary transition-colors" href="#">
        <Icon icon="lucide:settings" />
        <span class="text-xs font-medium">Settings</span>
      </a>
    </div>
  </nav>
</template>

<script setup>
import { Icon } from "@iconify/vue";
</script>