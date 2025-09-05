<template>
  <div class="p-4">
    <!-- Add Member Button -->
    <button class="w-full mb-4 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition-colors flex items-center justify-center">
      <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
      </svg>
      Add participant
    </button>

    <!-- Search -->
    <div class="relative mb-4">
      <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search members"
        class="pl-10 bg-gray-50 border-gray-200 focus:border-green-500 focus:ring-green-500 w-full px-3 py-2 border rounded-md"
      />
    </div>

    <!-- Members Count -->
    <div class="text-sm text-gray-500 mb-4">
      {{ filteredMembers.length }} of {{ mockMembers.length }} participants
    </div>

    <!-- Members List -->
    <div class="space-y-1">
      <div
        v-for="member in filteredMembers"
        :key="member.id"
        class="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg"
      >
        <div class="relative">
          <div class="h-12 w-12 rounded-full overflow-hidden">
            <img 
              :src="member.avatar || '/logo.png'" 
              :alt="member.name"
              class="w-full h-full object-cover"
            />
            <div v-if="!member.avatar" class="w-full h-full bg-gray-300 text-gray-600 flex items-center justify-center">
              {{ member.name.charAt(0).toUpperCase() }}
            </div>
          </div>
          <div v-if="member.isOnline" class="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
        </div>

        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2">
            <h4 class="font-medium text-gray-900 truncate">{{ member.name }}</h4>
            <div v-if="member.role === 'admin'" class="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded flex items-center">
              <svg class="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Admin
            </div>
          </div>
          <p class="text-sm text-gray-500 truncate">{{ member.phone }}</p>
          <p class="text-xs text-gray-400">{{ member.isOnline ? 'online' : 'last seen recently' }}</p>
        </div>

        <div v-if="member.name !== 'You'" class="relative">
          <button 
            class="text-gray-400 hover:text-gray-600 p-2 rounded transition-colors"
            @click="toggleDropdown(member.id)"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>
          
          <!-- Dropdown Menu -->
          <div v-if="activeDropdown === member.id" class="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
            <div class="py-1">
              <button 
                class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                @click="handleMemberAction(member.id, 'message')"
              >
                Message {{ member.name }}
              </button>
              <button 
                class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                @click="handleMemberAction(member.id, 'view')"
              >
                View contact
              </button>
              <button 
                v-if="member.role !== 'admin'"
                class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                @click="handleMemberAction(member.id, 'makeAdmin')"
              >
                <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Make group admin
              </button>
              <button 
                class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                @click="handleMemberAction(member.id, 'remove')"
              >
                Remove from group
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

// Props
const props = defineProps({
  chatId: {
    type: String,
    required: true
  }
})

// Mock data
const mockMembers = [
  {
    id: '1',
    name: 'You',
    phone: '+1 234 567 8900',
    role: 'admin',
    avatar: '/logo.png?height=40&width=40',
    isOnline: true
  },
  {
    id: '2',
    name: 'Gi',
    phone: '+1 234 567 8901',
    role: 'member',
    avatar: '/logo.png?height=40&width=40',
    isOnline: true
  },
  {
    id: '3',
    name: 'Mubeen Jabbar',
    phone: '+1 234 567 8902',
    role: 'member',
    avatar: '/logo.png?height=40&width=40',
    isOnline: false
  },
  {
    id: '4',
    name: 'Hassan',
    phone: '+1 234 567 8903',
    role: 'admin',
    avatar: '/logo.png?height=40&width=40',
    isOnline: true
  },
  {
    id: '5',
    name: 'Usama Javed',
    phone: '+1 234 567 8904',
    role: 'member',
    avatar: '/logo.png?height=40&width=40',
    isOnline: false
  },
  {
    id: '6',
    name: 'Beta Scholarships',
    phone: '+1 234 567 8905',
    role: 'member',
    avatar: '/logo.png?height=40&width=40',
    isOnline: true
  },
  {
    id: '7',
    name: 'Abdullah',
    phone: '+1 234 567 8906',
    role: 'member',
    avatar: '/logo.png?height=40&width=40',
    isOnline: false
  },
  {
    id: '8',
    name: 'Stellar',
    phone: '+1 234 567 8907',
    role: 'member',
    avatar: '/logo.png?height=40&width=40',
    isOnline: true
  }
]

// Reactive data
const searchQuery = ref('')
const activeDropdown = ref(null)

// Computed
const filteredMembers = computed(() => {
  return mockMembers.filter(
    (member) => member.name.toLowerCase().includes(searchQuery.value.toLowerCase()) || member.phone.includes(searchQuery.value)
  )
})

// Methods
const handleMemberAction = (memberId, action) => {
  console.log(`${action} member:`, memberId)
  // Implement member actions (remove, make admin, etc.)
  activeDropdown.value = null
}

const toggleDropdown = (memberId) => {
  activeDropdown.value = activeDropdown.value === memberId ? null : memberId
}

// Close dropdown when clicking outside
const closeDropdown = () => {
  activeDropdown.value = null
}

// Add click outside listener
onMounted(() => {
  document.addEventListener('click', closeDropdown)
})

onUnmounted(() => {
  document.removeEventListener('click', closeDropdown)
})
</script>
