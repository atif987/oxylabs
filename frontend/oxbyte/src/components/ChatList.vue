<template>
  <div class="divide-y divide-gray-100">
    <ChatItem
      v-for="chat in chats"
      :key="chat.id"
      :chat="chat"
      :isSelected="selectedChat?.id === chat.id"
      @click="() => onChatSelect(chat)"
    />
  </div>
</template>

<script setup>
import ChatItem from './ChatItem.vue'

// Props
const props = defineProps({
  chats: {
    type: Array,
    required: true
  },
  selectedChat: {
    type: Object,
    default: null
  },
  onChatSelect: {
    type: Function,
    required: true
  }
})
</script>