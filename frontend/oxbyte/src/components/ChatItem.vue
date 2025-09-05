<template>
  <div
    :class="`flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2 md:py-3 cursor-pointer hover:bg-gray-50 transition-colors ${
      isSelected ? 'bg-gray-100' : ''
    }`"
    @click="onClick"
  >
    <div class="relative flex-shrink-0">
      <div class="h-10 w-10 md:h-12 md:w-12 rounded-full overflow-hidden bg-gray-300 text-gray-600 text-xs md:text-sm flex items-center justify-center">
        <img 
          v-if="chat.avatar"
          :src="chat.avatar" 
          :alt="chat.name"
          class="w-full h-full object-cover"
        />
        <span v-else>{{ chat.name.charAt(0).toUpperCase() }}</span>
      </div>
      <div v-if="chat.isOnline" class="absolute -bottom-1 -right-1 w-3 h-3 md:w-4 md:h-4 bg-green-500 rounded-full border-2 border-white"></div>
    </div>

    <div class="flex-1 min-w-0">
      <div class="flex items-center justify-between mb-1">
        <h3 class="font-medium text-gray-900 truncate text-sm md:text-base">{{ chat.name }}</h3>
        <span class="text-xs text-gray-500 whitespace-nowrap ml-2">{{ chat.timestamp }}</span>
      </div>
      <div class="flex items-center justify-between">
        <p class="text-xs md:text-sm text-gray-600 truncate flex-1">{{ chat.lastMessage }}</p>
        <div v-if="chat.unreadCount && chat.unreadCount > 0" class="bg-green-500 hover:bg-green-600 text-white text-xs ml-2 h-5 min-w-[20px] px-1 rounded-full flex items-center justify-center">
          {{ chat.unreadCount }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Props
const props = defineProps({
  chat: {
    type: Object,
    required: true
  },
  isSelected: {
    type: Boolean,
    default: false
  },
  onClick: {
    type: Function,
    required: true
  }
})
</script>
