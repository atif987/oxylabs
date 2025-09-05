<template>
  <router-link 
    :to="to" 
    class="group relative bg-white dark:bg-gray-800 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 flex flex-col items-center transition-all duration-300 hover:-translate-y-4 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-20 overflow-hidden"
  >
    <!-- Icon and Number Row -->
    <div class="flex items-center justify-center gap-6 mb-6 w-full">
      <div :class="`bg-green-500 text-white rounded-3xl p-5 shadow-xl group-hover:scale-110 group-hover:shadow-2xl transition-all duration-300`">
        <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path v-if="icon === 'employees'" d="M12 14l9-5-9-5-9 5 9 5z"/>
          <path v-if="icon === 'employees'" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
          <path v-if="icon === 'employees'" stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
          <path v-if="icon === 'leaves'" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          <path v-if="icon === 'suggestions'" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
          <path v-if="icon === 'expenses'" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
        </svg>
      </div>
      <div class="text-5xl font-bold text-gray-800 dark:text-gray-100 group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-300">
        {{ value }}
      </div>
    </div>

    <!-- Title Section -->
    <div class="w-full text-center card-title-analytics">
      <span :class="`text-lg font-semibold group-hover:text-${color} transition-colors duration-300 text-gray-700 dark:text-gray-200 tracking-wide`">
        {{ title }}
      </span>
    </div>

    <!-- Hover Indicator -->
    <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

  </router-link>
</template>

<script setup>
import { computed } from 'vue'

defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  icon: {
    type: String,
    required: true,
    validator: (value) => ['employees', 'leaves', 'suggestions', 'expenses'].includes(value)
  },
  to: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
.card-title-analytics {
  margin-top: 10px;
}
.card-title-analytics span {
  font-size: 1.2rem;
  font-weight: 600;
}

/* Enhanced gradient effects on hover */
.group:hover .bg-\[#4F46E5\] {
  background: linear-gradient(135deg, #4F46E5, #6366F1, #7C3AED);
  box-shadow: 0 10px 25px rgba(79, 70, 229, 0.3);
}

.group:hover .bg-\[#F59E42\] {
  background: linear-gradient(135deg, #F59E42, #F97316, #EA580C);
  box-shadow: 0 10px 25px rgba(245, 158, 66, 0.3);
}

.group:hover .bg-\[#10B981\] {
  background: linear-gradient(135deg, #10B981, #059669, #047857);
  box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
}

.group:hover .bg-\[#EF4444\] {
  background: linear-gradient(135deg, #EF4444, #DC2626, #B91C1C);
  box-shadow: 0 10px 25px rgba(239, 68, 68, 0.3);
}

.group:hover .bg-\[#8B5CF6\] {
  background: linear-gradient(135deg, #8B5CF6, #7C3AED, #6D28D9);
  box-shadow: 0 10px 25px rgba(139, 92, 246, 0.3);
}

.group:hover .bg-\[#06B6D4\] {
  background: linear-gradient(135deg, #06B6D4, #0891B2, #0E7490);
  box-shadow: 0 10px 25px rgba(6, 182, 212, 0.3);
}

/* Smooth transitions for all elements */
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Enhanced card hover effects */
.group:hover {
  transform: translateY(-16px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
}

/* Dark mode enhancements */
.dark .group:hover {
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
}
</style> 