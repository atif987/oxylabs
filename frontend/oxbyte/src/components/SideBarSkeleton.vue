<template>
  <div class="w-full bg-white border-r border-gray-200 flex flex-col h-full">
    <!-- Header -->
    <div class="bg-gray-50 px-3 md:px-4 py-3 border-b border-gray-200">
      <div class="flex items-center justify-between mb-3 md:mb-4">
        <div class="flex items-center gap-2 md:gap-3">
          <div class="h-8 w-8 md:h-10 md:w-10 bg-gray-200 rounded animate-pulse"></div>
          <div class="h-6 w-24 md:h-7 md:w-28 bg-gray-200 rounded animate-pulse"></div>
        </div>
        <div class="flex items-center gap-1 md:gap-2">
          <div class="h-8 w-16 md:h-10 md:w-20 bg-gray-200 rounded animate-pulse"></div>
          <div class="h-8 w-8 md:h-10 md:w-10 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </div>

      <!-- Search -->
      <div class="h-10 bg-gray-200 rounded animate-pulse"></div>
    </div>

    <!-- Filters -->
    <div class="px-3 md:px-4 py-2 md:py-3 border-b border-gray-200">
      <div class="flex gap-1 md:gap-2">
        <div class="h-8 w-16 bg-gray-200 rounded-full animate-pulse"></div>
        <div class="h-8 w-20 bg-gray-200 rounded-full animate-pulse"></div>
        <div class="h-8 w-16 bg-gray-200 rounded-full animate-pulse"></div>
      </div>
    </div>

    <!-- Chat List -->
    <div class="flex-1 overflow-y-auto">
      <div class="space-y-1">
        <div v-for="i in 8" :key="i" class="flex items-center gap-3 px-3 md:px-4 py-2 md:py-3">
          <div class="h-10 w-10 md:h-12 md:w-12 bg-gray-200 rounded-full animate-pulse flex-shrink-0"></div>
          <div class="flex-1 min-w-0">
            <div class="h-4 w-24 md:w-32 bg-gray-200 rounded animate-pulse mb-2"></div>
            <div class="h-3 w-32 md:w-40 bg-gray-200 rounded animate-pulse"></div>
          </div>
          <div class="flex flex-col items-end gap-1">
            <div class="h-3 w-8 bg-gray-200 rounded animate-pulse"></div>
            <div class="h-5 w-5 bg-gray-200 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// This is a skeleton component, no props or logic needed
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
