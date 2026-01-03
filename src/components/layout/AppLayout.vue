<script setup>
import TheSidebar from './TheSidebar.vue'
import TheHeader from './TheHeader.vue'
import { useTheme } from '../../composables/useTheme'

const { isDark } = useTheme()
</script>

<template>
  <div 
    class="flex h-screen"
    :style="{
      backgroundColor: isDark ? '#0f172a' : '#f9fafb'
    }"
  >
    <TheSidebar />
    <div class="flex-1 flex flex-col overflow-hidden">
      <TheHeader />
      <main class="flex-1 overflow-y-auto p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>
