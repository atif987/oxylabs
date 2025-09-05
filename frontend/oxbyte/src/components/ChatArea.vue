<template>
  <!-- Show calling screen if active -->
  <CallingScreen
    v-if="showCallingScreen"
    :contact="{
      name: selectedChat.name,
      avatar: selectedChat.avatar,
      phone: '+1 234 567 8900'
    }"
    :callType="callType"
    :onEndCall="handleEndCall"
  />

  <!-- Show empty state if no chat selected -->
  <div v-else-if="!selectedChat" class="flex-1 flex items-center justify-center bg-gray-50">
    <div class="text-center px-4">
      <div class="w-32 h-32 md:w-64 md:h-64 mx-auto mb-8 bg-gray-200 rounded-full flex items-center justify-center">
        <div class="text-3xl md:text-6xl text-gray-400">💬</div>
      </div>
      <h2 class="text-xl md:text-2xl font-semibold text-gray-700 mb-2">WhatsApp Web</h2>
      <p class="text-gray-500 max-w-md text-sm md:text-base">
        Send and receive messages without keeping your phone online. Use WhatsApp on up to 4 linked devices and 1
        phone at the same time.
      </p>
    </div>
  </div>

  <!-- Main chat interface -->
  <div v-else class="flex h-full w-full">
    <!-- Main Chat Area - Full width when info panel is closed -->
    <div
      :class="`flex flex-col bg-white relative transition-all duration-300 ${showChatInfo ? 'w-0 md:flex-1' : 'flex-1'}`"
    >
      <!-- Chat Header -->
      <div class="bg-gray-50 px-3 md:px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <div class="flex items-center gap-3 flex-1 cursor-pointer" @click="handleHeaderClick">
          <!-- Back button for mobile -->
          <button
            class="md:hidden text-gray-600 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            @click.stop="onBackToChats"
          >
            <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>

          <div class="h-8 w-8 md:h-10 md:w-10 rounded-full overflow-hidden bg-gray-300 text-gray-600 text-xs md:text-sm flex items-center justify-center">
            <img 
              v-if="selectedChat.avatar"
              :src="selectedChat.avatar" 
              :alt="selectedChat.name"
              class="w-full h-full object-cover"
            />
            <span v-else>{{ selectedChat.name.charAt(0).toUpperCase() }}</span>
          </div>
          <div class="min-w-0 flex-1">
            <h2 class="font-semibold text-gray-900 text-sm md:text-base truncate">{{ selectedChat.name }}</h2>
            <p class="text-xs md:text-sm text-gray-500 truncate">
              {{ selectedChat.type === 'group' ? 'click here for group info' : 'last seen recently' }}
            </p>
          </div>
        </div>
        <div class="flex items-center gap-1 md:gap-2">
          <button class="text-gray-600 h-8 w-8 md:h-10 md:w-10 p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <svg class="h-4 w-4 md:h-5 md:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            class="text-gray-600 h-8 w-8 md:h-10 md:w-10 p-2 hover:bg-gray-100 rounded-lg transition-colors hidden sm:block"
            @click="handleAudioCall"
          >
            <svg class="h-4 w-4 md:h-5 md:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </button>
          <button
            class="text-gray-600 h-8 w-8 md:h-10 md:w-10 p-2 hover:bg-gray-100 rounded-lg transition-colors hidden sm:block"
            @click="handleVideoCall"
          >
            <svg class="h-4 w-4 md:h-5 md:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button class="text-gray-600 h-8 w-8 md:h-10 md:w-10 p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <svg class="h-4 w-4 md:h-5 md:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Messages Area with Background -->
      <div
        class="flex-1 overflow-y-auto bg-gray-50"
      >
        <MessageList :chatId="selectedChat.id" />
      </div>

      <!-- Custom Emoji Picker -->
      <div class="emoji-picker-container">
        <EmojiPickerCustom 
          v-if="showEmojiPicker"
          :onEmojiClick="handleEmojiClick" 
          :onClose="() => showEmojiPicker = false" 
        />
      </div>

      <!-- Message Input -->
      <div class="bg-gray-50 px-3 md:px-4 py-2 md:py-3 border-t border-gray-200">
        <div v-if="isRecording" class="flex items-center gap-3 bg-white rounded-full px-4 py-2 border border-gray-300">
          <!-- Recording UI -->
          <div class="flex items-center gap-2 flex-1">
            <div class="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span class="text-sm text-gray-600">Recording... {{ formatRecordingTime(recordingTime) }}</span>
          </div>
          <button @click="stopRecording" class="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors">
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div v-else class="flex items-center gap-2 md:gap-3">
          <!-- Normal input UI -->
          <!-- Plus button for attachments -->
          <button
            class="text-gray-600 h-8 w-8 md:h-10 md:w-10 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            @click="handleFileAttachment"
          >
            <svg class="h-4 w-4 md:h-5 md:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
          </button>

          <div class="flex-1 relative bg-white rounded-full border border-gray-300 flex items-center">
            <!-- Emoji button inside input -->
            <button
              class="text-gray-600 h-8 w-8 ml-1 p-2 hover:bg-gray-100 rounded-full transition-colors"
              @click="showEmojiPicker = !showEmojiPicker"
            >
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>

            <input
              v-model="message"
              type="text"
              placeholder="Type a message"
              @keypress="handleKeyPress"
              class="border-0 bg-transparent focus:ring-0 focus:border-0 text-sm md:text-base px-2 flex-1 outline-none"
            />

            <!-- Send button inside input -->
            <button 
              class="text-gray-600 h-8 w-8 mr-1 p-2 hover:bg-gray-100 rounded-full transition-colors" 
              @click="handleSendMessage"
            >
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>

          <!-- Mic button -->
          <button
            @click="startRecording"
            class="bg-green-500 hover:bg-green-600 text-white h-8 w-8 md:h-10 md:w-10 rounded-full p-2 transition-colors"
          >
            <svg class="h-3 w-3 md:h-4 md:w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Hidden file input -->
      <input
        ref="fileInput"
        type="file"
        multiple
        accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.txt"
        @change="handleFileSelect"
        class="hidden"
      />
    </div>

    <!-- Chat Info Panel - Only shows when open -->
    <div v-if="showChatInfo" class="w-full md:w-80 flex-shrink-0">
      <ChatInfo :chat="selectedChat" :onClose="() => showChatInfo = false" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import MessageList from './MessageList.vue'
