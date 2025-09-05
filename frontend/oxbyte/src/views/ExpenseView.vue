<template>
  <div class="min-h-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900 py-8">
    <div class="w-full mx-auto px-4">
      <!-- Back Button -->
      <div class="mb-6">
        <router-link 
          to="/dashboard" 
          class="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 text-sm border border-gray-200 dark:border-gray-600"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
          Back to Dashboard
        </router-link>
      </div>

      <div class="flex flex-col justify-center items-center m-0 p-0">
        <div class="header py-6 expense-container">
          <!-- Header -->
          <div class="text-center mb-10 animate-fade-in mt-10">
            <div class="bg-white dark:bg-gray-800 rounded-3xl p-8 mb-6 form-card">
              <h1 class="font-bold text-gray-800 dark:text-white mb-4 bg-clip-text text-transparent bg-green-600">
                Request for Tool / Medical / Expense
              </h1>
              <p>
                Need a new tool, medical allowance, or reimbursement for other expenses? Submit your request here for quick processing.
              </p>
            </div>
          </div>
        </div>
        <div class="py-2 mt-10 expense-container">
          <!-- Form -->
          <form @submit.prevent="handleSubmit">
            <div class="bg-white dark:bg-gray-800 rounded-3xl p-8">
              <!-- Step 1: Request Details -->
              <div class="mb-8 pt-6">
                <LabelCategory number="1" title="Request Details" variant="green" />
                <div class="space-y-6">
                  <FormTextarea
                    v-model="formData.detailedDescription"
                    label="Detailed Description"
                    placeholder="Provide detailed information about your request including specifications, model numbers, medical details, or expense breakdown"
                    :rows="5"
                    :maxlength="1000"
                    required
                  />
                  <p class="text-sm text-gray-500 dark:text-gray-400">Maximum 1000 characters</p>
                </div>
              </div>

              <!-- Step 2: Cost and Budget Information -->
              <div class="mb-8 pt-8">
                <LabelCategory number="2" title="Cost and Budget Information" variant="green" />
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div class="space-y-2">
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-200">
                      Estimated Cost <span class="text-red-500">*</span>
                    </label>
                    <div class="relative">
                      <span class="absolute left-4 top-3 text-gray-500 dark:text-gray-400 font-medium text-sm">Rs</span>
                      <input 
                        v-model="formData.estimatedCost"
                        type="number" 
                        class="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200 text-sm"
                        placeholder="5000"
                        min="0"
                        step="0.01"
                        required
                      >
                    </div>
                  </div>
                </div>
              </div>

              <!-- Step 3: Supporting Documents -->
              <div class="mb-8 pt-8">
                <LabelCategory number="3" title="Supporting Documents" variant="green" />
                <div class="space-y-4">
                  <div 
                    @click="triggerFileInput"
                    class="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-green-500 dark:hover:border-green-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all cursor-pointer"
                  >
                    <svg class="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                      <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <div class="mt-6">
                      <span class="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
                        {{ selectedFile ? selectedFile.name : 'Click here to upload files to support your request' }}
                      </span>
                      <input 
                        ref="fileInput"
                        type="file" 
                        class="sr-only" 
                        accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
                        @change="handleFileSelect"
                      >
                      <p class="text-sm text-gray-500 dark:text-gray-400">
                        PDF, DOC, TXT, or Image files up to 10MB
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Submit Button -->
              <div class="flex justify-end pt-8">
                <button 
                  type="submit"
                  :disabled="isSubmitting"
                  class="px-10 py-3 rounded-xl bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white transition-all duration-200 text-sm flex items-center gap-2"
                >
                  <svg v-if="isSubmitting" class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {{ isSubmitting ? 'Submitting...' : 'Submit Request' }}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import FormInput from '@/components/FormInput.vue'
import FormTextarea from '@/components/FormTextarea.vue'
import LabelCategory from '@/components/LabelCategory.vue'

const router = useRouter()
const isSubmitting = ref(false)
const fileInput = ref(null)
const selectedFile = ref(null)

// Form data
const formData = ref({
  detailedDescription: '',
  businessJustification: '',
  estimatedCost: '',
  budgetCode: ''
})

// File handling
const triggerFileInput = () => {
  fileInput.value?.click()
}

const handleFileSelect = (event) => {
  const file = event.target.files[0]
  if (file) {
    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB')
      event.target.value = ''
      return
    }
    selectedFile.value = file
  }
}

// Form submission
const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  isSubmitting.value = true

  try {
    // Prepare form data
    const submitData = new FormData()
    submitData.append('detailed_description', formData.value.detailedDescription)
    submitData.append('business_justification', formData.value.businessJustification)
    submitData.append('estimated_cost', formData.value.estimatedCost)
    submitData.append('budget_code', formData.value.budgetCode)
    
    if (selectedFile.value) {
      submitData.append('attachment', selectedFile.value)
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Show success message
    alert('Expense request submitted successfully!')
    
    // Reset form
    resetForm()
    
    // Redirect to dashboard
    router.push('/dashboard')
    
  } catch (error) {
    console.error('Error submitting form:', error)
    alert('Failed to submit expense request. Please try again.')
  } finally {
    isSubmitting.value = false
  }
}

// Form validation
const validateForm = () => {
  const errors = []

  if (!formData.value.detailedDescription.trim()) {
    errors.push('Please provide a detailed description')
  }

  if (!formData.value.estimatedCost || parseFloat(formData.value.estimatedCost) <= 0) {
    errors.push('Please provide a valid estimated cost')
  }

  if (errors.length > 0) {
    alert('Please fix the following errors:\n' + errors.join('\n'))
    return false
  }

  return true
}

// Reset form
const resetForm = () => {
  formData.value = {
    detailedDescription: '',
    businessJustification: '',
    estimatedCost: '',
    budgetCode: ''
  }
  selectedFile.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}
</script>

<style scoped>
.expense-container {
  width: 100%;
  max-width: 900px;
}
.animate-fade-in {
  animation: fadeInUp 0.6s ease-out;
}

.form-card {
  transition: all 0.3s ease;
}

.form-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
