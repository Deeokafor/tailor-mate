<script setup>
import { ref } from 'vue';
import ContactCard from '../components/ContactDetailsCard.vue';
import MeasurementGrid from '../components/MeasurementGrid.vue';
import { Icon } from "@iconify/vue";

// --- Reactive State (Customer Data) ---
const customer = ref({
  id: '12345',
  name: 'Sophia Carter',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXFVBfQvAPZ9sL8e6BBXS67JxXDd2uZ9Heso9nht_Y293xGPM48Fl5OG4kK_Y---S7gCNfHOkw7zRdEhFVx-PtmKkErEBhC5v8WzZp4pUNqr3XG6oDdWwlFx3jVYknuw4k6l8LdxO-5HWm3RfSutR0dRYDH_NPS3fckRD4ZBf4ThDMoIF8c_fhAp4B6_QIr92p-uLAYwAHLZn2o815ChydYGQUe6-jcrfJsc8gsbGiACkG94Dadc4XZ4aKzH4auKMuFyCXJKIMbcI',
  contact: {
    phone: '(555) 123-4567',
    address: '123 Main St, Anytown, USA',
    email: 'sophia.carter@email.com',
  },
  measurements: [
    { label: 'Chest', value: '36"' },
    { label: 'Waist', value: '28"' },
    { label: 'Hips', value: '38"' },
    { label: 'Sleeve Length', value: '24"' },
    { label: 'Inseam', value: '30"' },
    { label: 'Shoulder', value: '16"' },
  ],
  notes: 'Prefers natural fabrics like cotton and linen. Enjoys classic styles with a modern twist. Delivery requested by July 15th.',
  referenceImages: [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCq6HCiWen2wLYAgfOLQEqqJWZhL8DOlUZ1mXoJJLIKotU3QEKNGOmIOkHCj5PwQoYJoyoxm6_2-ZByrpJ0yU4_39lt_JwOjnXny05Qh8wnIw2IAh9kX6IB8vd2QZ8sFb-ocRc1SY1QOTmSu8Z3DRUrfwOzg0qLfMk9a5X25slSIz8Bfl-u4ZGc3DmBCLqkeVAF6y5tbf-5vCUNyFC4V8FGhNTXBpsz-IzoEGNVx-gzl3nCw15nTNWbNNbbgZQzgmCL-m_7L5n5UcY',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAUOxx7lDYfnL8CX9xu7DEsEGu0bR90VQiTuL-YXOxXwJJRjJmld9NGNREc4L_YCZpNxprNMsyLQpRzjOhhn1cFaLsjFbtiRPHM-XGqL7iCnbi6fwCfSMDGokKM-dGMSN7h1SJ45eAxCVY8ALvt34w3w-Ukjt6FJzn5yI2rUzxwd5IOlba-SFMFqm1Fb5evOEcO4m4HT9k0Z4tKvPzdlcTTs20Pw99PbLTrfID6ict8CZku-bdeqEsOoL9r4cfKdASMlNIetvxa0e0',
  ],
});

// --- Action Handlers ---
const handleBack = () => { console.log('Navigating back...'); };
const handleMore = () => { console.log('Opening more options...'); };
const handleEdit = () => { console.log('Entering edit mode...'); };
const handleSave = () => { console.log('Saving profile...'); };
const handleAddPhoto = () => { console.log('Adding reference photo...'); };
</script>

<template>
  <div class="min-h-screen bg-background-light font-display text-zinc-900">
    
    <header class="flex items-center justify-between p-4 sticky top-0 bg-background-light/80 backdrop-blur-sm z-10">
      <button @click="handleBack" class="text-zinc-900">
        <Icon icon="lucide:arrow-left" />
      </button>
      <h1 class="text-xl font-bold">Customer Profile</h1>
      <button @click="handleMore" class="text-zinc-900">
        <!-- <EllipsisVertical /> -->
      </button>
    </header>
    
    <main class="p-4 space-y-8">
      
      <div class="flex flex-col items-center gap-4">
        <div 
          class="w-32 h-32 rounded-full bg-cover bg-center" 
          :style="{ 'background-image': `url('${customer.avatarUrl}')` }"
        ></div>
        <div class="text-center">
          <h2 class="text-2xl font-bold text-zinc-900">{{ customer.name }}</h2>
          <p class="text-sm text-zinc-500">Customer ID: {{ customer.id }}</p>
        </div>
      </div>
      
      <ContactCard
        :phone="customer.contact.phone"
        :address="customer.contact.address"
        :email="customer.contact.email"
      />
      
      <MeasurementGrid
        :measurements="customer.measurements"
      />
      
      <div class="space-y-4">
        <h3 class="text-lg font-bold text-zinc-900">Notes</h3>
        <div class="bg-white/50 p-4 rounded-lg">
          <p class="text-zinc-700">{{ customer.notes }}</p>
        </div>
      </div>
      
      <!-- <div class="space-y-4">
        <h3 class="text-lg font-bold text-zinc-900">Reference Images</h3>
        <div class="grid grid-cols-2 gap-4">
          <div 
            v-for="imgUrl in customer.referenceImages"
            :key="imgUrl"
            class="aspect-w-1 aspect-h-1 bg-cover bg-center rounded-lg" 
            :style="{ 'background-image': `url('${imgUrl}')` }"
          ></div>
          <button @click="handleAddPhoto" class="flex items-center justify-center aspect-w-1 aspect-h-1 border-2 border-dashed border-zinc-300 rounded-lg text-zinc-500 hover:bg-zinc-100 transition">
            <ImagePlus />
          </button>
        </div>
      </div> -->
    </main>
    
    <footer class="sticky bottom-0 bg-background-light/80 backdrop-blur-sm py-4 px-4 flex gap-4">
      <button @click="handleEdit" class="flex-1 py-3 px-4 rounded-lg bg-primary text-white font-bold">Edit</button>
      <button @click="handleSave" class="flex-1 py-3 px-4 rounded-lg bg-destructive text-white font-bold">Delete</button>
    </footer>

  </div>
</template>

<style scoped>
/* Styles for Material Symbols and screen height remain here */
.material-symbols-outlined {
  font-variation-settings: "FILL" 0, "wght" 400, "GRAD" 0, "opsz" 24;
}
.min-h-screen {
  min-height: max(884px, 100dvh);
}
.aspect-w-1.aspect-h-1 {
    position: relative;
    padding-bottom: calc(1 / 1 * 100%);
}
.aspect-w-1.aspect-h-1 > * {
    position: absolute;
    height: 100%;
    width: 100%;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
}
</style>