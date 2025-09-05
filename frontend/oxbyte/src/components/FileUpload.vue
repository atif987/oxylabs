<template>
  <div class="space-y-4">
    <label v-if="label" class="block text-sm font-medium text-gray-700 dark:text-gray-200">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    
    <div 
      @click="triggerFileInput"
      @dragover.prevent="handleDragOver"
      @dragleave.prevent="handleDragLeave"
      @drop.prevent="handleDrop"
      class="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-amber-500 dark:hover:border-amber-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all cursor-pointer"
      :class="{ 'border-amber-500 bg-amber-50 dark:bg-amber-900/20': isDragOver }"
    >
      <svg class="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48">
        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      
      <div class="mt-6">
        <span class="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
          {{ selectedFile ? selectedFile.name : placeholder }}
        </span>
        
        <input 
          ref="fileInput"
          type="file" 
          class="sr-only" 
          :accept="accept"
          :multiple="multiple"
          @change="handleFileSelect"
        >
        
        <p class="text-sm text-gray-500 dark:text-gray-400">
          {{ fileTypesText }}
        </p>
        
        <!-- File preview for images -->
        <div v-if="selectedFile && isImage" class="mt-4">
          <img 
            :src="filePreview" 
            alt="File preview" 
            class="mx-auto max-w-xs max-h-32 object-contain rounded-lg border border-gray-200 dark:border-gray-600"
          >
        </div>
        
        <!-- File info -->
        <div v-if="selectedFile" class="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-600 dark:text-gray-300">{{ selectedFile.name }}</span>
            <button 
              @click.stop="removeFile"
              class="text-red-500 hover:text-red-700 dark:hover:text-red-400"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <div class="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {{ formatFileSize(selectedFile.size) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: [File, null],
    default: null
  },
  label: {
    type: String,
    default: 'File Upload'
  },
  placeholder: {
    type: String,
    default: 'Click here to upload files'
  },
  accept: {
    type: String,
    default: '.pdf,.doc,.docx,.txt,.jpg,.jpeg,.png'
  },
  maxSize: {
    type: Number,
    default: 10 * 1024 * 1024 // 10MB
  },
  required: {
    type: Boolean,
    default: false
  },
  multiple: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue', 'file-selected', 'file-removed'])

const fileInput = ref(null)
const selectedFile = ref(props.modelValue)
const isDragOver = ref(false)
const filePreview = ref('')

// Computed properties
const fileTypesText = computed(() => {
  const types = props.accept.split(',').map(type => type.trim().replace('.', '').toUpperCase())
  return `${types.join(', ')} files up to ${formatFileSize(props.maxSize)}`
})

const isImage = computed(() => {
  if (!selectedFile.value) return false
  return selectedFile.value.type.startsWith('image/')
})

// Methods
const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleFileSelect = (event) => {
  const file = event.target.files[0]
  if (file) {
    validateAndSetFile(file)
  }
}

const handleDragOver = (event) => {
  isDragOver.value = true
}

const handleDragLeave = (event) => {
  isDragOver.value = false
}

const handleDrop = (event) => {
  isDragOver.value = false
  const file = event.dataTransfer.files[0]
  if (file) {
    validateAndSetFile(file)
  }
}

const validateAndSetFile = (file) => {
  // Check file size
  if (file.size > props.maxSize) {
    alert(`File size must be less than ${formatFileSize(props.maxSize)}`)
    return
  }

  // Check file type
  const acceptedTypes = props.accept.split(',').map(type => type.trim())
  const fileExtension = '.' + file.name.split('.').pop().toLowerCase()
  const isValidType = acceptedTypes.some(type => {
    if (type.startsWith('.')) {
      return fileExtension === type
    }
    return file.type === type
  })

  if (!isValidType) {
    alert(`Please select a valid file type: ${props.accept}`)
    return
  }

  // Set file
  selectedFile.value = file
  emit('update:modelValue', file)
  emit('file-selected', file)

  // Create preview for images
  if (isImage.value) {
    const reader = new FileReader()
    reader.onload = (e) => {
      filePreview.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

const removeFile = () => {
  selectedFile.value = null
  filePreview.value = ''
  emit('update:modelValue', null)
  emit('file-removed')
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

// Watch for external changes
import { watch } from 'vue'
watch(() => props.modelValue, (newValue) => {
  selectedFile.value = newValue
})
</script> 