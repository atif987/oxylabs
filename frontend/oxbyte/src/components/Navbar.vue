<!-- Navbar.vue -->
<template>
      <!-- NAVBAR -->
      <nav
        class="border-b border-slate-200 dark:border-slate-700"
      >
        <div
          class="w-full mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div class="flex justify-between items-center h-16">
            <!-- Logo -->
            <div class="flex items-center gap-2">
              <router-link to="/" class="flex items-center gap-2">
                <img
                  class="h-8 w-auto"
                  src="/logo.png" 
                  alt="Logo"
                />
                <h2 class="dark:text-white">OXBYTE</h2>
              </router-link>
            </div>
  
            <!-- Desktop links -->
            <div class="hidden md:flex md:items-center md:gap-6 lg:gap-8">
              <router-link 
                to="/dashboard" 
                class="px-3 py-2 rounded-md text-lg font-medium transition-colors duration-200 text-slate-600 font-semibold dark:text-white"
                :class="[
                  $route.path === '/' || $route.path === '/dashboard'
                    ? 'bg-emerald-500 shadow-lg text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                ]"
              >
                Dashboard
              </router-link>
              <router-link 
                to="/analytics" 
                class="px-3 py-2 rounded-md text-lg font-medium transition-colors duration-200 text-slate-600 dark:text-white"
                :class="[
                  $route.path === '/analytics'
                    ? 'bg-emerald-500 shadow-lg text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                ]"
              >
                Analytics
              </router-link>
  
              <!-- Theme toggle -->
              <button
                @click="toggleTheme"
                class="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Toggle theme"
              >
                <!-- Sun icon (light mode) -->
                <svg
                  v-if="!isDark"
                  class="w-5 h-5 text-slate-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                    clip-rule="evenodd"
                  />
                </svg>
  
                <!-- Moon icon (dark mode) -->
                <svg
                  v-else
                  class="w-5 h-5 text-slate-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"
                  />
                </svg>
              </button>
            </div>
  
            <!-- Mobile menu button -->
            <div class="md:hidden flex items-center">
              <!-- Theme toggle on mobile -->
              <button
                @click="toggleTheme"
                class="mr-2 p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Toggle theme"
              >
                <svg
                  v-if="!isDark"
                  class="w-5 h-5 text-slate-600"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                    clip-rule="evenodd"
                  />
                </svg>
                <svg
                  v-else
                  class="w-5 h-5 text-slate-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"
                  />
                </svg>
              </button>
  
              <button
                @click="mobileMenuOpen = !mobileMenuOpen"
                class="p-2 rounded-md text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                aria-expanded="mobileMenuOpen"
                aria-label="Toggle menu"
              >
                <svg
                  class="h-6 w-6"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    v-if="!mobileMenuOpen"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                  <path
                    v-else
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
  
        <!-- Mobile menu -->
        <transition
          enter-active-class="transition duration-150 ease-out"
          enter-from-class="transform scale-95 opacity-0"
          enter-to-class="transform scale-100 opacity-100"
          leave-active-class="transition duration-100 ease-in"
          leave-from-class="transform scale-100 opacity-100"
          leave-to-class="transform scale-95 opacity-0"
        >
            <div v-if="mobileMenuOpen" class="md:hidden">
                <div class="px-2 pt-2 pb-3 sm:px-3 flex flex-col gap-4 border-b border-gray-200 dark:border-slate-700">
                <router-link 
                  to="/dashboard" 
                  class="block px-3 py-2 text-base font-medium transition-colors duration-200 border-b border-gray-200 dark:border-slate-700 text-white"
                  :class="[
                    $route.path === '/' || $route.path === '/dashboard'
                      ? 'bg-emerald-500 rounded-md shadow-lg'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  ]"
                >
                  Dashboard
                </router-link>
                <router-link 
                  to="/analytics" 
                  class="block px-3 py-2 text-base font-medium transition-colors duration-200 border-b border-gray-200 dark:border-slate-700 text-white"
                  :class="[
                    $route.path === '/analytics'
                      ? 'bg-emerald-500 rounded-md shadow-lg'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  ]"
                >
                  Analytics
                </router-link>
                <router-link 
                  to="/attachment" 
                  class="block px-3 py-2 text-base font-medium transition-colors duration-200 border-b border-gray-200 dark:border-slate-700 text-white"
                  :class="[
                    $route.path === '/attachment'
                      ? 'bg-emerald-500 rounded-md shadow-lg'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  ]"
                >
                  Suggestions
                </router-link>
                </div>
            </div>
        </transition>
      </nav>
  </template>
  
  <script setup>
  import { ref, onMounted, watch } from 'vue'
  import { useRoute } from 'vue-router'
  
  const route = useRoute()
  
  /* -------------------- theme handling -------------------- */
  const isDark = ref(false)
  
  function toggleTheme () {
    isDark.value = !isDark.value
  }
  
  // Sync with localStorage & <html>
  onMounted(() => {
    const saved = localStorage.getItem('theme')
    isDark.value = saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)
  })
  
  watch(isDark, val => {
    if (val) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, { immediate: true })
  
    /* -------------------- mobile menu -------------------- */
  const mobileMenuOpen = ref(false)
</script>