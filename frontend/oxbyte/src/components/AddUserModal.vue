<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-lg w-full max-w-md">
      <!-- Header -->
      <div class="bg-green-500 text-white p-4 flex items-center gap-3 rounded-t-lg">
        <button 
          class="text-white hover:bg-green-600 p-2 rounded transition-colors" 
          @click="onClose"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h2 class="text-lg font-semibold">Add new contact</h2>
      </div>

      <!-- Form -->
      <div class="p-6 space-y-4">
        <div class="text-center mb-6">
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg class="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <p class="text-gray-600 text-sm">Add a new contact to start chatting</p>
        </div>

        <div class="space-y-4">
          <div>
            <label for="name" class="text-sm font-medium text-gray-700">
              Name *
            </label>
            <input
              id="name"
              v-model="contactName"
              type="text"
              placeholder="Enter contact name"
              class="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:border-green-500 focus:ring-green-500 focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label for="phone" class="text-sm font-medium text-gray-700">
              Phone Number *
            </label>
            <div class="relative mt-1">
              <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <input
                id="phone"
                v-model="contactPhone"
                type="tel"
                placeholder="+1 234 567 8900"
                class="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:border-green-500 focus:ring-green-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label for="email" class="text-sm font-medium text-gray-700">
              Email (optional)
            </label>
            <div class="relative mt-1">
              <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <input
                id="email"
                v-model="contactEmail"
                type="email"
                placeholder="contact@example.com"
                class="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:border-green-500 focus:ring-green-500 focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="p-4 border-t border-gray-200 flex gap-3">
        <button 
          @click="onClose"
          class="flex-1 px-4 py-2 border border-gray-300 rounded-md bg-transparent text-gray-600 hover:bg-gray-100 transition-colors"
        >
          Cancel
        </button>
        <button
          @click="handleAddContact"
          :disabled="!contactName.trim() || !contactPhone.trim()"
          class="flex-1 px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white rounded-md transition-colors disabled:cursor-not-allowed"
        >
          Add Contact
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Props
const props = defineProps({
  onClose: {
    type: Function,
    required: true
  }
})

// Reactive data
const contactName = ref('')
const contactPhone = ref('')
const contactEmail = ref('')

// Methods
const handleAddContact = () => {
  // Implement add contact logic
  console.log('Adding contact:', { 
    contactName: contactName.value, 
    contactPhone: contactPhone.value, 
    contactEmail: contactEmail.value 
  })
  props.onClose()
}
</script>

<style scoped>
/* Additional custom styles if needed */
</style>
