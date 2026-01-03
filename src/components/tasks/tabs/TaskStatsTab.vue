<script setup>
/**
 * TaskStatsTab - Tab content for statistics view
 */
import { computed } from 'vue'
import { useTasksStore } from '../../../stores/tasks'

defineProps({
  tabId: String
})

const tasksStore = useTasksStore()

const stats = computed(() => [
  { label: 'Total', value: tasksStore.totalTasks, color: 'blue' },
  { label: 'Completed', value: tasksStore.completedTasks, color: 'green' },
  { label: 'In Progress', value: tasksStore.inProgressTasks, color: 'yellow' },
  { label: 'Todo', value: tasksStore.todoTasks, color: 'gray' }
])

const completionRate = computed(() => {
  if (tasksStore.totalTasks === 0) return 0
  return Math.round((tasksStore.completedTasks / tasksStore.totalTasks) * 100)
})
</script>

<template>
  <div class="space-y-6">
    <!-- Stats Grid -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div 
        v-for="stat in stats" 
        :key="stat.label"
        class="p-4 bg-white dark:bg-dark-800 rounded-lg border border-gray-100 dark:border-dark-700 text-center"
      >
        <p class="text-2xl font-bold text-gray-900 dark:text-white">{{ stat.value }}</p>
        <p class="text-sm text-gray-500 dark:text-gray-400">{{ stat.label }}</p>
      </div>
    </div>

    <!-- Completion Rate -->
    <div class="p-6 bg-white dark:bg-dark-800 rounded-lg border border-gray-100 dark:border-dark-700">
      <h3 class="font-medium text-gray-900 dark:text-white mb-4">Completion Rate</h3>
      <div class="relative h-4 bg-gray-200 dark:bg-dark-700 rounded-full overflow-hidden">
        <div 
          class="absolute h-full bg-green-500 rounded-full transition-all duration-500"
          :style="{ width: `${completionRate}%` }"
        ></div>
      </div>
      <p class="text-center mt-2 text-sm text-gray-500 dark:text-gray-400">
        {{ completionRate }}% complete
      </p>
    </div>
  </div>
</template>
