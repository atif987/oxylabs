<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-lg w-full max-w-md max-h-[90vh] flex flex-col">
      <!-- Header -->
      <div class="bg-green-500 text-white p-4 flex items-center gap-3 rounded-t-lg">
        <button class="text-white hover:bg-green-600 p-2 rounded transition-colors" @click="onClose">
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h2 class="text-lg font-semibold">{{ step === 'select' ? 'Add group participants' : 'New group' }}</h2>
        <div class="ml-auto text-sm">
          {{ step === 'select' ? `${selectedContacts.length} of ${mockContacts.length}` : '' }}
        </div>
      </div>

      <div v-if="step === 'select'">
        <!-- Search -->
        <div class="p-4 border-b border-gray-200">
          <div class="relative">
            <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search contacts"
              class="pl-10 bg-gray-50 border-gray-200 focus:border-green-500 focus:ring-green-500 w-full px-3 py-2 border rounded-md"
            />
          </div>
        </div>

        <!-- Selected Contacts -->
        <div v-if="selectedContacts.length > 0" class="p-4 border-b border-gray-200">
          <div class="flex flex-wrap gap-2">
            <div
              v-for="contact in selectedContactsData"
              :key="contact.id"
              class="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
            >
              <div class="h-4 w-4 rounded-full overflow-hidden">
                <img 
                  :src="contact.avatar || '/logo.png'" 
                  :alt="contact.name"
                  class="w-full h-full object-cover"
                />
                <div v-if="!contact.avatar" class="w-full h-full bg-gray-300 text-gray-600 text-xs flex items-center justify-center">
                  {{ contact.name.charAt(0) }}
                </div>
              </div>
              {{ contact.name }}
              <button
                class="h-4 w-4 p-0 hover:bg-green-200 rounded-full transition-colors"
                @click="toggleContact(contact.id)"
              >
                <svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Contacts List -->
        <div class="flex-1 overflow-y-auto">
          <div
            v-for="contact in filteredContacts"
            :key="contact.id"
            class="flex items-center gap-3 p-4 hover:bg-gray-50 cursor-pointer"
            @click="toggleContact(contact.id)"
          >
            <div class="h-12 w-12 rounded-full overflow-hidden">
              <img 
                :src="contact.avatar || '/logo.png'" 
                :alt="contact.name"
                class="w-full h-full object-cover"
              />
              <div v-if="!contact.avatar" class="w-full h-full bg-gray-300 text-gray-600 flex items-center justify-center">
                {{ contact.name.charAt(0).toUpperCase() }}
              </div>
            </div>
            <div class="flex-1 min-w-0">
              <h4 class="font-medium text-gray-900 truncate">{{ contact.name }}</h4>
              <p class="text-sm text-gray-500 truncate">{{ contact.phone }}</p>
            </div>
            <div
              :class="`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                selectedContacts.includes(contact.id) ? 'bg-green-500 border-green-500' : 'border-gray-300'
              }`"
            >
              <svg v-if="selectedContacts.includes(contact.id)" class="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Next Button -->
        <div class="p-4 border-t border-gray-200">
          <button
            @click="handleNext"
            :disabled="selectedContacts.length === 0"
            class="w-full bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white rounded-md transition-colors disabled:cursor-not-allowed px-4 py-2 flex items-center justify-center"
          >
            Next
            <svg class="h-4 w-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div v-else>
        <!-- Group Details -->
        <div class="flex-1 overflow-y-auto p-4 space-y-6">
          <!-- Group Avatar -->
          <div class="flex items-center gap-4">
            <div class="relative">
              <div class="h-16 w-16 rounded-full overflow-hidden bg-gray-300 flex items-center justify-center">
                <svg class="h-6 w-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <button class="absolute -bottom-1 -right-1 h-6 w-6 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center transition-colors">
                <svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>
            <div class="flex-1">
              <input
                v-model="groupName"
                type="text"
                placeholder="Group subject"
                class="border-0 border-b border-gray-300 rounded-none focus:border-green-500 focus:ring-0 text-lg font-medium w-full outline-none"
              />
            </div>
          </div>

          <!-- Group Description -->
          <div>
            <input
              v-model="groupDescription"
              type="text"
              placeholder="Group description (optional)"
              class="border-0 border-b border-gray-300 rounded-none focus:border-green-500 focus:ring-0 w-full outline-none"
            />
          </div>

          <!-- Participants -->
          <div>
            <h4 class="text-sm font-medium text-gray-500 mb-3">Participants: {{ selectedContacts.length }}</h4>
            <div class="space-y-2">
              <div
                v-for="contact in selectedContactsData"
                :key="contact.id"
                class="flex items-center gap-3"
              >
                <div class="h-10 w-10 rounded-full overflow-hidden">
                  <img 
                    :src="contact.avatar || '/logo.png'" 
                    :alt="contact.name"
                    class="w-full h-full object-cover"
                  />
                  <div v-if="!contact.avatar" class="w-full h-full bg-gray-300 text-gray-600 flex items-center justify-center">
                    {{ contact.name.charAt(0).toUpperCase() }}
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <h4 class="font-medium text-gray-900 truncate">{{ contact.name }}</h4>
                  <p class="text-sm text-gray-500 truncate">{{ contact.phone }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Create Button -->
        <div class="p-4 border-t border-gray-200">
          <button
            @click="handleCreateGroup"
            :disabled="!groupName.trim()"
            class="w-full bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white rounded-md transition-colors disabled:cursor-not-allowed px-4 py-2"
          >
            Create Group
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Props
const props = defineProps({
  onClose: {
    type: Function,
    required: true
  }
})

// Mock data
const mockContacts = [
  { id: '1', name: 'Gi', phone: '+1 234 567 8901', avatar: '/logo.png?height=40&width=40' },
  { id: '2', name: 'Mubeen Jabbar', phone: '+1 234 567 8902', avatar: '/logo.png?height=40&width=40' },
  { id: '3', name: 'Hassan', phone: '+1 234 567 8903', avatar: '/logo.png?height=40&width=40' },
  { id: '4', name: 'Usama Javed', phone: '+1 234 567 8904', avatar: '/logo.png?height=40&width=40' },
  { id: '5', name: 'Abdullah', phone: '+1 234 567 8905', avatar: '/logo.png?height=40&width=40' },
  { id: '6', name: 'Stellar', phone: '+1 234 567 8906', avatar: '/logo.png?height=40&width=40' },
  { id: '7', name: 'Beta Scholarships', phone: '+1 234 567 8907', avatar: '/logo.png?height=40&width=40' }
]

// Reactive data
const step = ref('select')
const selectedContacts = ref([])
const searchQuery = ref('')
const groupName = ref('')
const groupDescription = ref('')

// Computed
const filteredContacts = computed(() => {
  return mockContacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const selectedContactsData = computed(() => {
  return mockContacts.filter((contact) => selectedContacts.value.includes(contact.id))
})

// Methods
const toggleContact = (contactId) => {
  if (selectedContacts.value.includes(contactId)) {
    selectedContacts.value = selectedContacts.value.filter((id) => id !== contactId)
  } else {
    selectedContacts.value = [...selectedContacts.value, contactId]
  }
}

const handleNext = () => {
  if (selectedContacts.value.length > 0) {
    step.value = 'details'
  }
}

const handleCreateGroup = () => {
  // Implement group creation logic
  console.log('Creating group:', { 
    groupName: groupName.value, 
    groupDescription: groupDescription.value, 
    members: selectedContacts.value 
  })
  props.onClose()
}
</script>
