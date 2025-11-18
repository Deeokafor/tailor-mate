import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useAuthenticationStore = defineStore('authentication', () => {
    const count = ref(0)
    const email = ref('');

  const doubleCount = computed(() => count.value * 2)
  function increment() {
    count.value++
  }
    
    const loginFunc = (userEmail) => {
        email.value = userEmail;
        console.log(userEmail);
    }


    // register function

    // 

  return { count, doubleCount, increment, loginFunc, email }
})