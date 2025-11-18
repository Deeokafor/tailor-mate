<script setup>
import { defineProps, defineEmits } from 'vue';

// 1. Define Props to make the button type and primary color dynamic
const props = defineProps({
  // Defines the button's native 'type' attribute (e.g., 'submit', 'button')
  type: {
    type: String,
    default: 'button', // Default type is 'button'
    validator: (value) => ['submit', 'button', 'reset'].includes(value),
  },
  // Allows the parent to specify a primary color utility class, 
  // defaulting to the blue-500 from the original snippet.
  colorClass: {
    type: String,
    default: 'bg-blue-500 hover:bg-blue-600 focus:ring-blue-500',
  }
});

// 2. Define Emits to allow the parent to listen for events
const emit = defineEmits(['click']);

// 3. Simple click handler
const handleClick = (event) => {
    // Emit the native click event up to the parent component
    emit('click', event);
};
</script>

<!-- <template>
  <button 
    :type="type" 
    :class="[
      'w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2',
      colorClass
    ]"
    @click="handleClick"
  >
    <slot>Button Text</slot> 
  </button>
</template> -->

<style scoped></style>