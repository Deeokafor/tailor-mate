<script setup>
import NavBar from '../components/NavBar.vue';
import CustomerCard from '../components/CustomerCard.vue';
import { Icon } from "@iconify/vue";
import { useAuthenticationStore } from '../stores/authentication';

const authStore = useAuthenticationStore();

// Define example data for the recent customers list
const recentCustomers = [
  { name: 'Ethan Harper', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsxIIIy73SZ7F6LjMeJAGppiOt8VtbUEZskx1lcA4ofvO0qKDWl30kETNlt4uCJKhdGVLTbXbXfD2HNu-qSPOHLYp0KxN4Reb-TbEzI_BJwT2OBgkudLXVeMu6AdYQoBHo_OA7P41-pOdjHVLmcuvsLdxozv3R_t8N4THgAzenczgelysIB2JVgeITYln1AY4F8s8SRPUjwVarjboHVWclnVx-lEtgli6RnlBrnLo2rpQz-8Ol2bwPSu16IibJMQmktyeNAemNwvU', visit: '2 weeks ago' },
  { name: 'Olivia Bennett', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgiysoqp4Bvz7Xj28x6-9ms-Ov_1Oc_0LhY7yU2I4xEH35k4Gr6L5ZXtGRpeeADb2yeohO8yxLj-CLmZaMcGZxOT6UH-SeLhRP2t3T3x2FZIFB_Lz0jGYZuqAsJolJmreHx_oeV_YszIBoAv1vr8gOgT8KV8xDdWzy9Arwe_0AlIhpMtpvnfLNf5Ravt8bz7O22TZ40UhgSwd3_GzTu98cKqZdrjtO5D46gjKbqYjwXOjhfNN_VHzN9N2pZOjYqc-x1CYfQFFqEr0', visit: '1 month ago' },
    { name: 'Noah Carter', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-hNx4EmJ6dsJtF0vxWCW1fNSrrWAU6MYINJsiK5N6qMNceKtmIR31-tDvpLyfeHUiZLZdrHfl_3b_BA2N3soANpd1iLj3LHR9oyvtDy_5ih1ysC-XTEa9XrBdGZAOHJMlS5t1Ot2tx2iJpsHOelf8NoVTCu754ddwWKqRBCSmhGBkbkZDOKWRM7Du1i9mE1okQOC1t0ntvG8JgEWFrLcQDQIIiDKpQLXL3zaCDKHYceATbbV1Ra1_XUCnjhH2NI4Z9HbJEhuuXog', visit: '3 months ago' },
  
];

</script>

<template>
  <h1>{{ authStore.email }}</h1>
  <div class="flex flex-col h-screen justify-between bg-background-light font-display">
    <div class="p-4 space-y-6 flex-grow overflow-y-auto">
      
      <header class="flex items-center justify-between">
        <div class="w-10"></div>
        <h1 class="text-xl font-bold text-slate-900 text-center">Dashboard</h1>
        <button class="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary">
          <Icon icon="lucide:plus" />
        </button>
      </header>
      
      <div class="space-y-4">
        <h2 class="text-lg font-bold text-slate-900">Quick Actions</h2>
        <div class="grid grid-cols-2 gap-4">
          <button class="w-full h-24 flex flex-col items-center justify-center gap-2 rounded-lg bg-primary text-white">
            <Icon icon="lucide:user-plus"UserPlus />
            <span class="text-sm font-medium">Add New</span>
          </button>
          <button class="w-full h-24 flex flex-col items-center justify-center gap-2 rounded-lg bg-primary/10 text-primary">
            <Icon icon="lucide:ruler-dimension-line" />
            <span class="text-sm font-medium">Measurements</span>
          </button>
        </div>
        <button class="w-full h-12 flex items-center justify-center gap-2 rounded-lg bg-primary/10 text-primary">
          <Icon icon="lucide:search"Search />
          <span class="text-sm font-medium">Search Customer</span>
        </button>
      </div>
      
      <div class="space-y-4">
        <h2 class="text-lg font-bold text-slate-900">Recent Customers</h2>
        <div class="space-y-3">
          <CustomerCard 
            v-for="(customer, index) in recentCustomers"
            :key="index"
            :customer-name="customer.name"
            :image-url="customer.img"
            :last-visit="customer.visit"
          />
        </div>
      </div>
    </div>
    
    <NavBar />

  </div>
</template>

<style scoped>
/* Custom Material Icons style, necessary if not imported globally */
.material-symbols-outlined {
    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24
}

/* Ensure the main container adopts the min-height behavior */
.h-screen {
    min-height: max(884px, 100dvh);
}
</style>