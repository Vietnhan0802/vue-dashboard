<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { useTheme } from '../../composables/useTheme'

const authStore = useAuthStore()
const route = useRoute()
const isCollapsed = ref(false)
const { isDark } = useTheme()

const menuItems = [
  { name: 'Dashboard', path: '/', icon: 'dashboard' },
  { name: 'Tasks', path: '/tasks', icon: 'tasks' },
  { name: 'Kanban', path: '/kanban', icon: 'kanban' },
  { name: 'Settings', path: '/settings', icon: 'settings' }
]

const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
}
</script>

<template>
  <aside 
    :class="[
      'h-screen border-r flex flex-col transition-all duration-300',
      isCollapsed ? 'w-20' : 'w-64'
    ]"
    :style="{
      backgroundColor: isDark ? '#1e293b' : 'white',
      borderColor: isDark ? '#334155' : '#e5e7eb'
    }"
  >
    <!-- Logo -->
    <div 
      class="flex items-center justify-between p-4 border-b"
      :style="{ borderColor: isDark ? '#334155' : '#e5e7eb' }"
    >
      <div v-if="!isCollapsed" class="flex items-center gap-3">
        <div class="w-10 h-10 bg-gradient-to-br from-sky-500 to-sky-700 rounded-xl flex items-center justify-center">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </div>
        <span 
          class="font-bold text-xl"
          :style="{ color: isDark ? 'white' : '#111827' }"
        >TaskFlow</span>
      </div>
      <button 
        @click="toggleCollapse"
        class="p-2 rounded-lg transition-colors"
        :style="{ 
          backgroundColor: 'transparent'
        }"
        @mouseenter="$event.target.style.backgroundColor = isDark ? '#334155' : '#f3f4f6'"
        @mouseleave="$event.target.style.backgroundColor = 'transparent'"
      >
        <svg 
          :class="['w-5 h-5 transition-transform', isCollapsed ? 'rotate-180' : '']" 
          :style="{ color: '#6b7280' }"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
        </svg>
      </button>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 p-4 space-y-2">
      <RouterLink 
        v-for="item in menuItems" 
        :key="item.path"
        :to="item.path"
        class="sidebar-link"
        :class="{ active: isActive(item.path) }"
      >
        <!-- Dashboard Icon -->
        <svg v-if="item.icon === 'dashboard'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
        
        <!-- Tasks Icon -->
        <svg v-else-if="item.icon === 'tasks'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
        
        <!-- Kanban Icon -->
        <svg v-else-if="item.icon === 'kanban'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
        </svg>
        
        <!-- Settings Icon -->
        <svg v-else-if="item.icon === 'settings'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        
        <span v-if="!isCollapsed">{{ item.name }}</span>
      </RouterLink>
    </nav>

    <!-- User Section -->
    <div 
      class="p-4 border-t"
      :style="{ borderColor: isDark ? '#334155' : '#e5e7eb' }"
    >
      <div :class="['flex items-center gap-3', isCollapsed ? 'justify-center' : '']">
        <img 
          :src="authStore.user?.avatar" 
          :alt="authStore.user?.name"
          class="w-10 h-10 rounded-full bg-gray-200"
        />
        <div v-if="!isCollapsed" class="flex-1 min-w-0">
          <p 
            class="font-medium truncate"
            :style="{ color: isDark ? 'white' : '#111827' }"
          >
            {{ authStore.user?.name }}
          </p>
          <p 
            class="text-sm truncate"
            :style="{ color: isDark ? '#9ca3af' : '#6b7280' }"
          >
            {{ authStore.user?.role }}
          </p>
        </div>
      </div>
    </div>
  </aside>
</template>
