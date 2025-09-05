<template>
  <div class="fixed inset-0 md:relative md:inset-auto md:w-80 bg-white border-l border-gray-200 z-50 flex flex-col">
    <!-- Header -->
    <div class="bg-green-500 text-white p-4 flex items-center gap-3">
      <button class="text-white hover:bg-green-600 p-2 rounded transition-colors" @click="onClose">
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      <div class="h-6 w-24 bg-green-400 rounded animate-pulse"></div>
    </div>

    <!-- Profile Section -->
    <div class="p-6 text-center border-b border-gray-200">
      <div class="h-32 w-32 mx-auto mb-4 rounded-full bg-gray-200 animate-pulse"></div>
      <div class="h-6 w-32 mx-auto mb-2 bg-gray-200 rounded animate-pulse"></div>
      <div class="h-4 w-24 mx-auto mb-1 bg-gray-200 rounded animate-pulse"></div>
      <div class="h-3 w-36 mx-auto bg-gray-200 rounded animate-pulse"></div>
    </div>

    <!-- Action Buttons -->
    <div class="p-4 border-b border-gray-200">
      <div class="flex justify-center gap-8">
        <div v-for="i in 3" :key="i" class="flex flex-col items-center gap-2">
          <div class="h-6 w-6 rounded-md bg-gray-200 animate-pulse"></div>
          <div class="h-3 w-8 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </div>
    </div>

    <!-- Navigation Tabs -->
    <div class="flex border-b border-gray-200">
      <div v-for="i in 3" :key="i" class="flex-1 py-3 flex justify-center">
        <div class="h-4 w-12 bg-gray-200 rounded animate-pulse"></div>
      </div>
    </div>

    <!-- Content Area -->
    <div class="flex-1 overflow-y-auto p-4 space-y-4">
      <div>
        <div class="h-4 w-16 mb-2 bg-gray-200 rounded animate-pulse"></div>
        <div class="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
      </div>

      <div class="space-y-4">
        <div v-for="i in 3" :key="i" class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="h-5 w-5 rounded-md bg-gray-200 animate-pulse"></div>
            <div class="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
          </div>
          <div class="h-4 w-4 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </div>

      <div class="space-y-4">
        <div v-for="i in 3" :key="i" class="h-10 w-full bg-gray-200 rounded-md animate-pulse"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Props
const props = defineProps({
  onClose: {
    type: Function,
    required: true
  }
})
</script>

<style scoped>
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: .5;
  }
}
</style>
