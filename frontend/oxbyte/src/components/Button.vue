<script setup>

defineProps({
  label:    { type: String, default: 'Sign in' },
  type:     { type: String, default: 'submit' },
  disabled: { type: Boolean, default: false }
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="[
      /* base */
      'w-full flex items-center justify-center gap-2 rounded-md px-3 py-2',
      'text-white font-semibold text-base transition-all duration-200',
      'focus:outline-none focus:ring-2 focus:ring-offset-2',
      /* light mode */
      'bg-green-500 hover:bg-green-600 hover:font-bold',
      'focus:ring-green-500 dark:focus:ring-offset-slate-900',
      /* dark mode */
      'dark:bg-green-600 dark:hover:bg-green-700 hover:cursor-pointer',
      'focus:ring-green-500',
      /* disabled */
      { 'opacity-50 cursor-not-allowed': disabled }
    ]"
    v-bind="$attrs"
  >
    <slot>{{ label }}</slot>
    <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 20 20"
        stroke="currentColor"
        class="w-4 h-4"
    >
        <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M4.75 10h10.5M10.75 4.75l5.25 5.25-5.25 5.25"
        />
    </svg>
  </button>
</template>