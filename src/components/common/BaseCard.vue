<script setup>
/**
 * BaseCard Component - Demonstrates Vue.js SLOTS
 * 
 * This component uses:
 * - Default slot: Main content area
 * - Named slots: header, footer, actions
 * - Scoped slots: Passing data back to parent
 */

import { ref } from 'vue'

defineProps({
  title: String,
  variant: {
    type: String,
    default: 'default', // default, primary, success, warning, danger
    validator: (value) => ['default', 'primary', 'success', 'warning', 'danger'].includes(value)
  },
  hoverable: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const isExpanded = ref(true)

const toggleExpand = () => {
  isExpanded.value = !isExpanded.value
}

// Expose for scoped slot
const cardState = {
  isExpanded,
  toggleExpand
}

const variantClasses = {
  default: 'bg-white dark:bg-dark-800 border-gray-100 dark:border-dark-700',
  primary: 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800',
  success: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
  warning: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800',
  danger: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
}
</script>

<template>
  <div 
    :class="[
      'rounded-xl border shadow-sm transition-all duration-200',
      variantClasses[variant],
      hoverable && 'hover:shadow-md cursor-pointer',
      loading && 'animate-pulse'
    ]"
  >
    <!-- NAMED SLOT: Header -->
    <div v-if="$slots.header || title" class="px-6 py-4 border-b border-gray-100 dark:border-dark-700">
      <div class="flex items-center justify-between">
        <slot name="header">
          <h3 class="font-semibold text-gray-900 dark:text-white">{{ title }}</h3>
        </slot>
        
        <!-- NAMED SLOT: Header Actions -->
        <div v-if="$slots['header-actions']" class="flex items-center gap-2">
          <slot name="header-actions" :isExpanded="isExpanded" :toggleExpand="toggleExpand"></slot>
        </div>
      </div>
    </div>

    <!-- DEFAULT SLOT: Main Content -->
    <!-- SCOPED SLOT: Passing cardState back to parent -->
    <div v-show="isExpanded" class="p-6">
      <slot :cardState="cardState">
        <p class="text-gray-500 dark:text-gray-400">No content provided</p>
      </slot>
    </div>

    <!-- NAMED SLOT: Footer -->
    <div v-if="$slots.footer" class="px-6 py-4 border-t border-gray-100 dark:border-dark-700 bg-gray-50 dark:bg-dark-900/50 rounded-b-xl">
      <slot name="footer"></slot>
    </div>
  </div>
</template>
