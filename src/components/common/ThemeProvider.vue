<script setup>
/**
 * ThemeProvider Component - Demonstrates Vue.js PROVIDE/INJECT
 * 
 * This component provides theme-related data and methods to all
 * descendant components using Vue's Provide/Inject API.
 */

import { provide, readonly } from 'vue'
import { useTheme } from '../../composables/useTheme'

// Use the theme composable
const { isDark, toggleTheme, setTheme } = useTheme()

// Provide theme state and methods to all descendants
// Using Symbol key for better type safety in larger apps
provide('theme', {
  isDark: readonly(isDark), // readonly to prevent accidental mutations
  toggleTheme,
  setTheme
})

// Also provide some UI preferences
provide('uiPreferences', {
  animationsEnabled: true,
  compactMode: false,
  sidebarCollapsed: false
})
</script>

<template>
  <slot></slot>
</template>
