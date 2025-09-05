<template>
  <div class="min-h-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900 py-8">
    <div class="w-full mx-auto px-4">
      <!-- Back Button -->
      <div class="mb-6">
        <router-link 
          to="/dashboard" 
          class="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200  text-sm border border-gray-200 dark:border-gray-600"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
          Back to Dashboard
        </router-link>
      </div>
    
      <div class="flex flex-col mx-auto justify-center items-center m-0 p-0 ">
        <div class="header py-6 leave-container">
            <!-- Header -->
            <div class="text-center mb-10 animate-fade-in mt-10">
                <div class="bg-white dark:bg-gray-800 rounded-3xl  p-8 mb-6 form-card">
                <h1 class="font-bold text-gray-800 dark:text-white mb-4 bg-clip-text text-transparent bg-green-600">
                    Leave & Work Flexibility Request
                </h1>
                <p>
                    Use this form to request Leave, Work from Home (WFH), or Short Leave. Ensure you submit your request two days prior (other than emergency cases) for approval. 
                </p>
                </div>
            </div>
        </div>
        <div class="py-2 mt-10 leave-container">
            <!-- Form -->
            <form @submit.prevent="handleSubmit">
                <div class="bg-white dark:bg-gray-800 rounded-3xl p-8 ">
                  <!-- Step 1: Date Information -->
                  <div class="mb-8 pt-6 ">
                      <LabelCategory number="1" title="Date Information" variant="green" />
                      
                      <div class="space-y-6">
                      <FormSelect
                          v-model="formData.numberOfDays"
                          label="Number of Days"
                          :options="numberOfDaysOptions"
                          required
                      />
                      
                      <div v-if="formData.numberOfDays === 1" class="space-y-2">
                          <FormInput
                          v-model="formData.leaveDate"
                          type="date"
                          label="Date"
                          required
                          />
                      </div>
                      
                      <div v-else class="space-y-4">
                          <FormInput
                          v-model="formData.startDate"
                          type="date"
                          label="Start Date"
                          required
                          />
                          <FormInput
                          v-model="formData.endDate"
                          type="date"
                          label="End Date"
                          required
                          />
                      </div>
                      </div>
                  </div>

                  <!-- Step 2: Leave Type -->
                  <div class="mb-8 pt-8">
                      <LabelCategory number="2" title="Leave Type" variant="green" />
                      <RadioGroup
                        v-model="formData.leaveType"
                        :options="leaveTypeOptions"
                        required
                      />
                      <!-- Short Leave Time Selection -->
                      <div v-if="formData.leaveType === 'Short Leave'" class="mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
                      <h3 class="text-base  text-gray-800 dark:text-white mb-4">Short Leave Time Selection</h3>
                        <div class="grid md:grid-cols-2 gap-6">
                            <FormInput
                            v-model="formData.startTime"
                            type="time"
                            label="Start Time"
                            required
                            />
                            <FormInput
                            v-model="formData.endTime"
                            type="time"
                            label="End Time"
                            required
                            />
                        </div>
                        <p class="text-sm text-green-600 dark:text-green-400 mt-2 ">
                            Must fill this in case of Short Leave.
                        </p>
                      </div>
                  </div>
                  

                  <!-- Step 3: Reason for Request -->
                  <div class="mb-8 pt-8">
                      <LabelCategory  number="3" title="Reason for Request" variant="green" />
                      <div class="space-y-6">
                        <FormTextarea
                            v-model="formData.reason"
                            label="Detailed Reason"
                            placeholder="Please provide a detailed reason for your leave/WFH request..."
                            :rows="5"
                        />
                      </div>
                  </div>

                  <!-- Step 4: Approval -->
                  <div class="mb-8 pt-8">
                      <LabelCategory  number="4" title="Approval" variant="green" />
                      <RadioGroup
                        v-model="formData.approval"
                        :options="approvalOptions"
                        grid-cols="{ md: 1, lg: 1 }"
                        required
                      />
                  </div>

                  <!-- Submit Button -->
                  <div class="flex justify-end pt-8">
                      <button 
                      type="submit"
                      :disabled="isSubmitting"
                      class="px-10 py-3 rounded-xl bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white  transition-all duration-200 text-sm flex items-center gap-2"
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
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import FormSelect from '@/components/FormSelect.vue'
import FormInput from '@/components/FormInput.vue'
import FormTextarea from '@/components/FormTextarea.vue'
import RadioGroup from '@/components/RadioGroup.vue'
import LabelCategory from '@/components/LabelCategory.vue'

