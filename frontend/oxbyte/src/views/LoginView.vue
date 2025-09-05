<script setup>
import { ref } from 'vue'
import { EyeIcon, EyeSlashIcon } from '@heroicons/vue/24/outline'
import Button from '@/components/Button.vue'
const email    = ref('')
const password = ref('')
const remember = ref(false)
const show     = ref(false)

function handleSubmit () {
  console.log({ email: email.value, password: password.value, remember: remember.value })
}
</script>

<template>
  <div class="flex min-h-[calc(100vh-150px)] items-center justify-center">
    <form
      @submit.prevent="handleSubmit"
      class="w-full max-w-sm p-4 space-y-6"
    >
      <!-- Welcome Heading -->
      <div class="text-center">
        <h1 class="font-bold text-slate-900 dark:text-white">Welcome</h1>
      </div>

      <div class="flex flex-col gap-3">
        <!-- Email -->
        <label>
            <span class="text-slate-800 dark:text-slate-200 mb-2">Email</span>
            <input
            v-model="email"
            type="email"
            required
            autocomplete="username"
            class="mt-1 block w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-[#42d392] focus:outline-none focus:ring-1 focus:ring-[#42d392] dark:border-slate-700 dark:text-slate-100"
            />
        </label>

        <!-- Password -->
        <label>
            <span class="text-slate-800 dark:text-slate-200">Password</span>
            <div class="relative mt-1">
            <input
                v-model="password"
                :type="show ? 'text' : 'password'"
                required
                autocomplete="current-password"
                class="block w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 pr-10 text-slate-900 placeholder-slate-400 focus:border-[#42d392] focus:outline-none focus:ring-1 focus:ring-[#42d392] dark:border-slate-700 dark:text-slate-100"
            />
            <button
                type="button"
                @click="show = !show"
                class="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                aria-label="Toggle password visibility"
            >
                <EyeIcon v-if="!show" class="h-5 w-5 cursor-pointer" />
                <EyeSlashIcon v-else class="h-5 w-5 cursor-pointer" />
            </button>
            </div>
        </label>

        <!-- Remember me -->
        <label class="flex items-center cursor-pointer">
            <input
            v-model="remember"
            type="checkbox"
            class="h-4 w-4 rounded-lg border-slate-300 text-[#42b883] focus:ring-[#42d392] dark:border-slate-600"
            />
            <span class="pl-2 text-slate-800 dark:text-slate-200">Remember me</span>
        </label>

        <!-- Submit -->
        <Button label="Sign in" type="submit" />

      </div>
    </form>
  </div>
</template>
