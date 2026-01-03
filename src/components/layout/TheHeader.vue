<script setup>
import { useTheme } from '../../composables/useTheme'
import { useAuthStore } from '../../stores/auth'
import { useRouter } from 'vue-router'

const { isDark, toggleTheme } = useTheme()
const authStore = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <header 
    class="h-16 border-b px-6 flex items-center justify-between"
    :style="{
      backgroundColor: isDark ? '#1e293b' : 'white',
      borderColor: isDark ? '#334155' : '#e5e7eb'
    }"
  >
    <!-- Left Section -->
    <div class="flex items-center gap-4">
      <h1 
        class="text-xl font-semibold"
        :style="{ color: isDark ? 'white' : '#111827' }"
      >
        Welcome back, {{ authStore.user?.name?.split(' ')[0] }}! 👋
      </h1>
    </div>

    <!-- Right Section -->
    <div class="flex items-center gap-4">
      <!-- Search -->
      <div class="relative hidden md:block">
        <input 
          type="text" 
          placeholder="Search..."
          class="w-64 pl-10 pr-4 py-2 rounded-lg border-none text-sm focus:outline-none"
          :style="{
            backgroundColor: isDark ? '#334155' : '#f3f4f6',
            color: isDark ? '#f3f4f6' : '#1f2937'
          }"
        />
        <svg 
          class="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2" 
          :style="{ color: '#9ca3af' }"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      <!-- Theme Toggle -->
      <button 
        @click="toggleTheme"
        class="p-2 rounded-lg transition-colors"
        :style="{ backgroundColor: 'transparent' }"
        @mouseenter="$event.target.style.backgroundColor = isDark ? '#334155' : '#f3f4f6'"
        @mouseleave="$event.target.style.backgroundColor = 'transparent'"
        :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
      >
        <!-- Sun Icon -->
        <svg v-if="isDark" class="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
        <!-- Moon Icon -->
        <svg v-else class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      </button>

      <!-- Notifications -->
      <button 
        class="relative p-2 rounded-lg transition-colors"
        :style="{ backgroundColor: 'transparent' }"
        @mouseenter="$event.target.style.backgroundColor = isDark ? '#334155' : '#f3f4f6'"
        @mouseleave="$event.target.style.backgroundColor = 'transparent'"
      >
        <svg 
          class="w-5 h-5" 
          :style="{ color: isDark ? '#9ca3af' : '#4b5563' }"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
      </button>

      <!-- User Menu -->
      <div 
        class="flex items-center gap-3 pl-4 border-l"
        :style="{ borderColor: isDark ? '#475569' : '#e5e7eb' }"
      >
        <img 
          :src="authStore.user?.avatar" 
          :alt="authStore.user?.name"
          class="w-9 h-9 rounded-full"
        />
        <button 
          @click="handleLogout"
          class="text-sm transition-colors"
          :style="{ color: isDark ? '#9ca3af' : '#6b7280' }"
          @mouseenter="$event.target.style.color = '#ef4444'"
          @mouseleave="$event.target.style.color = isDark ? '#9ca3af' : '#6b7280'"
        >
          Logout
        </button>
      </div>
    </div>
  </header>
</template>
