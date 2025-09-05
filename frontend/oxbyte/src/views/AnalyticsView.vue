<template>
  <div class="min-h-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900 py-8">
    <div class="w-full mx-auto px-4">
      
      <div class="flex flex-col justify-center items-center m-0 p-0">
        <div class="header py-6 analytics-container">
          <!-- Header -->
          <div class="text-center mb-10 animate-fade-in mt-10">
            <div class="bg-white dark:bg-gray-800 rounded-3xl p-8 mb-6 form-card">
              <h1 class="font-bold text-gray-800 dark:text-white mb-4 bg-clip-text text-transparent bg-green-600">
                Analytics Dashboard
              </h1>
              <p>
                Analyze workforce trends and key HR metrics to make informed decisions about your organization.
              </p>
            </div>
          </div>
        </div>
        
        <div class="py-2 analytics-container">
          <!-- Stats Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8 pt-8">
            <AnalyticsCard
              title="Employees"
              :value="156"
              icon="employees"
              to="/employees"
            />
            
            <AnalyticsCard
              title="Leaves"
              :value="23"
              icon="leaves"
              to="/leaves"
            />
            
            <AnalyticsCard
              title="Suggestions"
              :value="12"
              icon="suggestions"
 
              to="/suggestions"
            />
            
            <AnalyticsCard
              title="Expense"
              :value="7"
              icon="expenses"
 
              to="/expenses"
            />
          </div>

          <!-- Employee Filter -->
          <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 employee-filter">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 class="mb-2 text-gray-700 dark:text-gray-200">Filter by Employee</h2>
                <p class="text-gray-600 dark:text-gray-400">Select an employee to view their specific analytics</p>
              </div>
              <div class="flex flex-col sm:flex-row gap-3">
                <FormSelect 
                  v-model="selectedEmployee"
                  @update:modelValue="updateCharts"
                  :options="employeeOptions"
                  placeholder="All Employees"
                />
                <button 
                  @click="resetFilter"
                  class="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium text-sm"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          <!-- Charts Section -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 pt-8">
            <!-- Leave Requests Chart -->
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
              <h3 class="chart-title text-gray-700 dark:text-gray-200">Leave Requests by Month</h3>
              <div class="relative h-64 w-full">
                <canvas ref="leaveBarChart"></canvas>
              </div>
            </div>

            <!-- Suggestions Chart -->
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
              <h3 class="chart-title text-gray-700 dark:text-gray-200">Suggestions by Category</h3>
              <div class="relative h-64 w-full">
                <canvas ref="suggestionsDoughnutChart"></canvas>
              </div>
            </div>

            <!-- Expenses Chart -->
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
              <h3 class="chart-title text-gray-700 dark:text-gray-200">Expenses by Department</h3>
              <div class="relative h-64 w-full">
                <canvas ref="expensesLineChart"></canvas>
              </div>
            </div>

            <!-- Gender Ratio Chart -->
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
              <h3 class="chart-title text-gray-700 dark:text-gray-200">Gender Ratio</h3>
              <div class="relative h-64 w-full">
                <canvas ref="genderPieChart"></canvas>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import Chart from 'chart.js/auto'
import FormSelect from '@/components/FormSelect.vue'
import AnalyticsCard from '@/components/AnalyticsCard.vue'

// Reactive data
const selectedEmployee = ref('')

// Employee options for the select
const employeeOptions = [
  { value: '', label: 'All Employees' },
  { value: 'john-doe', label: 'John Doe' },
  { value: 'jane-smith', label: 'Jane Smith' },
  { value: 'mike-johnson', label: 'Mike Johnson' },
  { value: 'sarah-wilson', label: 'Sarah Wilson' },
  { value: 'david-brown', label: 'David Brown' }
]

// Chart refs
const leaveBarChart = ref(null)
const suggestionsDoughnutChart = ref(null)
const expensesLineChart = ref(null)
const genderPieChart = ref(null)

// Chart instances
let leaveChart = null
let suggestionsChart = null
let expensesChart = null
let genderChart = null