const router = useRouter()
const isSubmitting = ref(false)

// Form data
const formData = ref({
  numberOfDays: 1,
  leaveDate: '',
  startDate: '',
  endDate: '',
  leaveType: '',
  startTime: '',
  endTime: '',
  reason: '',
  approval: ''
})

// Options for form fields
const numberOfDaysOptions = computed(() => {
  return Array.from({ length: 10 }, (_, i) => ({
    value: i + 1,
    label: `${i + 1} ${i === 0 ? 'day' : 'days'}`
  }))
})

const leaveTypeOptions = [
  { value: 'Annual Leave', label: 'Annual Leave' },
  { value: 'Work From Home', label: 'Work From Home' },
  { value: 'Short Leave', label: 'Short Leave' },
  { value: 'Casual Leave', label: 'Casual Leave' },
  { value: 'Sick Leave', label: 'Sick Leave' },
  { value: 'Prolonged Sick Leave', label: 'Prolonged Sick Leave' },
  { value: 'Maternity Leave', label: 'Maternity Leave' },
  { value: 'Hajj/ Umrah Leave', label: 'Hajj/ Umrah Leave' },
  { value: 'Aetkaf Leave', label: 'Aetkaf Leave' },
  { value: 'Minorities Religious Festivities Leave', label: 'Religious Festivities Leave' },
  { value: 'Leave Without Pay', label: 'Leave Without Pay' },
  { value: 'Compensatory Leave', label: 'Compensatory Leave' },
  { value: 'Self-Wedding leave', label: 'Self-Wedding Leave' },
  { value: 'Un-authorized Leave', label: 'Un-authorized Leave' }
]

const approvalOptions = [
  { value: 'approved', label: 'I understand that my request is subject to HR approval' }
]

// Form submission
const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  isSubmitting.value = true

  try {
    // Prepare form data
    const submitData = {
      numberOfDays: formData.value.numberOfDays,
      leaveType: formData.value.leaveType,
      reason: formData.value.reason,
      approval: formData.value.approval,
      status: 'pending'
    }

    // Handle date fields
    if (formData.value.numberOfDays === 1) {
      submitData.leaveDate = formData.value.leaveDate
    } else {
      submitData.startDate = formData.value.startDate
      submitData.endDate = formData.value.endDate
    }

    // Add time fields for short leave
    if (formData.value.leaveType === 'Short Leave') {
      submitData.startTime = formData.value.startTime
      submitData.endTime = formData.value.endTime
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Show success message
    alert('Leave request submitted successfully!')
    
    // Reset form
    resetForm()
    
    // Redirect to dashboard
    router.push('/dashboard')
    
  } catch (error) {
    console.error('Error submitting form:', error)
    alert('Failed to submit leave request. Please try again.')
  } finally {
    isSubmitting.value = false
  }
}

// Form validation
const validateForm = () => {
  const errors = []

  if (!formData.value.leaveType) {
    errors.push('Please select a leave type')
  }

  if (formData.value.numberOfDays === 1 && !formData.value.leaveDate) {
    errors.push('Please select a date')
  }

  if (formData.value.numberOfDays > 1 && (!formData.value.startDate || !formData.value.endDate)) {
    errors.push('Please select start and end dates')
  }

  if (formData.value.leaveType === 'Short Leave' && (!formData.value.startTime || !formData.value.endTime)) {
    errors.push('Please select start and end times for short leave')
  }

  if (!formData.value.reason.trim()) {
    errors.push('Please provide a reason for your request')
  }

  if (formData.value.approval !== 'approved') {
    errors.push('Please confirm that you understand the approval process')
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
    numberOfDays: 1,
    leaveDate: '',
    startDate: '',
    endDate: '',
    leaveType: '',
    startTime: '',
    endTime: '',
    reason: '',
    approval: ''
  }
}
</script>

<style scoped>
.leave-container {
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
