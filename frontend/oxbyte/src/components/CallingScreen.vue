<template>
  <div class="fixed inset-0 bg-gradient-to-b from-green-400 to-green-600 z-50 flex flex-col">
    <!-- Call Info -->
    <div class="flex-1 flex flex-col items-center justify-center text-white p-8">
      <div class="h-32 w-32 md:h-40 md:w-40 mb-6 ring-4 ring-white ring-opacity-30 rounded-full overflow-hidden">
        <img 
          :src="contact.avatar"
          v-if="contact.avatar" 
          :alt="contact.name"
          class="w-full h-full object-cover"
        />
        <div v-if="!contact.avatar" class="w-full h-full bg-white bg-opacity-20 text-white text-4xl flex items-center justify-center">
          {{ contact.name.charAt(0).toUpperCase() }}
        </div>
      </div>

      <h2 class="text-2xl md:text-3xl font-semibold mb-2">{{ contact.name }}</h2>
      <p class="text-lg opacity-90 mb-4">{{ contact.phone }}</p>

      <div class="text-center">
        <p v-if="callStatus === 'connecting'" class="text-lg opacity-80 animate-pulse">Connecting...</p>
        <p v-else-if="callStatus === 'ringing'" class="text-lg opacity-80 animate-pulse">
          {{ isIncoming ? 'Incoming call...' : 'Ringing...' }}
        </p>
        <p v-else-if="callStatus === 'connected'" class="text-lg opacity-80">{{ formatDuration(callDuration) }}</p>
      </div>

      <div v-if="callType === 'video' && callStatus === 'connected'" class="mt-8 text-center">
        <p class="text-sm opacity-70">Video call active</p>
      </div>
    </div>

    <!-- Call Controls -->
    <div class="p-6 pb-8">
      <div v-if="isIncoming && callStatus === 'ringing'" class="flex justify-center items-center gap-8">
        <!-- Incoming call controls -->
        <button
          @click="handleDecline"
          class="h-16 w-16 rounded-full bg-red-500 hover:bg-red-600 text-white transition-colors"
        >
          <svg class="h-6 w-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <button
          @click="handleAccept"
          class="h-16 w-16 rounded-full bg-green-500 hover:bg-green-600 text-white transition-colors"
        >
          <svg class="h-6 w-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </button>
      </div>
      <div v-else class="flex justify-center items-center gap-4">
        <!-- Active call controls -->
        <!-- Mute -->
        <button
          @click="isMuted = !isMuted"
          :class="`h-12 w-12 rounded-full transition-colors ${
            isMuted ? 'bg-red-500 hover:bg-red-600' : 'bg-white bg-opacity-20 hover:bg-opacity-30'
          } text-white`"
        >
          <svg v-if="isMuted" class="h-5 w-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
          </svg>
          <svg v-else class="h-5 w-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        </button>

        <!-- Speaker -->
        <button
          @click="isSpeakerOn = !isSpeakerOn"
          :class="`h-12 w-12 rounded-full transition-colors ${
            isSpeakerOn ? 'bg-green-500 hover:bg-green-600' : 'bg-white bg-opacity-20 hover:bg-opacity-30'
          } text-white`"
        >
          <svg class="h-5 w-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
        </button>

        <!-- Video (if video call) -->
        <button
          v-if="callType === 'video'"
          @click="isVideoOn = !isVideoOn"
          :class="`h-12 w-12 rounded-full transition-colors ${
            !isVideoOn ? 'bg-red-500 hover:bg-red-600' : 'bg-white bg-opacity-20 hover:bg-opacity-30'
          } text-white`"
        >
          <svg v-if="isVideoOn" class="h-5 w-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          <svg v-else class="h-5 w-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636M5.636 18.364l12.728-12.728" />
          </svg>
        </button>

        <!-- End Call -->
        <button
          @click="onEndCall"
          class="h-16 w-16 rounded-full bg-red-500 hover:bg-red-600 text-white transition-colors"
        >
          <svg class="h-6 w-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// Props
const props = defineProps({
  contact: {
    type: Object,
    required: true
  },
  callType: {
    type: String,
    default: 'audio'
  },
  isIncoming: {
    type: Boolean,
    default: false
  },
  onEndCall: {
    type: Function,
    required: true
  },
  onAcceptCall: {
    type: Function,
    default: null
  },
  onDeclineCall: {
    type: Function,
    default: null
  }
})

// Reactive data
const callDuration = ref(0)
const isMuted = ref(false)
const isVideoOn = ref(props.callType === 'video')
const isSpeakerOn = ref(false)
const callStatus = ref(props.isIncoming ? 'ringing' : 'connecting')

let interval = null

// Methods
const formatDuration = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

const handleAccept = () => {
  callStatus.value = 'connected'
  if (props.onAcceptCall) {
    props.onAcceptCall()
  }
}

const handleDecline = () => {
  if (props.onDeclineCall) {
    props.onDeclineCall()
  }
}

// Lifecycle
onMounted(() => {
  if (callStatus.value === 'connected') {
    interval = setInterval(() => {
      callDuration.value++
    }, 1000)
  }
})

onUnmounted(() => {
  if (interval) {
    clearInterval(interval)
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
