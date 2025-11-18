<script setup>
import { RouterLink } from 'vue-router';
import PrimaryButton from '../components/PrimaryButton.vue';

// No reactive data or functions are needed for this static component
</script>

<template>
  <div class="flex flex-col h-screen justify-between p-6 bg-background-light font-display text-gray-800">
    
    <header class="text-center">
      <h1 class="text-xl font-bold text-gray-900">TailorMate</h1>
    </header>

    <main class="flex flex-col items-center justify-center text-center flex-grow">
      <div class="mb-8">
        <svg class="icon-embroidery text-primary" viewBox="0 0 24 24">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
          <path d="M17.5 8.5L22 6l-4.5-2.5"></path>
          <path d="M6.5 8.5L2 6l4.5-2.5"></path>
          <path d="M12 22V12"></path>
        </svg>
      </div>
      
      <h2 class="text-3xl font-extrabold text-gray-900 mb-2">Welcome to TailorMate</h2>
      <p class="text-base text-gray-600 max-w-xs">Manage your tailoring business with ease and efficiency.</p>
      
      <div class="w-full max-w-sm mt-10 space-y-3">
        <RouterLink class="block w-full text-center py-3 px-5 bg-primary text-white font-bold rounded-lg shadow-md hover:bg-opacity-90 transition duration-300" to="/login">
          Log In
        </RouterLink>
        
        <RouterLink class="block w-full text-center py-3 px-5 bg-primary/10 text-primary font-bold rounded-lg hover:bg-primary/20 transition duration-300" to="dashboard">
          Sign Up
        </RouterLink>
      </div>
    </main>

    <footer class="text-center">
      <p class="text-xs text-gray-500">
        By continuing, you agree to our 
        <RouterLink class="font-medium text-primary hover:underline" href="#">Terms of Service</RouterLink> 
        and 
        <RouterLink class="font-medium text-primary hover:underline" href="#">Privacy Policy</RouterLink>.
      </p>
    </footer>

  </div>
</template>

<style scoped>
/* Custom CSS classes from the original <style> blocks are moved here and scoped */

/* Style for the SVG icon */
.icon-embroidery {
  width: 8rem;
  height: 8rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* Style for min-height, applied to the main component container */
.flex.flex-col.h-screen.justify-between {
  /*min-height: max(884px, 100dvh);*/
}
</style>