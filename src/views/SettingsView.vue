<script setup>
import { ref, reactive } from 'vue'
import { useTheme } from '../composables/useTheme'
import { useAuthStore } from '../stores/auth'
import { useTasksStore } from '../stores/tasks'

const { isDark, toggleTheme } = useTheme()
const authStore = useAuthStore()
const tasksStore = useTasksStore()

const showSaveMessage = ref(false)

const profile = reactive({
  name: authStore.user?.name || '',
  email: authStore.user?.email || ''
})

const notifications = reactive({
  email: true,
  push: true,
  weekly: false
})

const handleSaveProfile = () => {
  authStore.updateProfile({ name: profile.name })
  showSaveMessage.value = true
  setTimeout(() => {
    showSaveMessage.value = false
  }, 3000)
}

const handleExportData = () => {
  const data = {
    tasks: tasksStore.tasks,
    user: authStore.user,
    exportedAt: new Date().toISOString()
  }
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'taskflow-export.json'
  a.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <div class="max-w-4xl space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
      <p class="text-gray-500 dark:text-gray-400 mt-1">Manage your account and preferences</p>
    </div>

    <!-- Success Message -->
    <Transition name="slide">
      <div v-if="showSaveMessage" class="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg p-4 flex items-center gap-3">
        <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>
        <span class="text-green-700 dark:text-green-400">Settings saved successfully!</span>
      </div>
    </Transition>

    <!-- Profile Section -->
    <div class="card">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Profile</h2>
      <form @submit.prevent="handleSaveProfile" class="space-y-4">
        <div class="flex items-center gap-6">
          <img 
            :src="authStore.user?.avatar" 
            :alt="authStore.user?.name"
            class="w-20 h-20 rounded-full"
          />
          <div>
            <button type="button" class="btn btn-secondary text-sm">Change Avatar</button>
            <p class="text-xs text-gray-400 mt-2">JPG, GIF or PNG. Max 2MB</p>
          </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
            <input v-model="profile.name" type="text" class="input" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
            <input v-model="profile.email" type="email" class="input" disabled />
          </div>
        </div>
        
        <div class="pt-4">
          <button type="submit" class="btn btn-primary">Save Changes</button>
        </div>
      </form>
    </div>

    <!-- Appearance Section -->
    <div class="card">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Appearance</h2>
      <div class="flex items-center justify-between">
        <div>
          <h3 class="font-medium text-gray-900 dark:text-white">Dark Mode</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400">Switch between light and dark themes</p>
        </div>
        <button 
          @click="toggleTheme"
          class="toggle-switch"
          :class="isDark ? 'toggle-on' : 'toggle-off'"
        >
          <span 
            class="toggle-knob"
            :class="isDark ? 'toggle-knob-on' : 'toggle-knob-off'"
          ></span>
        </button>
      </div>
    </div>

    <!-- Notifications Section -->
    <div class="card">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Notifications</h2>
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-medium text-gray-900 dark:text-white">Email Notifications</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">Receive email updates about your tasks</p>
          </div>
          <button 
            @click="notifications.email = !notifications.email"
            class="toggle-switch"
            :class="notifications.email ? 'toggle-on' : 'toggle-off'"
          >
            <span 
              class="toggle-knob"
              :class="notifications.email ? 'toggle-knob-on' : 'toggle-knob-off'"
            ></span>
          </button>
        </div>
        
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-medium text-gray-900 dark:text-white">Push Notifications</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">Receive push notifications on your device</p>
          </div>
          <button 
            @click="notifications.push = !notifications.push"
            class="toggle-switch"
            :class="notifications.push ? 'toggle-on' : 'toggle-off'"
          >
            <span 
              class="toggle-knob"
              :class="notifications.push ? 'toggle-knob-on' : 'toggle-knob-off'"
            ></span>
          </button>
        </div>
        
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-medium text-gray-900 dark:text-white">Weekly Summary</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400">Get a weekly summary of your tasks</p>
          </div>
          <button 
            @click="notifications.weekly = !notifications.weekly"
            class="toggle-switch"
            :class="notifications.weekly ? 'toggle-on' : 'toggle-off'"
          >
            <span 
              class="toggle-knob"
              :class="notifications.weekly ? 'toggle-knob-on' : 'toggle-knob-off'"
            ></span>
          </button>
        </div>
      </div>
    </div>

    <!-- Data Section -->
    <div class="card">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Data Management</h2>
      <div class="flex items-center justify-between">
        <div>
          <h3 class="font-medium text-gray-900 dark:text-white">Export Data</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400">Download all your tasks as JSON</p>
        </div>
        <button @click="handleExportData" class="btn btn-secondary flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Toggle Switch Styles */
.toggle-switch {
  position: relative;
  width: 56px;
  height: 28px;
  border-radius: 9999px;
  transition: background-color 0.2s ease;
  cursor: pointer;
  border: none;
  outline: none;
}

.toggle-on {
  background-color: #0ea5e9;
}

.toggle-off {
  background-color: #d1d5db;
}

.toggle-knob {
  position: absolute;
  top: 4px;
  width: 20px;
  height: 20px;
  background-color: white;
  border-radius: 9999px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  transition: transform 0.2s ease;
}

.toggle-knob-on {
  transform: translateX(4px);
}

.toggle-knob-off {
  transform: translateX(-22px);
}
</style>
