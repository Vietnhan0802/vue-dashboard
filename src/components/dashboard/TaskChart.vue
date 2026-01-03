<script setup>
import { ref, computed, onMounted } from 'vue'
import { Chart, registerables } from 'chart.js'
import { Doughnut, Bar } from 'vue-chartjs'
import { useTasksStore } from '../../stores/tasks'

Chart.register(...registerables)

const tasksStore = useTasksStore()

const chartType = ref('doughnut')

const doughnutData = computed(() => ({
  labels: ['Completed', 'In Progress', 'Todo'],
  datasets: [{
    data: [
      tasksStore.completedTasks,
      tasksStore.inProgressTasks,
      tasksStore.todoTasks
    ],
    backgroundColor: [
      '#10b981',
      '#f59e0b',
      '#6366f1'
    ],
    borderWidth: 0,
    hoverOffset: 4
  }]
}))

const barData = computed(() => ({
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{
    label: 'Tasks Completed',
    data: [4, 6, 3, 5, 8, 2, 4],
    backgroundColor: '#0ea5e9',
    borderRadius: 8
  }]
}))

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        padding: 20,
        usePointStyle: true,
        pointStyle: 'circle'
      }
    }
  },
  cutout: '70%'
}

const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        display: false
      }
    },
    x: {
      grid: {
        display: false
      }
    }
  }
}
</script>

<template>
  <div>
    <!-- Chart Type Toggle -->
    <div class="flex gap-2 mb-4">
      <button 
        @click="chartType = 'doughnut'"
        :class="[
          'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
          chartType === 'doughnut' 
            ? 'bg-primary-500 text-white' 
            : 'bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-dark-600'
        ]"
      >
        Status
      </button>
      <button 
        @click="chartType = 'bar'"
        :class="[
          'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
          chartType === 'bar' 
            ? 'bg-primary-500 text-white' 
            : 'bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-dark-600'
        ]"
      >
        Weekly
      </button>
    </div>

    <!-- Charts -->
    <div class="h-64">
      <Doughnut 
        v-if="chartType === 'doughnut'" 
        :data="doughnutData" 
        :options="doughnutOptions" 
      />
      <Bar 
        v-else 
        :data="barData" 
        :options="barOptions" 
      />
    </div>
  </div>
</template>
