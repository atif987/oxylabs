<template>
  <div class="flex h-screen bg-white overflow-hidden">
    <!-- Sidebar - Always visible on desktop, conditionally on mobile -->
    <div :class="`${showChatArea ? 'hidden md:flex' : 'flex'} w-full md:w-96 lg:w-[400px] flex-shrink-0`">
      <Sidebar 
        :chats="mockChats" 
        :selectedChat="selectedChat" 
        :onChatSelect="handleChatSelect" 
      />
    </div>

    <!-- Chat Area - Always visible on desktop, conditionally on mobile -->
    <div :class="`${showChatArea ? 'flex' : 'hidden md:flex'} flex-1 min-w-0`">
      <ChatArea 
        :selectedChat="selectedChat" 
        :onBackToChats="handleBackToChats" 
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from './Sidebar.vue'
import ChatArea from './ChatArea.vue'

// Mock data
const mockChats = [
  {
    id: '1',
    name: 'Gi',
    lastMessage: '✓ yes , I will be here',
    timestamp: '1:03 AM',
    avatar: null,
    isOnline: true,
    type: 'individual'
  },
  {
    id: '2',
    name: 'Mubeen Jabbar',
    lastMessage: '✓ CPU',
    timestamp: 'Yesterday',
    avatar: null,
    type: 'individual'
  },
  {
    id: '3',
    name: 'Bright Scholarship 89',
    lastMessage: '~ Bright Scholarship: Study in Switzerland without IELT...',
    timestamp: 'Yesterday',
    avatar: null,
    type: 'group',
    isActive: true
  },
  {
    id: '4',
    name: 'Hassan',
    lastMessage: '✓📄 Logo.pdf • 1 page',
    timestamp: 'Yesterday',
    avatar: null,
    type: 'individual'
  },
  {
    id: '5',
    name: 'Beta Scholarships 51',
    lastMessage: '~ Beta Scholarships: 🇩🇪 Friedrich Ebert Stiftung Schol...',
    timestamp: 'Yesterday',
    avatar: null,
    type: 'group'
  },
  {
    id: '6',
    name: 'Outings',
    lastMessage: '~ Abdullah: Bilkul',
    timestamp: 'Yesterday',
    avatar: null,
    type: 'group'
  },
  {
    id: '7',
    name: 'Usama Javed',
    lastMessage: 'You reacted 😂 to: "📷 Photo"',
    timestamp: 'Yesterday',
    avatar: null,
    type: 'individual'
  },
  {
    id: '8',
    name: '+92 328 5068722',
    lastMessage: 'https://www.linkedin.com/posts/ajabbarofficial_job-o...',
    timestamp: 'Yesterday',
    avatar: null,
    type: 'individual'
  },
  {
    id: '9',
    name: 'Stellar',
    lastMessage: 'Time-limited: 084201. Please fill it out right away upo...',
    timestamp: 'Yesterday',
    avatar: null,
    type: 'individual'
  }
]

// Reactive data
const selectedChat = ref(mockChats.find((chat) => chat.isActive) || null)
const isMobileView = ref(false)
const showChatArea = ref(false)

// Methods
const handleChatSelect = (chat) => {
  selectedChat.value = chat
  showChatArea.value = true // Show chat area on mobile when chat is selected
}

const handleBackToChats = () => {
  showChatArea.value = false // Go back to chat list on mobile
}
</script>
