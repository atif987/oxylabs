<template>
  <div :class="`flex gap-2 ${message.isOwn ? 'flex-row-reverse' : 'flex-row'} mb-1 group`">
    <div v-if="!message.isOwn" class="h-6 w-6 mt-1 flex-shrink-0 rounded-full overflow-hidden bg-blue-500 text-white text-xs flex items-center justify-center">
      <img 
        v-if="message.avatar"
        :src="message.avatar" 
        alt="Avatar"
        class="w-full h-full object-cover"
      />
      <span v-else>{{ message.sender ? message.sender.charAt(0).toUpperCase() : 'U' }}</span>
    </div>

    <div :class="`max-w-[70%] flex items-center ${message.isOwn ? 'ml-auto' : 'mr-auto'}`">
      <!-- Ellipsis for own messages (appears to the left of the bubble) -->
      <div v-if="message.isOwn" class="relative">
        <button
          class="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity mr-1 p-1 rounded hover:bg-gray-100"
          @click="showOwnDropdown = !showOwnDropdown"
        >
          <svg class="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
        
        <div v-if="showOwnDropdown" class="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-10 py-1 min-w-32">
          <button @click="handleEdit" class="w-full text-left px-3 py-2 text-sm hover:bg-gray-100">Edit</button>
          <button @click="() => { onDelete(message.id); showOwnDropdown = false }" class="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-gray-100">Delete</button>
          <button @click="handleCopy" class="w-full text-left px-3 py-2 text-sm hover:bg-gray-100">Copy</button>
          <div class="relative">
            <button @click="showReactSubmenu = !showReactSubmenu" class="w-full text-left px-3 py-2 text-sm hover:bg-gray-100">React</button>
            <div v-if="showReactSubmenu" class="absolute left-full top-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10 p-1 flex gap-1">
              <button
                v-for="emoji in commonReactionEmojis"
                :key="emoji"
                class="h-8 w-8 text-lg hover:bg-gray-100 rounded-full flex items-center justify-center"
                @click="() => { onReact(message.id, emoji); showReactSubmenu = false; showOwnDropdown = false }"
              >
                {{ emoji }}
              </button>
            </div>
          </div>
          <button @click="handleReply" class="w-full text-left px-3 py-2 text-sm hover:bg-gray-100">Reply</button>
        </div>
      </div>

      <div
        :class="`rounded-lg px-3 py-2 relative ${
          message.isOwn ? 'bg-green-500 text-white rounded-br-sm' : 'bg-white border border-gray-200 rounded-bl-sm'
        }`"
      >
        <div class="text-sm leading-relaxed">{{ message.content }}</div>

        <div
          v-if="message.reactions && message.reactions.length > 0"
          :class="`absolute -bottom-2 ${
            message.isOwn ? '-left-2' : '-right-2'
          } bg-gray-100 dark:bg-gray-700 rounded-full px-1 py-0.5 flex items-center gap-0.5 text-xs shadow-sm`"
        >
          <span v-for="(reaction, idx) in message.reactions" :key="idx">{{ reaction }}</span>
        </div>

        <div
          :class="`flex items-center justify-end gap-1 mt-1 ${message.isOwn ? 'text-green-100' : 'text-gray-500'}`"
        >
          <span class="text-xs">
            <span v-if="message.isEdited">edited </span>
            {{ message.timestamp }}
          </span>
          <div v-if="message.isOwn" class="text-xs">
            <span>✓✓</span>
          </div>
        </div>
      </div>

      <!-- Ellipsis for other messages (appears to the right of the bubble) -->
      <div v-if="!message.isOwn" class="relative">
        <button
          class="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity ml-1 p-1 rounded hover:bg-gray-100"
          @click="showOtherDropdown = !showOtherDropdown"
        >
          <svg class="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
        
        <div v-if="showOtherDropdown" class="absolute left-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-10 py-1 min-w-32">
          <button @click="handleCopy" class="w-full text-left px-3 py-2 text-sm hover:bg-gray-100">Copy</button>
          <div class="relative">
            <button @click="showReactSubmenu2 = !showReactSubmenu2" class="w-full text-left px-3 py-2 text-sm hover:bg-gray-100">React</button>
            <div v-if="showReactSubmenu2" class="absolute left-full top-0 bg-white border border-gray-200 rounded-lg shadow-lg z-10 p-1 flex gap-1">
              <button
                v-for="emoji in commonReactionEmojis"
                :key="emoji"
                class="h-8 w-8 text-lg hover:bg-gray-100 rounded-full flex items-center justify-center"
                @click="() => { onReact(message.id, emoji); showReactSubmenu2 = false; showOtherDropdown = false }"
              >
                {{ emoji }}
              </button>
            </div>
          </div>
          <button @click="handleReply" class="w-full text-left px-3 py-2 text-sm hover:bg-gray-100">Reply</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Props
const props = defineProps({
  message: {
    type: Object,
    required: true
  },
  onDelete: {
    type: Function,
    required: true
  },
  onReact: {
    type: Function,
    required: true
  }
})

// Reactive data
const commonReactionEmojis = ["👍", "❤️", "😂", "😮", "😢", "😡"]
const showOwnDropdown = ref(false)
const showOtherDropdown = ref(false)
const showReactSubmenu = ref(false)
const showReactSubmenu2 = ref(false)

// Methods
const handleEdit = () => {
  console.log("Edit message:", props.message.id)
  // Implement edit logic here
  showOwnDropdown.value = false
}

const handleCopy = () => {
  navigator.clipboard.writeText(props.message.content)
  console.log("Copy message:", props.message.id)
  // Implement copy logic here
  showOwnDropdown.value = false
  showOtherDropdown.value = false
}

const handleReply = () => {
  console.log("Reply to message:", props.message.id)
  // Implement reply logic here (e.g., set reply context in input)
  showOwnDropdown.value = false
  showOtherDropdown.value = false
}
</script>