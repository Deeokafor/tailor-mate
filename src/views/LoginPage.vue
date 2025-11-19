<script setup>
import { ref } from 'vue';
import { useAuthenticationStore } from '../stores/authentication';

// refs, stores and composables
const emailOrPhone = ref('');
const shopName = ref('');
const authStore = useAuthenticationStore();




// methods, functions & etc.
const handleSubmit = () => {
  authStore.loginFunc(emailOrPhone.value);
  
  console.log('Form Submitted!');
  console.log('Email or Phone:', emailOrPhone.value);
  console.log('Shop Name:', shopName.value);
};


</script>

<template>
  <div class="flex flex-col h-screen bg-background-light font-display">
    <header class="flex-shrink-0 p-6 text-center">
      <h1 class="text-2xl font-bold text-gray-900">TailorMate</h1>
    </header>

    <main class="flex-grow flex flex-col justify-center px-6 sm:px-8">
      <div class="w-full max-w-md mx-auto">
        <div class="text-center mb-10">
          <h2 class="text-3xl font-bold text-gray-900">Welcome back</h2>
          <p class="mt-2 text-base text-gray-600">Sign in to manage your customers.</p>
        </div>
        
        <form class="space-y-6" @submit.prevent="handleSubmit">
          <div>
            <label class="sr-only" for="email">Email or Phone</label>
            <input 
              v-model="emailOrPhone"
              class="block w-full px-4 py-3 rounded-lg bg-white/50 border-gray-300 focus:ring-primary focus:border-primary text-gray-900 placeholder-gray-500" 
              id="email" 
              name="email" 
              placeholder="Email or Phone" 
              type="text"
              required
            />
          </div>
          <div>
            <label class="sr-only" for="shop-name">Shop Name (Optional)</label>
            <input 
              v-model="shopName"
              class="block w-full px-4 py-3 rounded-lg bg-white/50 border-gray-300 focus:ring-primary focus:border-primary text-gray-900 placeholder-gray-500" 
              id="shop-name" 
              name="shop-name" 
              placeholder="Shop Name (Optional)" 
              type="text"
            />
          </div>
          <div>
            <RouterLink 
              to="/dashboard"
              class="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary" 
              type="submit"
              @click="handleSubmit"
            >
              Continue
            </RouterLink>
          </div>
        </form>
        
        <p class="mt-8 text-xs text-center text-gray-500">
          By continuing, you agree to our 
          <a class="font-medium text-primary hover:text-primary/90" href="#">Terms of Service</a> 
          and 
          <a class="font-medium text-primary hover:text-primary/90" href="#">Privacy Policy</a>.
        </p>
      </div>
    </main>

    <footer class="flex-shrink-0 p-6">
    </footer>
  </div>
</template>

<style scoped>
/* Body-level styles are applied to the outermost container of the component */
div.flex.flex-col.h-screen {
  /* min-height: max(884px, 100dvh); */
}
</style>