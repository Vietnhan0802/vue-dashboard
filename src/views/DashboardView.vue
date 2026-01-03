<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../stores/tasks'
import { useTheme } from '../composables/useTheme'
import StatCard from '../components/dashboard/StatCard.vue'
import TaskChart from '../components/dashboard/TaskChart.vue'

const tasksStore = useTasksStore()
const { isDark } = useTheme()

const stats = computed(() => [
  {
    title: 'Total Tasks',
    value: tasksStore.totalTasks,
    icon: 'clipboard',
    color: 'blue',
    change: '+12%'
  },
  {
    title: 'In Progress',
    value: tasksStore.inProgressTasks,
    icon: 'clock',
    color: 'yellow',
    change: '+5%'
  },
  {
    title: 'Completed',
    value: tasksStore.completedTasks,
    icon: 'check',
    color: 'green',
    change: '+18%'
  },
  {
    title: 'Todo',
    value: tasksStore.todoTasks,
    icon: 'list',
    color: 'purple',
    change: '-3%'
  }
])

const recentTasks = computed(() => 
  [...tasksStore.tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)
)

const getStatusStyle = (status) => {
  const styles = {
    'todo': { 
      backgroundColor: isDark.value ? '#374151' : '#f3f4f6', 
      color: isDark.value ? '#d1d5db' : '#374151' 
    },
    'in-progress': { 
      backgroundColor: isDark.value ? 'rgba(59, 130, 246, 0.2)' : '#dbeafe', 
      color: isDark.value ? '#93c5fd' : '#1d4ed8' 
    },
    'completed': { 
      backgroundColor: isDark.value ? 'rgba(34, 197, 94, 0.2)' : '#dcfce7', 
      color: isDark.value ? '#86efac' : '#15803d' 
    }
  }
  return styles[status] || styles.todo
}
</script>

<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div>
      <h1 
        class="text-2xl font-bold"
        :style="{ color: isDark ? 'white' : '#111827' }"
      >Dashboard</h1>
      <p 
        class="mt-1"
        :style="{ color: isDark ? '#9ca3af' : '#6b7280' }"
      >Overview of your tasks and productivity</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard 
        v-for="stat in stats" 
        :key="stat.title"
        :title="stat.title"
        :value="stat.value"
        :icon="stat.icon"
        :color="stat.color"
        :change="stat.change"
      />
    </div>

    <!-- Charts & Recent Tasks -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Chart -->
      <div 
        class="lg:col-span-2 rounded-xl border p-6"
        :style="{
          backgroundColor: isDark ? '#1e293b' : 'white',
          borderColor: isDark ? '#334155' : '#e5e7eb'
        }"
      >
        <h2 
          class="text-lg font-semibold mb-4"
          :style="{ color: isDark ? 'white' : '#111827' }"
        >Task Progress</h2>
        <TaskChart />
      </div>

      <!-- Recent Tasks -->
      <div 
        class="rounded-xl border p-6"
        :style="{
          backgroundColor: isDark ? '#1e293b' : 'white',
          borderColor: isDark ? '#334155' : '#e5e7eb'
        }"
      >
        <h2 
          class="text-lg font-semibold mb-4"
          :style="{ color: isDark ? 'white' : '#111827' }"
        >Recent Tasks</h2>
        <div class="space-y-3">
          <div 
            v-for="task in recentTasks" 
            :key="task.id"
            class="p-3 rounded-lg transition-colors cursor-pointer"
            :style="{
              backgroundColor: isDark ? '#334155' : '#f9fafb'
            }"
            @mouseenter="$event.target.style.backgroundColor = isDark ? '#475569' : '#f3f4f6'"
            @mouseleave="$event.target.style.backgroundColor = isDark ? '#334155' : '#f9fafb'"
          >
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0 flex-1">
                <h3 
                  class="font-medium truncate"
                  :style="{ color: isDark ? 'white' : '#111827' }"
                >
                  {{ task.title }}
                </h3>
                <p 
                  class="text-sm mt-1"
                  :style="{ color: isDark ? '#9ca3af' : '#6b7280' }"
                >
                  Due: {{ task.dueDate }}
                </p>
              </div>
              <span 
                class="px-2 py-1 rounded-full text-xs font-medium"
                :style="getStatusStyle(task.status)"
              >
                {{ task.status }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
