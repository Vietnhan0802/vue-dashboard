import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import usersData from '../data/users.json'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('user')) || null)
  const isAuthenticated = computed(() => user.value !== null)

  function login(email, password) {
    const foundUser = usersData.users.find(
      u => u.email === email && u.password === password
    )
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser
      user.value = userWithoutPassword
      localStorage.setItem('user', JSON.stringify(userWithoutPassword))
      return { success: true }
    }
    
    return { success: false, message: 'Invalid email or password' }
  }

  function logout() {
    user.value = null
    localStorage.removeItem('user')
  }

  function updateProfile(updates) {
    if (user.value) {
      user.value = { ...user.value, ...updates }
      localStorage.setItem('user', JSON.stringify(user.value))
    }
  }

  return {
    user,
    isAuthenticated,
    login,
    logout,
    updateProfile
  }
})
