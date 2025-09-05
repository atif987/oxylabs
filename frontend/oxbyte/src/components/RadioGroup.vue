<template>
  <div class="mt-4 mb-4">
    <label v-if="label" class="block  my-2 text-gray-800 dark:text-gray-200 form-label">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    <div class="grid gap-4" :class="gridClass">
      <div
        v-for="option in options"
        :key="option.value"
        class="radio-option flex items-center space-x-3 p-4 rounded-sm border border-gray-300 dark:border-gray-600 hover:border-green-300 dark:hover:border-green-400 transition-all duration-200 cursor-pointer"
        :class="{ 'selected': modelValue === option.value }"
        @click="selectOption(option.value)"
      >
        <input
          type="radio"
          :id="option.value"
          :value="option.value"
          :checked="modelValue === option.value"
          @change="$emit('update:modelValue', option.value)"
          class="w-4 h-4 text-green-600 focus:ring-green-500"
        />
        <label :for="option.value" class="text-gray-800 dark:text-gray-200 focus:cursor-pointer select-option-label  flex-1">
          {{ option.label }}
        </label>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  options: {
    type: Array,
    required: true,
    default: () => []
  },
  required: {
    type: Boolean,
    default: false
  },
  gridCols: {
    type: Object,
    default: () => ({
      md: 2,
      lg: 3
    }),
    validator: (value) => {
      return value.md >= 1 && value.md <= 6 && value.lg >= 1 && value.lg <= 4
    }
  }
})

const emit = defineEmits(['update:modelValue'])

const selectOption = (value) => {
  emit('update:modelValue', value)
}

// Computed property for grid classes
const gridClass = computed(() => {
  return `md:grid-cols-${props.gridCols.md} lg:grid-cols-${props.gridCols.lg}`
})
</script>

<style scoped>
.form-label {
  margin-top: 15px;
  font-size: 18px;
  font-weight: 600;
  margin-left:2px;
}

.select-option-label {
  margin-left: 10px;
}

.radio-option {
  transition: all 0.3s ease;
}

.radio-option:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.radio-option.selected {
  border-color: #22c55e;
  background: rgba(34, 197, 94, 0.1);
  animation: glow 2s infinite;
}

@keyframes glow {
  0%, 100% { box-shadow: 0 0 5px rgba(34, 197, 94, 0.4); }
  50% { box-shadow: 0 0 20px rgba(34, 197, 94, 0.6); }
}
</style> 