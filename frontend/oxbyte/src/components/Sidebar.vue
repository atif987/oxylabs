<template>
  <div class="flex flex-col h-full bg-white border-r border-gray-200">
    <!-- Header -->
    <div class="p-3 md:p-4 border-b border-gray-200">
      <div class="flex items-center justify-between mb-3">
        <h1 class="text-xl md:text-2xl font-bold text-gray-900">Chats</h1>
        <div class="flex items-center gap-2">
          <button class="text-gray-600 p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5zM4.19 4.19A4 4 0 004 6v12a4 4 0 004 4h12a4 4 0 004-4V6a4 4 0 00-4-4H8a4 4 0 00-2.83 1.17z" />
            </svg>
          </button>
          <button class="text-gray-600 p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Search -->
      <div class="relative">
        <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search or start new chat"
          class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:border-green-500 focus:ring-green-500 focus:outline-none transition-colors"
        />
      </div>
    </div>

    <!-- Filters -->
    <div class="px-3 md:px-4 py-2 md:py-3 border-b border-gray-200">
      <div class="flex gap-2 overflow-x-auto">
        <button
          v-for="filter in filters"
          :key="filter.key"
          :class="`whitespace-nowrap px-3 py-1 rounded-full text-sm transition-colors ${
            activeFilter === filter.key
              ? 'bg-green-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`"
          @click="activeFilter = filter.key"
        >
          {{ filter.label }}
        </button>
      </div>
    </div>

    <!-- Chat List -->
    <div class="flex-1 overflow-y-auto">
      <ChatList 
        :chats="filteredChats" 
        :selectedChat="selectedChat" 
        :onChatSelect="onChatSelect" 
      />
    </div>
  </div>

  <!-- Modals -->
  <CreateGroupModal v-if="showCreateGroup" :onClose="() => showCreateGroup = false" />
  <AddUserModal v-if="showAddUser" :onClose="() => showAddUser = false" />
</template>

<script setup>
import { ref, computed } from 'vue'
import ChatList from './ChatList.vue'
import CreateGroupModal from './CreateGroupModal.vue'
import AddUserModal from './AddUserModal.vue'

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

// Reactive data
const searchQuery = ref('')
const activeFilter = ref('all')
const showCreateGroup = ref(false)
const showAddUser = ref(false)

// Filter options
const filters = [
  { key: 'all', label: 'All' },
  { key: 'unread', label: 'Unread' },
  { key: 'groups', label: 'Groups' },
  { key: 'individual', label: 'Individual' }
]

// Computed
const filteredChats = computed(() => {
  let filtered = props.chats

  // Apply search filter
  if (searchQuery.value) {
    filtered = filtered.filter((chat) =>
      chat.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }

  // Apply category filter
  if (activeFilter.value === 'unread') {
    filtered = filtered.filter((chat) => chat.unreadCount && chat.unreadCount > 0)
  } else if (activeFilter.value === 'groups') {
    filtered = filtered.filter((chat) => chat.type === 'group')
  } else if (activeFilter.value === 'individual') {
    filtered = filtered.filter((chat) => chat.type === 'individual')
  }

  return filtered
})
</script>
