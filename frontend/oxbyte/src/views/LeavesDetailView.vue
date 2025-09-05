<template>
    <div class="min-h-screen max-w-full bg-white dark:bg-gray-900 p-4">
        <!-- Back Button -->
        <div class="header mb-6">
            <router-link 
            to="/analytics" 
            class="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 text-sm border border-gray-200 dark:border-gray-600"
            >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
            </svg>
            Back to Analytics
            </router-link>
        </div>
                <!-- Table -->
        <div class="flex justify-center">
            <div class="max-w-7xl w-full">
              <DataTable
                title="User Management"
                subtitle="Manage users and their permissions"
                :data="userData"
                :columns="userColumns"
                :default-items-per-page="10"
                :loading="loading"
                @create="handleCreate"
                @view="handleView"
                @edit="handleEdit"
                @delete="handleDelete"
              >
                <!-- Custom cell for status -->
                <template #cell-status="{ value }">
                  <span
                    :class="[
                      'inline-flex px-2 py-1 text-xs font-semibold rounded-full',
                      value === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    ]"
                  >
                    {{ value }}
                  </span>
                </template>
                
                <!-- Custom cell for role -->
                <template #cell-role="{ value }">
                  <span
                    :class="[
                      'inline-flex px-2 py-1 text-xs font-medium rounded',
                      value === 'Admin' 
                        ? 'bg-purple-100 text-purple-800'
                        : value === 'Moderator'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-800'
                    ]"
                  >
                    {{ value }}
                  </span>
                </template>
        
                <!-- Custom cell for email -->
                <template #cell-email="{ value }">
                  <a :href="`mailto:${value}`" class="text-green-600 hover:text-green-800 hover:underline">
                    {{ value }}
                  </a>
                </template>
              </DataTable>
            </div>
          </div>
    </div>
  </template>
  
  <script setup>
import { ref, onMounted } from 'vue'
import DataTable from '@/components/DataTable.vue'

// Reactive data
const userData = ref([])
const loading = ref(false)

// User columns configuration
const userColumns = ref([
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'status', label: 'Status' },
  { key: 'created', label: 'Created Date' }
])

// Fetch users from JSON:API compliant endpoint
const fetchUsers = async () => {
  loading.value = true
  try {
    // Using JSONPlaceholder as a base and transforming to JSON:API format
    const response = await fetch('https://jsonplaceholder.typicode.com/users?_limit=20')
    const data = await response.json()
    
    // Transform the data to match JSON:API format and our user structure
    const transformedUsers = data.map((user, index) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: ['Admin', 'User', 'Moderator'][Math.floor(Math.random() * 3)],
      status: Math.random() > 0.2 ? 'Active' : 'Inactive', // 80% active, 20% inactive
      created: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    }))
    
    userData.value = transformedUsers
    console.log('Users loaded successfully from JSON:API format')
  } catch (error) {
    console.error('Failed to load users:', error)
    // Fallback to mock data if API fails
    userData.value = generateMockUsers()
  } finally {
    loading.value = false
  }
}

// Generate mock users as fallback (JSON:API format simulation)
const generateMockUsers = () => {
  const mockUsers = []
  const names = ['John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Brown', 'Charlie Wilson', 'Diana Davis', 'Edward Miller', 'Fiona Garcia', 'George Martinez', 'Helen Rodriguez']
  const roles = ['Admin', 'User', 'Moderator']
  const statuses = ['Active', 'Inactive']
  
  for (let i = 1; i <= 20; i++) {
    mockUsers.push({
      id: i,
      name: names[i % names.length] + (i > names.length ? ` ${Math.floor(i / names.length) + 1}` : ''),
      email: `user${i}@example.com`,
      role: roles[Math.floor(Math.random() * roles.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      created: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    })
  }
  return mockUsers
}

// User CRUD handlers
const handleCreate = () => {
  const newUser = {
    id: userData.value.length + 1,
    name: 'New User',
    email: 'newuser@example.com',
    role: 'User',
    status: 'Active',
    created: new Date().toISOString().split('T')[0]
  }
  userData.value.push(newUser)
  console.log('New user created successfully!')
}

const handleView = (item) => {
  console.log(`Viewing user: ${item.name}\nEmail: ${item.email}\nRole: ${item.role}\nStatus: ${item.status}`)
}

const handleEdit = (item) => {
  const newName = prompt('Enter new name:', item.name)
  if (newName && newName !== item.name) {
    const index = userData.value.findIndex(u => u.id === item.id)
    if (index > -1) {
      userData.value[index].name = newName
      console.log('User updated successfully!')
    }
  }
}

const handleDelete = (item) => {
  if (confirm(`Are you sure you want to delete ${item.name}?`)) {
    const index = userData.value.findIndex(u => u.id === item.id)
    if (index > -1) {
      userData.value.splice(index, 1)
      console.log('User deleted successfully!')
    }
  }
}

// Load data on component mount
onMounted(() => {
  fetchUsers()
})
</script>