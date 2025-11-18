<script setup>
import { ref } from 'vue';
import { Icon } from "@iconify/vue";


// --- Form State ---
const shopDetails = ref({
  name: 'The Stitch & Seam',
  address: '123 Main Street, Suite 4B, Metropolis, 10101',
  email: 'contact@stitchandseam.com',
});

// --- Action Handlers ---
const handleBack = () => {
  console.log('Navigating back to settings...');
  // Example: router.back();
};

const handleSaveChanges = () => {
  console.log('Saving changes:', shopDetails.value);
  // API call to update shop details here
};
</script>

<template>
  <div class="relative mx-auto flex h-auto min-h-screen w-full max-w-md flex-col bg-background-light group/design-root overflow-y-auto font-display">
    
    <div class="flex-1">
      
      <header class="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-slate-200/80 bg-background-light/80 px-4 backdrop-blur-sm">
        <button @click="handleBack" class="flex size-10 shrink-0 items-center justify-center rounded-full text-slate-600 hover:bg-slate-200/60">
          <ArrowLeft />
        </button>
        <h1 class="flex-1 text-center text-lg font-bold text-slate-800">Edit Shop Details</h1>
        <div class="w-10"></div>
      </header>
      
      <main class="flex flex-col gap-4 p-4">
        
        <div class="flex flex-col">
          <label class="mb-2 text-sm font-medium text-slate-600" for="store-name">Store Name</label>
          <input 
            class="form-input h-14 w-full rounded-lg border-slate-300 bg-white p-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-primary" 
            id="store-name" 
            type="text" 
            v-model="shopDetails.name"
          />
        </div>
        
        <div class="flex flex-col">
          <label class="mb-2 text-sm font-medium text-slate-600" for="store-address">Store Address</label>
          <textarea 
            class="form-textarea w-full resize-none rounded-lg border-slate-300 bg-white p-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-primary" 
            id="store-address" 
            rows="4"
            v-model="shopDetails.address"
          ></textarea>
        </div>
        
        <div class="flex flex-col">
          <label class="mb-2 text-sm font-medium text-slate-600" for="email">Email</label>
          <input 
            class="form-input h-14 w-full rounded-lg border-slate-300 bg-white p-4 text-base text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-primary" 
            id="email" 
            type="email" 
            v-model="shopDetails.email"
          />
        </div>
        
      </main>
    </div>
    
    <footer class="sticky bottom-0 bg-background-light p-4">
      <button 
        @click="handleSaveChanges" 
        class="flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary text-base font-bold text-white shadow-sm transition-colors hover:bg-primary/90 active:scale-[0.98]"
      >
        <span class="truncate">Save Changes</span>
      </button>
    </footer>
    
  </div>
</template>

<style scoped>
/* Ensure screen height behavior */
body {
  min-height: max(884px, 100dvh);
}
.material-symbols-outlined {
    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
}
</style>