<script setup>
/**
 * TabView Component - Demonstrates Vue.js DYNAMIC COMPONENTS
 * 
 * Uses <component :is=""> to dynamically switch between
 * different tab content components.
 */

import { ref, computed, markRaw, shallowRef } from 'vue'

// Tab content components
import TaskListTab from './tabs/TaskListTab.vue'
import TaskStatsTab from './tabs/TaskStatsTab.vue'
import TaskCalendarTab from './tabs/TaskCalendarTab.vue'

const tabs = [
  { id: 'list', label: 'List View', icon: 'list', component: markRaw(TaskListTab) },
  { id: 'stats', label: 'Statistics', icon: 'chart', component: markRaw(TaskStatsTab) },
  { id: 'calendar', label: 'Calendar', icon: 'calendar', component: markRaw(TaskCalendarTab) }
]

const activeTabId = ref('list')

// DYNAMIC COMPONENT: Get current component based on active tab
const currentComponent = computed(() => {
  const tab = tabs.find(t => t.id === activeTabId.value)
  return tab?.component || null
})

// Props to pass to dynamic component
const componentProps = computed(() => ({
  tabId: activeTabId.value
}))
</script>

<template>
  <div class="space-y-4">
    <!-- Tab Headers -->
    <div class="flex gap-1 p-1 bg-gray-100 dark:bg-dark-700 rounded-lg w-fit">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        @click="activeTabId = tab.id"
        :class="[
          'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all',
          activeTabId === tab.id
            ? 'bg-white dark:bg-dark-800 text-gray-900 dark:text-white shadow-sm'
            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
        ]"
      >
        <!-- List Icon -->
        <svg v-if="tab.icon === 'list'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
        </svg>
        
        <!-- Chart Icon -->
        <svg v-else-if="tab.icon === 'chart'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        
        <!-- Calendar Icon -->
        <svg v-else-if="tab.icon === 'calendar'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        
        {{ tab.label }}
      </button>
    </div>

    <!-- DYNAMIC COMPONENT: Render based on active tab -->
    <Transition name="fade" mode="out-in">
      <component 
        :is="currentComponent" 
        v-bind="componentProps"
        :key="activeTabId"
      />
    </Transition>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
