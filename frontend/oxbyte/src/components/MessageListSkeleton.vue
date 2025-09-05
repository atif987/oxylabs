<template>
  <div class="p-4 space-y-4">
    <div v-for="i in 5" :key="i" :class="`flex gap-2 ${i % 3 === 0 ? 'flex-row-reverse' : 'flex-row'} mb-4`">
      <div v-if="i % 3 !== 0" class="h-6 w-6 rounded-full bg-gray-200 flex-shrink-0 mt-1 animate-pulse"></div>
      <div :class="`max-w-[70%] ${i % 3 === 0 ? 'ml-auto' : 'mr-auto'}`">
        <div :class="`rounded-lg px-3 py-2 ${i % 3 === 0 ? 'bg-green-100' : 'bg-white border border-gray-200'}`">
          <div class="h-4 w-full mb-2 bg-gray-200 rounded animate-pulse"></div>
          <div v-if="i % 2 === 0" class="h-4 w-3/4 mb-2 bg-gray-200 rounded animate-pulse"></div>
          <div class="flex items-center justify-end gap-1 mt-2">
            <div class="h-3 w-12 bg-gray-200 rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// No props or logic needed for skeleton component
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
