<template>
  <div class="space-y-2 mt-4 mb-4">
    <label v-if="label" class="block  my-2 text-gray-800 dark:text-gray-200 form-label">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    <input
      :type="type"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :placeholder="placeholder"
      :required="required"
      :min="min"
      :max="max"
      class="w-full px-4 py-3 rounded-sm border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm placeholder-gray-500 dark:placeholder-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:outline-none transition-all duration-200 focus:cursor-pointer"
    />
  </div>
</template>

<style scoped>
.form-label {
  margin-top: 15px;
  font-size: 18px;
  font-weight: 600;
  margin-left:2px;
}
</style>

<script setup>
defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  label: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: ''
  },
  required: {
    type: Boolean,
    default: false
  },
  min: {
    type: [String, Number],
    default: null
  },
  max: {
    type: [String, Number],
    default: null
  }
})

defineEmits(['update:modelValue'])
</script> 