<script setup>
import { ref } from 'vue';
import CustomerList from '../components/CustomerList.vue';
import NavBar from '../components/NavBar.vue';
import { Icon } from "@iconify/vue";

const customersData = ref([
  { name: 'Ethan Harper', contact: '+1-555-123-4567', lastUpdate: '2 days ago' },
  { name: 'Olivia Bennett', contact: '+1-555-987-6543', lastUpdate: '1 week ago' },
  { name: 'Noah Carter', contact: '+1-555-246-8013', lastUpdate: '3 weeks ago' },
  { name: 'Ava Thompson', contact: '+1-555-135-7911', lastUpdate: '1 month ago' },
  { name: 'Liam Foster', contact: '+1-555-369-2580', lastUpdate: '2 months ago' },
]);

// For search input
const searchTerm = ref(''); 
</script>

<template>
  <div class="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden font-display bg-background-light">
    
    <header class="sticky top-0 z-10 bg-background-light/80 backdrop-blur-sm">
      <div class="flex items-center justify-between p-4">
        <div class="w-10"></div>
        <h1 class="text-lg font-bold text-black flex-1 text-center">Customers</h1>
        <button class="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white">
          <Icon icon="lucide:plus" />
        </button>
      </div>

      <div class="px-4 pb-4">
        <div class="relative">
          <Icon icon="lucide:search" class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-black/50" />
          <input 
            v-model="searchTerm"
            class="w-full rounded-lg border-none bg-black/10 pl-10 pr-4 py-2.5 text-black placeholder:text-black/50 focus:ring-2 focus:ring-primary" 
            placeholder="Search customers" 
            type="text"
          />
        </div>
      </div>

      <!-- <div class="flex gap-2 px-4 pb-3 overflow-x-auto">
        <button class="flex items-center justify-center gap-x-2 rounded-full bg-primary/20 px-4 py-1.5 text-primary">
          <span class="text-sm font-medium">All</span>
          <span class="material-symbols-outlined text-xl">arrow_drop_down</span>
        </button>
        <button class="flex items-center justify-center gap-x-2 rounded-full bg-primary/20 px-4 py-1.5 text-primary">
          <span class="text-sm font-medium">Active</span>
          <span class="material-symbols-outlined text-xl">arrow_drop_down</span>
        </button>
      </div> -->
    </header>
    
    <main class="flex-grow">
      <CustomerList :customers="customersData" />
    </main>

    <footer class="sticky bottom-0 border-t border-black/10 bg-background-light/80 backdrop-blur-sm pb-safe">
      <NavBar />
    </footer>
  </div>
</template>

<style scoped>
/* These styles are necessary for the appearance of the Material Symbols icons and structure */
.material-symbols-outlined {
    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24
}
.min-h-screen {
    min-height: max(884px, 100dvh);
}
</style>