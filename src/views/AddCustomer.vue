<script setup>
import { ref } from 'vue';
import FormField from '../components/FormField.vue';
import { Icon } from "@iconify/vue";

// --- Form State ---
const customerData = ref({
  name: '',
  phone: '',
  address: '',
  measurements: {
    neck: null,
    shoulder: null,
    chest: null,
    waist: null,
    sleeve: null,
    length: null,
  },
});

// --- Action Handlers ---
const handleBack = () => {
  console.log('Navigating back...');
  // Example: router.back();
};

const handleSaveCustomer = () => {
  console.log('Saving Customer:', customerData.value);
  // Send data to API here
};
</script>

<template>
  <div class="max-w-md mx-auto bg-background-light font-display text-content-light">
    
    <header class="p-4 flex items-center sticky top-0 bg-background-light z-10">
      <RouterLink to="/">
        <button @click="handleBack" class="text-content-light">
          <icon icon="lucide:arrow-left" />
        </button>
      </RouterLink>
      <h1 class="text-xl font-bold text-center flex-1">Add Customer</h1>
      <div class="w-10"></div>
    </header>
    
    <form @submit.prevent="handleSaveCustomer">
      <main class="p-4 space-y-6">
        
        <div class="space-y-4">
          <h2 class="text-lg font-semibold text-content-light">Contact Information</h2>
          <div class="space-y-4">
            <FormField 
              id="customer-name"
              placeholder="Customer Name"
              v-model="customerData.name"
            />
            
            <FormField 
              id="phone-number"
              placeholder="Phone Number"
              type="tel"
              v-model="customerData.phone"
            />

            <div>
              <label class="sr-only" for="address">Address</label>
              <textarea 
                class="w-full bg-subtle-light border-none rounded-lg p-4 focus:ring-2 focus:ring-primary placeholder-placeholder-light text-content-light resize-none" 
                id="address" 
                placeholder="Address" 
                rows="3"
                v-model="customerData.address"
              ></textarea>
            </div>
          </div>
        </div>
        
        <div class="space-y-4">
          <h2 class="text-lg font-semibold text-content-light">Measurements (inches)</h2>
          <div class="grid grid-cols-2 gap-4">
            <FormField 
              id="neck"
              placeholder="Neck"
              type="number"
              v-model.number="customerData.measurements.neck"
            />
            <FormField 
              id="shoulder"
              placeholder="Shoulder"
              type="number"
              v-model.number="customerData.measurements.shoulder"
            />
            <FormField 
              id="chest"
              placeholder="Chest"
              type="number"
              v-model.number="customerData.measurements.chest"
            />
            <FormField 
              id="waist"
              placeholder="Waist"
              type="number"
              v-model.number="customerData.measurements.waist"
            />
            <FormField 
              id="sleeve"
              placeholder="Sleeve"
              type="number"
              v-model.number="customerData.measurements.sleeve"
            />
            <FormField 
              id="length"
              placeholder="Length"
              type="number"
              v-model.number="customerData.measurements.length"
            />
          </div>
        </div>
      </main>
      
      <footer class="p-4 sticky bottom-0 bg-background-light">
        <button type="submit" class="w-full bg-primary text-white font-bold py-4 px-5 rounded-xl hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background-light focus:ring-primary transition-colors">
          Save Customer
        </button>
      </footer>
    </form>
  </div>
</template>

<style scoped>
/* Ensure the main container adopts the min-height behavior if needed, or if body styles are missed */
.max-w-md {
    min-height: max(884px, 100dvh);
}
</style>