import EmojiPickerCustom from './EmojiPickerCustom.vue'
import ChatInfo from './ChatInfo.vue'
import CallingScreen from './CallingScreen.vue'

// Props
const props = defineProps({
  selectedChat: {
    type: Object,
    default: null
  },
  onBackToChats: {
    type: Function,
    required: true
  }
})

// Reactive data
const message = ref('')
const showEmojiPicker = ref(false)
const showChatInfo = ref(false)
const showCallingScreen = ref(false)
const callType = ref('audio')
const isRecording = ref(false)
const recordingTime = ref(0)
const mediaRecorder = ref(null)
const fileInput = ref(null)
let recordingInterval = null

// Methods
const handleSendMessage = () => {
  if (message.value.trim()) {
    // Handle sending message
    message.value = ''
    showEmojiPicker.value = false
  }
}

const handleEmojiClick = (emoji) => {
  message.value += emoji
}

const handleFileAttachment = () => {
  fileInput.value?.click()
}

const handleFileSelect = (event) => {
  const files = event.target.files
  if (files && files.length > 0) {
    // Handle file upload
    console.log('Selected files:', files)
    // You can implement file upload logic here
  }
}

const startRecording = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    const recorder = new MediaRecorder(stream)

    mediaRecorder.value = recorder
    isRecording.value = true
    recordingTime.value = 0

    // Start recording timer
    recordingInterval = setInterval(() => {
      recordingTime.value++
    }, 1000)

    recorder.start()

    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        // Handle recorded audio data
        console.log('Recording data:', event.data)
        // You can implement audio message sending logic here
      }
    }
  } catch (error) {
    console.error('Error starting recording:', error)
  }
}

const stopRecording = () => {
  if (mediaRecorder.value && isRecording.value) {
    mediaRecorder.value.stop()
    mediaRecorder.value.stream.getTracks().forEach((track) => track.stop())
    mediaRecorder.value = null
    isRecording.value = false
    recordingTime.value = 0

    if (recordingInterval) {
      clearInterval(recordingInterval)
    }
  }
}

const formatRecordingTime = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

const handleHeaderClick = () => {
  showChatInfo.value = true
}

const handleAudioCall = () => {
  callType.value = 'audio'
  showCallingScreen.value = true
}

const handleVideoCall = () => {
  callType.value = 'video'
  showCallingScreen.value = true
}

const handleEndCall = () => {
  showCallingScreen.value = false
}

const handleKeyPress = (event) => {
  if (event.key === 'Enter') {
    handleSendMessage()
  }
}

// Lifecycle
onUnmounted(() => {
  if (recordingInterval) {
    clearInterval(recordingInterval)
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
