<script setup>
import { ref, computed, onMounted } from 'vue'

const props = defineProps({
  title: String,
  value: Number,
  icon: String,
  color: String,
  change: String
})

const displayValue = ref(0)

// Animate counter on mount
onMounted(() => {
  const duration = 1000
  const steps = 60
  const stepValue = props.value / steps
  let current = 0
  
  const timer = setInterval(() => {
    current += stepValue
    if (current >= props.value) {
      displayValue.value = props.value
      clearInterval(timer)
    } else {
      displayValue.value = Math.floor(current)
    }
  }, duration / steps)
})

const colorClasses = computed(() => {
  const colors = {
    blue: {
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      text: 'text-blue-600 dark:text-blue-400',
      icon: 'text-blue-500'
    },
    green: {
      bg: 'bg-green-100 dark:bg-green-900/30',
      text: 'text-green-600 dark:text-green-400',
      icon: 'text-green-500'
    },
    yellow: {
      bg: 'bg-yellow-100 dark:bg-yellow-900/30',
      text: 'text-yellow-600 dark:text-yellow-400',
      icon: 'text-yellow-500'
    },
    purple: {
      bg: 'bg-purple-100 dark:bg-purple-900/30',
      text: 'text-purple-600 dark:text-purple-400',
      icon: 'text-purple-500'
    }
  }
  return colors[props.color] || colors.blue
})

const isPositive = computed(() => props.change?.startsWith('+'))
</script>

<template>
  <div class="card hover:shadow-md transition-shadow">
    <div class="flex items-start justify-between">
      <div>
        <p class="text-sm font-medium text-gray-500 dark:text-gray-400">{{ title }}</p>
        <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">{{ displayValue }}</p>
        <p :class="['text-sm mt-2', isPositive ? 'text-green-500' : 'text-red-500']">
          {{ change }} from last week
        </p>
      </div>
      <div :class="['p-3 rounded-xl', colorClasses.bg]">
        <!-- Clipboard Icon -->
        <svg v-if="icon === 'clipboard'" :class="['w-6 h-6', colorClasses.icon]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        
        <!-- Clock Icon -->
        <svg v-else-if="icon === 'clock'" :class="['w-6 h-6', colorClasses.icon]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        
        <!-- Check Icon -->
        <svg v-else-if="icon === 'check'" :class="['w-6 h-6', colorClasses.icon]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        
        <!-- List Icon -->
        <svg v-else-if="icon === 'list'" :class="['w-6 h-6', colorClasses.icon]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
        </svg>
      </div>
    </div>
  </div>
</template>
