<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../stores/tasks'
import { useTheme } from '../composables/useTheme'

const tasksStore = useTasksStore()
const { isDark } = useTheme()

const columns = [
  { id: 'todo', title: 'To Do', color: 'gray' },
  { id: 'in-progress', title: 'In Progress', color: 'blue' },
  { id: 'completed', title: 'Completed', color: 'green' }
]

const getPriorityClass = (priority) => {
  const classes = {
    high: 'bg-red-500',
    medium: 'bg-yellow-500',
    low: 'bg-green-500'
  }
  return classes[priority] || classes.medium
}

const getColumnHeaderStyle = (color) => {
  const styles = {
    gray: { 
      backgroundColor: isDark.value ? '#374151' : '#f3f4f6', 
      color: isDark.value ? '#d1d5db' : '#374151' 
    },
    blue: { 
      backgroundColor: isDark.value ? 'rgba(59, 130, 246, 0.2)' : '#dbeafe', 
      color: isDark.value ? '#93c5fd' : '#1d4ed8' 
    },
    green: { 
      backgroundColor: isDark.value ? 'rgba(34, 197, 94, 0.2)' : '#dcfce7', 
      color: isDark.value ? '#86efac' : '#15803d' 
    }
  }
  return styles[color] || styles.gray
}

// Simple drag and drop
const handleDragStart = (e, task) => {
  e.dataTransfer.setData('taskId', task.id.toString())
  e.target.classList.add('opacity-50')
}

const handleDragEnd = (e) => {
  e.target.classList.remove('opacity-50')
}

const handleDragOver = (e) => {
  e.preventDefault()
}

const handleDrop = (e, columnId) => {
  e.preventDefault()
  const taskId = parseInt(e.dataTransfer.getData('taskId'))
  tasksStore.updateTaskStatus(taskId, columnId)
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h1 
        class="text-2xl font-bold"
        :style="{ color: isDark ? 'white' : '#111827' }"
      >Kanban Board</h1>
      <p 
        class="mt-1"
        :style="{ color: isDark ? '#9ca3af' : '#6b7280' }"
      >Drag and drop tasks to update their status</p>
    </div>

    <!-- Kanban Board -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div 
        v-for="column in columns" 
        :key="column.id"
        class="rounded-xl p-4"
        :style="{
          backgroundColor: isDark ? 'rgba(30, 41, 59, 0.5)' : 'rgba(249, 250, 251, 0.8)'
        }"
        @dragover="handleDragOver"
        @drop="handleDrop($event, column.id)"
      >
        <!-- Column Header -->
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <span 
              class="px-3 py-1 rounded-lg text-sm font-medium"
              :style="getColumnHeaderStyle(column.color)"
            >
              {{ column.title }}
            </span>
            <span 
              class="text-sm"
              :style="{ color: '#9ca3af' }"
            >
              {{ tasksStore.tasksByStatus[column.id]?.length || 0 }}
            </span>
          </div>
        </div>

        <!-- Tasks -->
        <div class="space-y-3 min-h-[200px]">
          <div 
            v-for="task in tasksStore.tasksByStatus[column.id]" 
            :key="task.id"
            class="rounded-lg p-4 shadow-sm cursor-move hover:shadow-md transition-shadow"
            :style="{
              backgroundColor: isDark ? '#334155' : 'white',
              borderColor: isDark ? '#475569' : '#e5e7eb'
            }"
            draggable="true"
            @dragstart="handleDragStart($event, task)"
            @dragend="handleDragEnd"
          >
            <!-- Priority Indicator -->
            <div class="flex items-center gap-2 mb-2">
              <span :class="['w-2 h-2 rounded-full', getPriorityClass(task.priority)]"></span>
              <span 
                class="text-xs uppercase"
                :style="{ color: '#9ca3af' }"
              >{{ task.priority }}</span>
            </div>

            <!-- Title -->
            <h3 
              class="font-medium"
              :style="{ color: isDark ? 'white' : '#111827' }"
            >{{ task.title }}</h3>
            
            <!-- Description -->
            <p 
              class="text-sm mt-1 line-clamp-2"
              :style="{ color: isDark ? '#9ca3af' : '#6b7280' }"
            >
              {{ task.description }}
            </p>

            <!-- Footer -->
            <div 
              class="flex items-center justify-between mt-3 pt-3 border-t"
              :style="{ borderColor: isDark ? '#475569' : '#e5e7eb' }"
            >
              <span 
                class="text-xs flex items-center gap-1"
                :style="{ color: '#9ca3af' }"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {{ task.dueDate }}
              </span>
              <div class="flex gap-1">
                <span 
                  v-for="tag in task.tags.slice(0, 2)" 
                  :key="tag"
                  class="px-2 py-0.5 rounded text-xs"
                  :style="{
                    backgroundColor: isDark ? '#475569' : '#f3f4f6',
                    color: isDark ? '#d1d5db' : '#4b5563'
                  }"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div 
            v-if="!tasksStore.tasksByStatus[column.id]?.length"
            class="h-32 border-2 border-dashed rounded-lg flex items-center justify-center"
            :style="{ borderColor: isDark ? '#475569' : '#d1d5db' }"
          >
            <p 
              class="text-sm"
              :style="{ color: '#9ca3af' }"
            >Drop tasks here</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
