<template>
  <div v-if="isLoading">
    <ChatInfoSkeleton :onClose="onClose" />
  </div>
  <div v-else class="fixed inset-0 md:relative md:inset-auto md:w-80 bg-white border-l border-gray-200 z-50 flex flex-col">
    <!-- Header -->
    <div class="bg-green-500 text-white p-4 flex items-center gap-3">
      <button class="text-white hover:bg-green-600 p-2 rounded transition-colors" @click="onClose">
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      <h2 class="text-lg font-semibold">{{ chat.type === 'group' ? 'Group info' : 'Contact info' }}</h2>
    </div>

    <!-- Profile Section -->
    <div class="p-6 text-center border-b border-gray-200">
      <div class="h-32 w-32 mx-auto mb-4 rounded-full overflow-hidden bg-gray-300 text-gray-600 text-2xl flex items-center justify-center">
        <img 
          v-if="chat.avatar"
          :src="chat.avatar" 
          :alt="chat.name"
          class="w-full h-full object-cover"
        />
        <span v-else>{{ chat.name.charAt(0).toUpperCase() }}</span>
      </div>
      <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ chat.name }}</h3>
      <div v-if="chat.type === 'individual'" class="space-y-1">
        <p class="text-sm text-gray-500">+1 234 567 8900</p>
        <p class="text-xs text-gray-400">last seen today at 2:30 PM</p>
      </div>
      <div v-else class="space-y-1">
        <p class="text-sm text-gray-500">Group • 89 participants</p>
        <p class="text-xs text-gray-400">Created by You, 12/15/2023</p>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="p-4 border-b border-gray-200">
      <div class="flex justify-center gap-8">
        <button class="flex flex-col items-center gap-2 text-green-600 p-2 hover:bg-green-50 rounded transition-colors">
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span class="text-xs">Audio</span>
        </button>
        <button class="flex flex-col items-center gap-2 text-green-600 p-2 hover:bg-green-50 rounded transition-colors">
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <span class="text-xs">Video</span>
        </button>
        <button class="flex flex-col items-center gap-2 text-green-600 p-2 hover:bg-green-50 rounded transition-colors">
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span class="text-xs">Search</span>
        </button>
      </div>
    </div>

    <!-- Navigation Tabs -->
    <div class="flex border-b border-gray-200">
      <button
        :class="`flex-1 py-3 transition-colors ${activeTab === 'info' ? 'border-b-2 border-green-500 text-green-600' : 'text-gray-600'}`"
        @click="activeTab = 'info'"
      >
        Info
      </button>
      <button
        :class="`flex-1 py-3 transition-colors ${activeTab === 'media' ? 'border-b-2 border-green-500 text-green-600' : 'text-gray-600'}`"
        @click="activeTab = 'media'"
      >
        Media
      </button>
      <button
        v-if="chat.type === 'group'"
        :class="`flex-1 py-3 transition-colors ${activeTab === 'members' ? 'border-b-2 border-green-500 text-green-600' : 'text-gray-600'}`"
        @click="activeTab = 'members'"
      >
        Members
      </button>
    </div>

    <!-- Content Area -->
    <div class="flex-1 overflow-y-auto">
      <div v-if="activeTab === 'info'" class="p-4 space-y-4">
        <!-- About Section -->
        <div v-if="chat.type === 'individual'">
          <h4 class="text-sm font-medium text-gray-500 mb-2">About</h4>
          <p class="text-sm text-gray-900">Hey there! I am using WhatsApp.</p>
        </div>
        <div v-else>
          <h4 class="text-sm font-medium text-gray-500 mb-2">Description</h4>
          <p class="text-sm text-gray-900">
            Welcome to our scholarship group! Share opportunities and help each other succeed.
          </p>
        </div>

        <hr class="border-gray-200">

        <!-- Settings -->
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <svg class="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5zM4.19 4.19A4 4 0 004 6v12a4 4 0 004 4h12a4 4 0 004-4V6a4 4 0 00-4-4H8a4 4 0 00-2.83 1.17z" />
              </svg>
              <span class="text-sm">Mute notifications</span>
            </div>
            <button 
              :class="`w-11 h-6 rounded-full transition-colors ${isMuted ? 'bg-green-500' : 'bg-gray-300'}`"
              @click="handleMute"
            >
              <div :class="`w-5 h-5 bg-white rounded-full transition-transform ${isMuted ? 'translate-x-5' : 'translate-x-0.5'}`"></div>
            </button>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <svg class="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
              <span class="text-sm">Starred messages</span>
            </div>
            <svg class="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <svg class="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span class="text-sm">Encryption</span>
            </div>
            <svg class="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        <hr class="border-gray-200">

        <!-- Danger Zone -->
        <div class="space-y-4">
          <button
            class="w-full justify-start text-red-600 hover:bg-red-50 p-3 rounded transition-colors flex items-center"
            @click="handleBlock"
          >
            <svg class="h-5 w-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636M5.636 18.364l12.728-12.728" />
            </svg>
            {{ isBlocked ? 'Unblock' : 'Block' }} {{ chat.type === 'group' ? 'group' : 'contact' }}
          </button>

          <button class="w-full justify-start text-red-600 hover:bg-red-50 p-3 rounded transition-colors flex items-center">
            <svg class="h-5 w-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete chat
          </button>

          <button v-if="chat.type === 'group'" class="w-full justify-start text-red-600 hover:bg-red-50 p-3 rounded transition-colors flex items-center">
            <svg class="h-5 w-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
            Exit group
          </button>
        </div>
      </div>

      <MediaGallery v-if="activeTab === 'media'" :chatId="chat.id" />

      <GroupMembers v-if="activeTab === 'members' && chat.type === 'group'" :chatId="chat.id" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import MediaGallery from './MediaGallery.vue'
import GroupMembers from './GroupMembers.vue'
import ChatInfoSkeleton from './ChatInfoSkeleton.vue'

// Props
const props = defineProps({
  chat: {
    type: Object,
    required: true
  },
  onClose: {
    type: Function,
    required: true
  }
})

// Reactive data
const activeTab = ref('info')
const isBlocked = ref(false)
const isMuted = ref(false)
const isStarred = ref(false)
const isLoading = ref(true)

// Methods
const handleBlock = () => {
  isBlocked.value = !isBlocked.value
  // Implement block/unblock logic
}

const handleMute = () => {
  isMuted.value = !isMuted.value
  // Implement mute/unmute logic
}

const handleStar = () => {
  isStarred.value = !isStarred.value
  // Implement star/unstar logic
}

// Lifecycle
onMounted(() => {
  // Simulate loading
  const timer = setTimeout(() => {
    isLoading.value = false
  }, 800)

  return () => clearTimeout(timer)
})
</script>