// Sample data for different employees
const employeeData = {
  '': {
    leaves: [12, 19, 15, 25, 22, 30, 28, 35, 32, 40, 38, 45],
    suggestions: [8, 12, 15, 10, 18, 22, 20, 25, 28, 30, 35, 40],
    expenses: [5000, 6500, 7200, 6800, 8500, 9200, 8800, 10500, 11200, 12800, 13500, 14200]
  },
  'john-doe': {
    leaves: [2, 3, 1, 4, 2, 5, 3, 4, 2, 3, 4, 5],
    suggestions: [1, 2, 3, 1, 2, 4, 3, 2, 1, 3, 2, 4],
    expenses: [800, 1200, 950, 1100, 1300, 1400, 1200, 1600, 1800, 1500, 1700, 2000]
  },
  'jane-smith': {
    leaves: [1, 2, 1, 3, 2, 4, 3, 2, 1, 2, 3, 4],
    suggestions: [1, 2, 3, 1, 2, 4, 3, 2, 1, 3, 2, 4],
    expenses: [600, 900, 750, 1000, 1200, 1100, 950, 1300, 1400, 1200, 1500, 1800]
  },
  'mike-johnson': {
    leaves: [3, 4, 2, 5, 3, 6, 4, 5, 3, 4, 5, 6],
    suggestions: [1, 2, 1, 3, 2, 4, 3, 2, 1, 3, 2, 4],
    expenses: [1000, 1400, 1200, 1600, 1800, 1700, 1500, 2000, 2200, 1900, 2100, 2400]
  },
  'sarah-wilson': {
    leaves: [1, 2, 1, 3, 2, 4, 3, 2, 1, 2, 3, 4],
    suggestions: [3, 4, 3, 5, 4, 6, 5, 4, 3, 5, 4, 6],
    expenses: [700, 1000, 850, 1200, 1400, 1300, 1100, 1500, 1600, 1400, 1600, 1900]
  },
  'david-brown': {
    leaves: [2, 3, 2, 4, 3, 5, 4, 3, 2, 4, 3, 5],
    suggestions: [1, 2, 1, 3, 2, 4, 3, 2, 1, 3, 2, 4],
    expenses: [900, 1300, 1100, 1500, 1700, 1600, 1400, 1800, 2000, 1800, 2000, 2300]
  }
}

// Get current theme colors
const getThemeColors = () => {
  const isDark = document.documentElement.classList.contains('dark')
  return {
    text: isDark ? '#e5e7eb' : '#374151',
    grid: isDark ? 'rgba(75, 85, 99, 0.2)' : 'rgba(0, 0, 0, 0.1)',
    background: isDark ? '#1f2937' : '#ffffff'
  }
}

// Common chart options
const getCommonOptions = () => {
  const colors = getThemeColors()
  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false
    },
    animation: {
      duration: 400
    },
    plugins: {
      legend: {
        labels: {
          color: colors.text,
          usePointStyle: true,
          padding: 20
        }
      }
    }
  }
}

