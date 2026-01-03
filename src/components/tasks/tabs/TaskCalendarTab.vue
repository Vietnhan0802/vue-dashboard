<script setup>
/**
 * TaskCalendarTab - Tab content for calendar view
 */
import { ref, computed } from 'vue'
import { useTasksStore } from '../../../stores/tasks'

defineProps({
  tabId: String
})

const tasksStore = useTasksStore()

const currentDate = ref(new Date())

const currentMonth = computed(() => {
  return currentDate.value.toLocaleString('default', { month: 'long', year: 'numeric' })
})

const daysInMonth = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const days = []
  
  // Add empty cells for days before first day of month
  for (let i = 0; i < firstDay.getDay(); i++) {
    days.push({ day: null, tasks: [] })
  }
  
  // Add days of month
  for (let d = 1; d <= lastDay.getDate(); d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    const tasksOnDay = tasksStore.tasks.filter(t => t.dueDate === dateStr)
    days.push({ day: d, tasks: tasksOnDay, isToday: d === new Date().getDate() && month === new Date().getMonth() })
  }
  
  return days
})

const prevMonth = () => {
  currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() - 1, 1)
}

const nextMonth = () => {
  currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() + 1, 1)
}
</script>

<template>
  <div class="bg-white dark:bg-dark-800 rounded-lg border border-gray-100 dark:border-dark-700 p-4">
    <!-- Calendar Header -->
    <div class="flex items-center justify-between mb-4">
      <button @click="prevMonth" class="p-2 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <h3 class="font-semibold text-gray-900 dark:text-white">{{ currentMonth }}</h3>
      <button @click="nextMonth" class="p-2 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>

    <!-- Days of Week -->
    <div class="grid grid-cols-7 gap-1 mb-2">
      <div v-for="day in ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']" :key="day" 
           class="text-center text-xs font-medium text-gray-500 dark:text-gray-400 py-2">
        {{ day }}
      </div>
    </div>

    <!-- Calendar Grid -->
    <div class="grid grid-cols-7 gap-1">
      <div 
        v-for="(cell, index) in daysInMonth" 
        :key="index"
        :class="[
          'min-h-[60px] p-1 rounded-lg text-sm',
          cell.day ? 'bg-gray-50 dark:bg-dark-700/50' : '',
          cell.isToday ? 'ring-2 ring-primary-500' : ''
        ]"
      >
        <span v-if="cell.day" class="font-medium text-gray-700 dark:text-gray-300">{{ cell.day }}</span>
        <div v-for="task in cell.tasks.slice(0, 2)" :key="task.id" 
             class="mt-1 text-xs px-1 py-0.5 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded truncate">
          {{ task.title }}
        </div>
        <span v-if="cell.tasks.length > 2" class="text-xs text-gray-400">+{{ cell.tasks.length - 2 }} more</span>
      </div>
    </div>
  </div>
</template>
