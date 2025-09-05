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
        <div class="header py-6 suggestion-container">
          <!-- Header -->
          <div class="text-center mb-10 animate-fade-in mt-10">
            <div class="bg-white dark:bg-gray-800 rounded-3xl p-8 mb-6 form-card">
              <h1 class="text-gray-800 dark:text-white mb-4 bg-clip-text text-transparent bg-green-600">
                Share Your Suggestions
              </h1>
              <p>
                Have ideas to improve our workplace, processes, or culture? We'd love to hear from you! Share your suggestions and help us grow together.
              </p>
            </div>
          </div>
        </div>
        <div class="py-2 mt-10 suggestion-container">
          <!-- Form -->
          <form @submit.prevent="handleSubmit">
            <div class="bg-white dark:bg-gray-800 rounded-3xl p-8">
              <!-- Step 1: Suggestion Details -->
              <div class="mb-8 pt-6">
                <LabelCategory number="1" title="Suggestion Details" variant="green" />
                <div class="space-y-6">
                  <FormInput
                    v-model="formData.title"
                    type="text"
                    label="Suggestion Title"
                    placeholder="Enter a clear, descriptive title for your suggestion"
                    required
                  />

                  <FormTextarea
                    v-model="formData.description"
                    label="Detailed Description"
                    placeholder="Provide a detailed description of your suggestion, including the problem it solves and how it can be implemented."
                    :rows="5"
                    required
                  />
                </div>
              </div>

              <!-- Step 2: Category and Benefits -->
              <div class="mb-8 pt-8">
                <LabelCategory number="2" title="Category and Benefits" variant="amber" />
                <div class="space-y-6">
                  <FormSelect
                    v-model="formData.category"
                    label="Category"
                    placeholder="Select a category"
                    :options="categoryOptions"
                    required
                  />

                  <FormTextarea
                    v-model="formData.benefits"
                    label="Expected Benefits"
                    placeholder="Explain the benefits and positive impact this suggestion will have on the organization, employees, or customers."
                    :rows="4"
                    required
                  />
                </div>
              </div>

              <!-- Step 3: Priority and Timeline -->
              <div class="mb-8 pt-8">
                <LabelCategory number="3" title="Priority and Timeline" variant="amber" />
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <FormSelect
                    v-model="formData.priority"
                    label="Priority Level"
                    placeholder="Select priority"
                    :options="priorityOptions"
                    required
                  />
                  
                  <FormSelect
                    v-model="formData.implementationTimeline"
                    label="Implementation Timeline"
                    placeholder="Select timeline"
                    :options="timelineOptions"
                  />
                </div>
              </div>

              <!-- Step 4: Supporting Documents -->
              <div class="mb-8 pt-8">
                <LabelCategory number="4" title="Supporting Documents" variant="amber" />
                <FileUpload
                  v-model="formData.attachment"
                  label="Supporting Documents (Optional)"
                  placeholder="Click here to upload supporting documents"
                  accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
                  :max-size="10 * 1024 * 1024"
                  @file-selected="handleFileSelected"
                  @file-removed="handleFileRemoved"
                />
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
                  {{ isSubmitting ? 'Submitting...' : 'Submit Suggestion' }}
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
import FormSelect from '@/components/FormSelect.vue'
import FileUpload from '@/components/FileUpload.vue'
import LabelCategory from '@/components/LabelCategory.vue'

const router = useRouter()
const isSubmitting = ref(false)

// Form data
const formData = ref({
  title: '',
  description: '',
  category: '',
  benefits: '',
  priority: '',
  implementationTimeline: '',
  attachment: null
})

// Options for form fields
const categoryOptions = [
  { value: 'process_improvement', label: 'Process Improvement' },
  { value: 'workplace_culture', label: 'Workplace Culture' },
  { value: 'technology', label: 'Technology' },
  { value: 'communication', label: 'Communication' },
  { value: 'training', label: 'Training & Development' },
  { value: 'sustainability', label: 'Sustainability' },
  { value: 'other', label: 'Other' }
]

const priorityOptions = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'critical', label: 'Critical' }
]

const timelineOptions = [
  { value: 'immediate', label: 'Immediate (0-1 month)' },
  { value: 'short_term', label: 'Short Term (1-3 months)' },
  { value: 'medium_term', label: 'Medium Term (3-6 months)' },
  { value: 'long_term', label: 'Long Term (6+ months)' }
]

// File handling
const handleFileSelected = (file) => {
  console.log('File selected:', file.name)
}

const handleFileRemoved = () => {
  console.log('File removed')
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
    submitData.append('title', formData.value.title)
    submitData.append('description', formData.value.description)
    submitData.append('category', formData.value.category)
    submitData.append('benefits', formData.value.benefits)
    submitData.append('priority', formData.value.priority)
    submitData.append('implementation_timeline', formData.value.implementationTimeline)
    
    if (formData.value.attachment) {
      submitData.append('attachment', formData.value.attachment)
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Show success message
    alert('Suggestion submitted successfully!')
    
    // Reset form
    resetForm()
    
    // Redirect to dashboard
    router.push('/dashboard')
    
  } catch (error) {
    console.error('Error submitting form:', error)
    alert('Failed to submit suggestion. Please try again.')
  } finally {
    isSubmitting.value = false
  }
}

// Form validation
const validateForm = () => {
  const errors = []

  if (!formData.value.title.trim()) {
    errors.push('Please provide a suggestion title')
  }

  if (!formData.value.description.trim()) {
    errors.push('Please provide a detailed description')
  }

  if (!formData.value.category) {
    errors.push('Please select a category')
  }

  if (!formData.value.benefits.trim()) {
    errors.push('Please explain the expected benefits')
  }

  if (!formData.value.priority) {
    errors.push('Please select a priority level')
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
    title: '',
    description: '',
    category: '',
    benefits: '',
    priority: '',
    implementationTimeline: '',
    attachment: null
  }
}
</script>

<style scoped>
.suggestion-container {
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
