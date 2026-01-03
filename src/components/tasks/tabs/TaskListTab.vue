<script setup>
/**
 * TaskListTab - Tab content for list view
 */
import { computed } from 'vue'
import { useTasksStore } from '../../../stores/tasks'

defineProps({
  tabId: String
})

const tasksStore = useTasksStore()

const recentTasks = computed(() => 
  [...tasksStore.tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)
)

const getStatusClass = (status) => {
  const classes = {
    'todo': 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
    'in-progress': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    'completed': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
  }
  return classes[status] || classes.todo
}
</script>

<template>
  <div class="space-y-3">
    <div 
      v-for="task in recentTasks" 
      :key="task.id"
      class="p-4 bg-white dark:bg-dark-800 rounded-lg border border-gray-100 dark:border-dark-700"
    >
      <div class="flex items-center justify-between">
        <div>
          <h3 class="font-medium text-gray-900 dark:text-white">{{ task.title }}</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">{{ task.description }}</p>
        </div>
        <span :class="['px-2 py-1 rounded-full text-xs font-medium', getStatusClass(task.status)]">
          {{ task.status }}
        </span>
      </div>
    </div>
  </div>
</template>
