<template>
  <MessageListSkeleton v-if="isLoading" />
  <div v-else class="p-4 space-y-2">
    <MessageBubble
      v-for="message in messages"
      :key="message.id"
      :message="message"
      :onDelete="handleDeleteMessage"
      :onReact="handleReactToMessage"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import MessageBubble from './MessageBubble.vue'
import MessageListSkeleton from './MessageListSkeleton.vue'

// Props
const props = defineProps({
  chatId: {
    type: String,
    required: true
  }
})

// Reactive data
const messages = ref([
  {
    id: '1',
    content: 'hey bro you here ?',
    sender: 'Gi',
    timestamp: '1:02 AM',
    type: 'text',
    isOwn: false,
    reactions: []
  },
  {
    id: '2',
    content: 'good .',
    sender: 'Gi',
    timestamp: '1:02 AM',
    type: 'text',
    isOwn: false,
    reactions: []
  },
  {
    id: '3',
    content: 'I am starting the marketing campaigning project .',
    sender: 'Gi',
    timestamp: '1:02 AM',
    type: 'text',
    isOwn: false,
    reactions: []
  },
  {
    id: '4',
    content: 'yes , I will be here',
    sender: 'You',
    timestamp: 'edited 1:03 AM',
    type: 'text',
    isOwn: true,
    isEdited: true,
    reactions: ['👍']
  },
  {
    id: '5',
    content: 'Ok',
    sender: 'You',
    timestamp: '11:58 PM',
    type: 'text',
    isOwn: true,
    reactions: []
  }
])

const isLoading = ref(true)

// Methods
const handleDeleteMessage = (messageId) => {
  messages.value = messages.value.filter((msg) => msg.id !== messageId)
  console.log(`Message ${messageId} deleted.`)
}

const handleReactToMessage = (messageId, emoji) => {
  messages.value = messages.value.map((msg) =>
    msg.id === messageId
      ? {
          ...msg,
          reactions: msg.reactions?.includes(emoji)
            ? msg.reactions.filter((r) => r !== emoji) // Remove if already reacted
            : [...(msg.reactions || []), emoji] // Add reaction
        }
      : msg
  )
  console.log(`Message ${messageId} reacted with ${emoji}.`)
}

// Lifecycle
onMounted(() => {
  // Simulate loading
  setTimeout(() => {
    isLoading.value = false
  }, 1000)
})
</script>
