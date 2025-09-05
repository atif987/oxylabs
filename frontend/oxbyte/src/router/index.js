import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '@/views/DashboardView.vue'
import LeaveAndFlexibityView from '@/views/LeaveAndFlexibityView.vue'
import ExpenseView from '@/views/ExpenseView.vue'
import SuggestionsView from '@/views/SuggestionView.vue'
import AnalyticsView from '@/views/AnalyticsView.vue'
import EmployeesDetailsView from '@/views/EmployeesDetailView.vue'
import LeavesDetailsView from '@/views/LeavesDetailView.vue'
import SuggestionsDetailsView from '@/views/SuggestionsDetailView.vue'
import ExpenseDetailsView from '@/views/ExpensesDetailView.vue'
import LoginView from '@/views/LoginView.vue'
import NotFoundView from '@/views/404View.vue'
import MessagingView from '@/views/MessagingView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardView,
    },
    {
      path: '/leave-and-flexibity',
      name: 'leave-and-flexibity',
      component: LeaveAndFlexibityView,
    },
    {
      path: '/expense',
      name: 'expense',
      component: ExpenseView,
    },
    {
      path: '/suggestion',
      name: 'suggestion',
      component: SuggestionsView,
    },
    {
      path: '/analytics',
      name: 'analytics',
      component: AnalyticsView,
    },
    {
      path: '/employees',
      name: 'employees',
      component: EmployeesDetailsView,
    },
    {
      path: '/leaves',
      name: 'leaves',
      component: LeavesDetailsView,
    },
    {
      path: '/suggestions',
      name: 'suggestions',
      component: SuggestionsDetailsView,
    },
    {
      path: '/expenses',
      name: 'expenses',
      component: ExpenseDetailsView,
    },
    {
      path: '/messaging',
      name: 'messaging',
      component: MessagingView,
    },
    {
      path: '/:pathMatch(.*)*',
      component: NotFoundView,
    },
  ],
})

export default router
