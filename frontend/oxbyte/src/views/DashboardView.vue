<script setup>
import {
  CalendarDaysIcon,
  LightBulbIcon,
  CurrencyDollarIcon,
  ChatBubbleLeftEllipsisIcon,
} from '@heroicons/vue/24/outline'
import ActionCard from '@/components/ActionCard.vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const requestLeave  = () => {
  router.push('/leave-and-flexibity')
}
const suggest = () => {
  router.push('/suggestion')
}
const requestExpense= () => {
  router.push('/expense')
}
</script>

<template>
    <main class="min-h-screen p-8">
      <div class="mx-auto">
        <h1 class="dark:text-white">
          Dashboard
        </h1>
        <h3 class="dark:text-white">
          Manage your requests and stay connected with your team.
        </h3>
  
        <!-- cards grid -->
        <section class="my-[20px] grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <!-- Request Leave -->
          <ActionCard
            title="Request For Leave"
            description="Submit a leave request for vacation, sick leave, or other absences. Ensure you provide all necessary details for approval and processing."
            actionText="Apply Now"
            @click="requestLeave"
          >
            <template #icon>
              <CalendarDaysIcon class="w-8 h-8 text-green-600 dark:text-green-400" />
            </template>
          </ActionCard>

          <!-- Suggest Something -->
          <ActionCard
            title="Suggest Something"
            description="Share your ideas to improve our workplace, processes, or culture. Your feedback is valuable to us and helps drive continuous improvement."
            actionText="Share Ideas"
            @click="suggest"
          >
            <template #icon>
              <LightBulbIcon class="w-8 h-8 text-green-600 dark:text-green-400" />
            </template>
          </ActionCard>

          <!-- Request for Tool / Medical / Expense -->
          <ActionCard
            title="Request for Tool / Medical / Expense"
            description="Need a new tool, medical allowance, or expense reimbursement? Submit your request here for quick processing and approval."
            actionText="Request Now"
            @click="requestExpense"
          >
            <template #icon>
              <CurrencyDollarIcon class="w-8 h-8 text-green-600 dark:text-green-400" />
            </template>
          </ActionCard>

          <!--Local Discord-->
          <ActionCard
            title="Join Our Discord"
            description="Connect with your team on Discord for real-time communication, updates, and community engagement. Stay in the loop and collaborate effectively."
            actionText="Join Now"
            @click="requestExpense"
          >
            <template #icon>
              <ChatBubbleLeftEllipsisIcon class="w-8 h-8 text-green-600 dark:text-green-400" />
            </template>
          </ActionCard>
        </section>
      </div>
    </main>
  </template>

  <style scoped>
    .discord-section {
        margin-top: 40px;
    }
    .discord-description {
        margin-top: 15px;
    }
  </style>