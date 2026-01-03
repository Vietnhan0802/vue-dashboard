import { watch } from 'vue'
import { useStorage } from '@vueuse/core'

export function useTheme() {
  const isDark = useStorage('theme-dark', false)

  function toggleTheme() {
    isDark.value = !isDark.value
  }

  function setTheme(dark) {
    isDark.value = dark
  }

  // Watch and apply theme to document
  watch(isDark, (value) => {
    const html = document.documentElement
    const body = document.body
    
    if (value) {
      // Dark mode
      html.classList.add('dark')
      html.style.colorScheme = 'dark'
      body.style.backgroundColor = '#0f172a'
      body.style.color = '#f3f4f6'
    } else {
      // Light mode
      html.classList.remove('dark')
      html.style.colorScheme = 'light'
      body.style.backgroundColor = '#f9fafb'
      body.style.color = '#1f2937'
    }
  }, { immediate: true })

  return {
    isDark,
    toggleTheme,
    setTheme
  }
}
