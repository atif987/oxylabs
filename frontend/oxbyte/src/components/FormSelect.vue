<template>
  <div class="space-y-2 mt-4 mb-4">
    <label v-if="label" class="block  my-2 text-gray-800 dark:text-gray-200 form-label">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    <select
      :value="modelValue"
      @change="$emit('update:modelValue', $event.target.value)"
      :required="required"
      class="w-full px-4 py-3 rounded-sm border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm placeholder-gray-500 dark:placeholder-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:outline-none transition-all duration-200 focus:cursor-pointer"
    >
      <option v-if="placeholder" value="" disabled class="text-gray-500">
        {{ placeholder }}
      </option>
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        class="py-3 px-2 text-black font-normal bg-white hover:bg-gray-50"
      >
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  placeholder: {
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
  }
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
.form-label {
  margin-top: 15px;
  font-size: 18px;
  font-weight: 600;
  margin-left:2px;
}

/* Enhanced option styling for better spacing and green focus */
select:focus {
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
}

/* Ensure options have proper black text and spacing */
option {
  color: #000000 !important;
  font-weight: normal !important;
  padding: 12px 8px !important;
  line-height: 1.5;
}
</style>