// Initialize charts
const initializeCharts = async () => {
  await nextTick()
  
  const colors = getThemeColors()
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  // Leave Bar Chart
  if (leaveBarChart.value) {
    leaveChart = new Chart(leaveBarChart.value.getContext('2d'), {
      type: 'bar',
      data: {
        labels: months,
        datasets: [{
          label: 'Leave Requests',
          data: employeeData[''].leaves,
          backgroundColor: '#F59E42',
          borderColor: '#F59E42',
          borderWidth: 1,
          borderRadius: 4
        }]
      },
      options: {
        ...getCommonOptions(),
        plugins: {
          ...getCommonOptions().plugins,
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 5,
              color: colors.text
            },
            grid: {
              color: colors.grid
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: colors.text
            }
          }
        }
      }
    })
  }

  // Suggestions Doughnut Chart
  if (suggestionsDoughnutChart.value) {
    suggestionsChart = new Chart(suggestionsDoughnutChart.value.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['Process Improvement', 'Workplace Culture', 'Technology', 'Benefits', 'Training', 'Other'],
        datasets: [{
          data: [25, 20, 18, 15, 12, 10],
          backgroundColor: [
            '#4F46E5', '#F59E42', '#10B981', '#EF4444', '#8B5CF6', '#06B6D4'
          ],
          borderWidth: 2,
          borderColor: colors.background
        }]
      },
      options: {
        ...getCommonOptions(),
        cutout: '60%',
        plugins: {
          ...getCommonOptions().plugins,
          legend: {
            position: 'bottom',
            labels: {
              color: colors.text,
              usePointStyle: true,
              padding: 20
            }
          }
        }
      }
    })
  }

  // Expenses Line Chart
  if (expensesLineChart.value) {
    expensesChart = new Chart(expensesLineChart.value.getContext('2d'), {
      type: 'line',
      data: {
        labels: months,
        datasets: [{
          label: 'Total Expenses ($)',
          data: employeeData[''].expenses,
          borderColor: '#10B981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#10B981',
          pointBorderColor: colors.background,
          pointBorderWidth: 2,
          pointRadius: 4
        }]
      },
      options: {
        ...getCommonOptions(),
        plugins: {
          ...getCommonOptions().plugins,
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return '$' + value.toLocaleString()
              },
              color: colors.text
            },
            grid: {
              color: colors.grid
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: colors.text
            }
          }
        }
      }
    })
  }

  // Gender Pie Chart
  if (genderPieChart.value) {
    genderChart = new Chart(genderPieChart.value.getContext('2d'), {
      type: 'pie',
      data: {
        labels: ['Male', 'Female', 'Other'],
        datasets: [{
          data: [60, 38, 2],
          backgroundColor: ['#4F46E5', '#F59E42', '#10B981'],
          borderWidth: 2,
          borderColor: colors.background
        }]
      },
      options: {
        ...getCommonOptions(),
        plugins: {
          ...getCommonOptions().plugins,
          legend: {
            position: 'bottom',
            labels: {
              color: colors.text,
              usePointStyle: true,
              padding: 20
            }
          }
        }
      }
    })
  }
}

// Update charts based on employee filter
const updateCharts = () => {
  const data = employeeData[selectedEmployee.value] || employeeData['']
  
  if (leaveChart) {
    leaveChart.data.datasets[0].data = data.leaves
    leaveChart.update('none')
  }

  if (expensesChart) {
    expensesChart.data.datasets[0].data = data.expenses
    expensesChart.update('none')
  }

  if (suggestionsChart) {
    if (selectedEmployee.value) {
      const employeeSuggestions = [
        Math.floor(Math.random() * 10) + 5,
        Math.floor(Math.random() * 8) + 3,
        Math.floor(Math.random() * 6) + 2,
        Math.floor(Math.random() * 5) + 2,
        Math.floor(Math.random() * 4) + 1,
        Math.floor(Math.random() * 3) + 1
      ]
      suggestionsChart.data.datasets[0].data = employeeSuggestions
    } else {
      suggestionsChart.data.datasets[0].data = [25, 20, 18, 15, 12, 10]
    }
    suggestionsChart.update('none')
  }
}

// Reset filter
const resetFilter = () => {
  selectedEmployee.value = ''
  updateCharts()
}

// Destroy charts
const destroyCharts = () => {
  if (leaveChart) {
    leaveChart.destroy()
    leaveChart = null
  }
  if (suggestionsChart) {
    suggestionsChart.destroy()
    suggestionsChart = null
  }
  if (expensesChart) {
    expensesChart.destroy()
    expensesChart = null
  }
  if (genderChart) {
    genderChart.destroy()
    genderChart = null
  }
}

// Handle theme changes
const handleThemeChange = () => {
  // Reinitialize charts with new theme colors
  destroyCharts()
  setTimeout(() => {
    initializeCharts()
  }, 100)
}

// Lifecycle hooks
onMounted(async () => {
  // Wait for DOM to be ready
  await nextTick()
  initializeCharts()

  // Listen for theme changes
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
        handleThemeChange()
      }
    })
  })

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class']
  })
})

onUnmounted(() => {
  destroyCharts()
})
</script>

<style scoped>
.analytics-container {
  width: 100%;
  max-width: 1200px;
}

.chart-title {
  font-weight: 600;
}

.employee-filter {
  margin-top: 20px;
}

.animate-fade-in {
  animation: fadeInUp 0.6s ease-out;
}

.form-card {
  transition: all 0.3s ease;
}

.form-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
