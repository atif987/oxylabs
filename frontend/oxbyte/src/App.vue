<script setup>
import Navbar from '@/components/Navbar.vue'
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <Navbar />
    <main class="p-0 m-0">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
/* Additional styles if needed */
</style>