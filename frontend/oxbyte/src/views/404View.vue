<template>
  <div class="min-h-screen bg-gradient-to-br from-emerald-500 to-emerald-700 dark:from-emerald-800 dark:to-emerald-900 flex items-center justify-center overflow-hidden relative">
    <!-- Floating particles -->
    <div class="absolute inset-0 pointer-events-none">
      <div 
        v-for="i in 6" 
        :key="i" 
        class="absolute bg-white/10 rounded-full animate-bounce"
        :class="getParticleClasses(i)"
        :style="getParticleStyle(i)"
      ></div>
    </div>

    <div class="text-center text-white z-10 max-w-2xl mx-auto px-6">

      <!-- 404 Text -->
      <div 
        class="text-9xl md:text-[12rem] font-bold leading-none mb-6 bg-gradient-to-r from-emerald-400 via-green-300 to-emerald-200 bg-clip-text text-transparent cursor-pointer transition-transform duration-300 animate-bounce-slow animate-fade-in"
        :class="{ 'animate-glitch': isGlitching }"
        @mouseenter="isGlitching = true"
        @mouseleave="isGlitching = false"
      >
        404
      </div>
      
      <h1 class="text-3xl md:text-4xl font-light mb-6 animate-fade-in-up">
        Oops! Page Not Found
      </h1>
      
      <p class="text-lg md:text-xl mb-8 opacity-90 animate-fade-in-up-delayed">
        The page you're looking for seems to have wandered off into the digital void. 
        Don't worry, even the best explorers sometimes take a wrong turn!
      </p>
      
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isGlitching = ref(false)

const getParticleClasses = (index) => {
  const sizes = ['w-4 h-4', 'w-6 h-6', 'w-3 h-3', 'w-5 h-5', 'w-7 h-7', 'w-4 h-4']
  return sizes[index - 1]
}

const getParticleStyle = (index) => {
  const positions = [15, 25, 45, 65, 80, 90]
  const delays = [0, 1, 2, 0.5, 1.5, 2.5]
  
  return {
    left: `${positions[index - 1]}%`,
    animationDelay: `${delays[index - 1]}s`,
    animationDuration: '4s'
  }
}

const goBack = () => {
  if (window.history.length > 1) {
    window.history.back()
  } else {
    window.location.href = '/'
  }
}
</script>

<style scoped>
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fade-in-up {
  from { 
    opacity: 0; 
    transform: translateY(30px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
}

@keyframes bounce-slow {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-10px); }
  60% { transform: translateY(-5px); }
}

@keyframes glitch {
  0%, 90%, 100% { transform: translate(0); }
  10% { transform: translate(-2px, -2px); }
  20% { transform: translate(2px, 2px); }
  30% { transform: translate(-2px, 2px); }
  40% { transform: translate(2px, -2px); }
  50% { transform: translate(-2px, -2px); }
  60% { transform: translate(2px, 2px); }
  70% { transform: translate(-2px, 2px); }
  80% { transform: translate(2px, -2px); }
}

.animate-fade-in {
  animation: fade-in 1s ease-out;
}

.animate-fade-in-delayed {
  animation: fade-in 1s ease-out 1.5s both;
}

.animate-fade-in-up {
  animation: fade-in-up 1s ease-out 0.5s both;
}

.animate-fade-in-up-delayed {
  animation: fade-in-up 1s ease-out 1s both;
}

.animate-fade-in-up-more-delayed {
  animation: fade-in-up 1s ease-out 1.2s both;
}

.animate-bounce-slow {
  animation: bounce-slow 3s ease-in-out infinite;
}

.animate-glitch {
  animation: glitch 0.3s infinite;
}
</style>