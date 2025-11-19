<script setup>
import { ref } from 'vue';
import SettingsItem from '../components/SettingsItems.vue';
import { Icon } from "@iconify/vue";

const profile = ref({
  name: 'The Savvy Tailor',
  email: 'savvy.tailor@email.com',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfHpdLVcPyo24ORPnycEJ9CNllOJ70puCotbcV2fnXOBhHngP3n0Zp8t__04d9f3tF580dNTqXwXPaNkVZGynlJk2SuTf9kyBkcokHTWEhRMD-8Txo7ML6WmFkoPAA9f5jjAw0DbY52NRKH11yRMZ28qHTjqPZ5p4H4aZuFFvyjpyGhzffK_XpL2TB4szfFrmqNQhud7xpgPUJevugEM9IKrMaa7V12_sf5OyzZq1sPj6ucWOghJW5MxHmVhNIDE8gDp4dryYwluE',
});

const settingsOptions = ref([
  { 
    title: 'Edit Shop Details', 
    icon: 'lucide:store', 
    route: '/settings/shop-details' 
  },
  { 
    title: 'Help and Support', 
    icon: 'lucide:circle-help', 
    route: '/settings/help' 
  },
  { 
    title: 'Privacy Policy', 
    icon: 'lucide:shield-alert', 
    route: '/settings/privacy' 
  },
  { 
    title: 'Terms of Service', 
    icon: 'lucide:gavel', 
    route: '/settings/terms' 
  },
]);

// --- Action Handlers ---
const handleBack = () => {
  console.log('Navigating back...');
  // router.back();
};

const handleLogout = () => {
  console.log('Logging out...');
  // Authentication logic here
};
</script>

<template>
  <div class="relative mx-auto flex h-auto min-h-screen w-full max-w-md flex-col bg-background-light group/design-root overflow-x-hidden">
    
    <header class="flex items-center bg-background-light p-4 pb-2 justify-between sticky top-0 z-10">
        
      <RouterLink to="/dashboard" @click="handleBack" class="text-zinc-800 flex size-12 shrink-0 items-center justify-start -ml-2">
        <Icon icon="lucide:arrow-left" />
      </RouterLink>
      <h2 class="text-zinc-900 text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Settings</h2>
      <div class="size-12 shrink-0"></div> 
    </header>

    <div class="flex items-center gap-4 bg-background-light px-4 min-h-[72px] py-4 mt-2">
      <div 
        class="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-14 shrink-0" 
        :style="{'background-image': `url('${profile.avatarUrl}')`}">
      </div>
      <div class="flex flex-col justify-center overflow-hidden">
        <p class="text-zinc-900 text-base font-medium leading-normal line-clamp-1">{{ profile.name }}</p>
        <p class="text-zinc-500 text-sm font-normal leading-normal line-clamp-2">{{ profile.email }}</p>
      </div>
    </div>

    <div class="flex flex-col px-4 pt-8 space-y-2">
      <SettingsItem
        v-for="item in settingsOptions"
        :key="item.title"
        :title="item.title"
        :icon="item.icon"
        :to="item.route"
      />
    </div>

    <div class="mt-auto p-4 pb-10 pt-8">
      <button @click="handleLogout" class="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-destructive px-6 font-semibold text-white transition-colors hover:bg-destructive/90">
        <LogOut />
        <span>Logout</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.material-symbols-outlined {
    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
}
.min-h-screen {
    min-height: max(884px, 100dvh);
}
</style>