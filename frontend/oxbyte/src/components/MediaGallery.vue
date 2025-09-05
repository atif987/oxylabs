<template>
  <div class="p-4">
    <!-- Filter Tabs -->
    <div class="flex gap-2 mb-4 overflow-x-auto">
      <button
        v-for="filter in filters"
        :key="filter.key"
        :class="`whitespace-nowrap px-3 py-1 rounded-md text-sm transition-colors ${
          activeFilter === filter.key
            ? 'bg-green-500 hover:bg-green-600 text-white'
            : 'text-gray-600 hover:bg-gray-100 border border-gray-300'
        }`"
        @click="activeFilter = filter.key"
      >
        <svg v-if="filter.icon" class="h-4 w-4 mr-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path v-if="filter.key === 'photos'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          <path v-else-if="filter.key === 'videos'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          <path v-else-if="filter.key === 'documents'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          <path v-else-if="filter.key === 'links'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
        {{ filter.label }}
      </button>
    </div>

    <!-- Media Content -->
    <div class="space-y-6">
      <!-- Photos -->
      <div v-if="activeFilter === 'all' || activeFilter === 'photos'">
        <h4 class="text-sm font-medium text-gray-500 mb-3">Photos ({{ mockMedia.photos.length }})</h4>
        <div class="grid grid-cols-3 gap-2">
          <div
            v-for="photo in mockMedia.photos"
            :key="photo.id"
            class="relative aspect-square bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
          >
            <img :src="photo.url || '/logo.png'" alt="" class="w-full h-full object-cover" />
            <div class="absolute bottom-1 right-1 bg-black bg-opacity-50 text-white text-xs px-1 rounded">
              {{ photo.date }}
            </div>
          </div>
        </div>
      </div>

      <!-- Videos -->
      <div v-if="activeFilter === 'all' || activeFilter === 'videos'">
        <h4 class="text-sm font-medium text-gray-500 mb-3">Videos ({{ mockMedia.videos.length }})</h4>
        <div class="grid grid-cols-3 gap-2">
          <div
            v-for="video in mockMedia.videos"
            :key="video.id"
            class="relative aspect-square bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
          >
            <img :src="video.url || '/logo.png'" alt="" class="w-full h-full object-cover" />
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="w-8 h-8 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                <svg class="h-4 w-4 text-white ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div class="absolute bottom-1 left-1 bg-black bg-opacity-50 text-white text-xs px-1 rounded">
              {{ video.duration }}
            </div>
            <div class="absolute bottom-1 right-1 bg-black bg-opacity-50 text-white text-xs px-1 rounded">
              {{ video.date }}
            </div>
          </div>
        </div>
      </div>

      <!-- Documents -->
      <div v-if="activeFilter === 'all' || activeFilter === 'documents'">
        <h4 class="text-sm font-medium text-gray-500 mb-3">Documents ({{ mockMedia.documents.length }})</h4>
        <div class="space-y-2">
          <div
            v-for="doc in mockMedia.documents"
            :key="doc.id"
            class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer"
          >
            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 truncate">{{ doc.name }}</p>
              <p class="text-xs text-gray-500">
                {{ doc.size }} • {{ doc.date }}
              </p>
            </div>
            <button class="text-gray-400 hover:text-gray-600 p-1 rounded transition-colors">
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Links -->
      <div v-if="activeFilter === 'all' || activeFilter === 'links'">
        <h4 class="text-sm font-medium text-gray-500 mb-3">Links ({{ mockMedia.links.length }})</h4>
        <div class="space-y-2">
          <div
            v-for="link in mockMedia.links"
            :key="link.id"
            class="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer"
          >
            <div class="flex items-start gap-3">
              <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg class="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-900 line-clamp-2">{{ link.title }}</p>
                <p class="text-xs text-blue-600 truncate mt-1">{{ link.url }}</p>
                <p class="text-xs text-gray-500 mt-1">{{ link.date }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Props
const props = defineProps({
  chatId: {
    type: String,
    required: true
  }
})

// Mock data
const mockMedia = {
  photos: [
    { id: '1', url: '/logo.png?height=100&width=100', type: 'image', date: 'Today' },
    { id: '2', url: '/logo.png?height=100&width=100', type: 'image', date: 'Today' },
    { id: '3', url: '/logo.png?height=100&width=100', type: 'image', date: 'Yesterday' },
    { id: '4', url: '/logo.png?height=100&width=100', type: 'image', date: 'Yesterday' },
    { id: '5', url: '/logo.png?height=100&width=100', type: 'image', date: 'Dec 20' },
    { id: '6', url: '/logo.png?height=100&width=100', type: 'image', date: 'Dec 20' }
  ],
  videos: [
    { id: '1', url: '/logo.png?height=100&width=100', type: 'video', duration: '2:30', date: 'Today' },
    { id: '2', url: '/logo.png?height=100&width=100', type: 'video', duration: '1:45', date: 'Yesterday' }
  ],
  documents: [
    { id: '1', name: 'Scholarship_Application.pdf', size: '2.3 MB', date: 'Today', type: 'pdf' },
    { id: '2', name: 'Resume_Template.docx', size: '1.1 MB', date: 'Yesterday', type: 'doc' },
    { id: '3', name: 'Requirements_List.txt', size: '0.5 MB', date: 'Dec 20', type: 'txt' }
  ],
  links: [
    {
      id: '1',
      url: 'https://brightscholarship.com/hennge-global-internship-program-2025/',
      title: 'Hennge Global Internship Program 2025',
      date: 'Today'
    },
    {
      id: '2',
      url: 'https://brightscholarship.com/study-in-switzerland-without-ielts-2025/',
      title: 'Study in Switzerland without IELTS 2025',
      date: 'Yesterday'
    }
  ]
}

// Reactive data
const activeFilter = ref('all')

// Filter options
const filters = [
  { key: 'all', label: 'All', icon: null },
  { key: 'photos', label: 'Photos', icon: 'image' },
  { key: 'videos', label: 'Videos', icon: 'video' },
  { key: 'documents', label: 'Documents', icon: 'document' },
  { key: 'links', label: 'Links', icon: 'link' }
]
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
