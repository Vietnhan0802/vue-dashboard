<script setup>
/**
 * LoginView with Form Validation
 * Demonstrates: useFormValidation composable, v-focus directive
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { useFormValidation } from '../../composables/useFormValidation'

const router = useRouter()
const authStore = useAuthStore()

// FORM VALIDATION: Using custom composable
const { values, errors, touched, validateAll, handleBlur, reset } = useFormValidation(
  { email: '', password: '' },
  {
    email: ['required', 'email'],
    password: ['required', { rule: 'minLength', params: 6 }]
  }
)

const isLoading = ref(false)
const loginError = ref('')

const handleSubmit = async () => {
  loginError.value = ''
  
  // Validate all fields before submit
  if (!validateAll()) {
    return
  }
  
  isLoading.value = true
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800))
  
  const result = authStore.login(values.email, values.password)
  
  if (result.success) {
    router.push('/')
  } else {
    loginError.value = result.message
  }
  
  isLoading.value = false
}

// Demo accounts
const demoAccounts = [
  { email: 'admin@example.com', password: 'admin123', label: 'Admin' },
  { email: 'user@example.com', password: 'user123', label: 'User' }
]

const fillDemo = (account) => {
  values.email = account.email
  values.password = account.password
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-primary-500 via-primary-600 to-primary-800 flex items-center justify-center p-4">
    <!-- Background decoration -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
    </div>

    <div class="relative w-full max-w-md">
      <!-- Card -->
      <div class="bg-white dark:bg-dark-800 rounded-2xl shadow-2xl p-8">
        <!-- Logo -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl mb-4">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">TaskFlow</h1>
          <p class="text-gray-500 dark:text-gray-400 mt-2">Sign in to your account</p>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="space-y-5">
          <!-- Login Error Message -->
          <div v-if="loginError" class="p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
            <p class="text-red-600 dark:text-red-400 text-sm">{{ loginError }}</p>
          </div>

          <!-- Email - with v-focus directive -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Email Address
            </label>
            <input 
              v-model="values.email"
              v-focus
              type="email" 
              @blur="handleBlur('email')"
              :class="[
                'input',
                touched.email && errors.email ? 'border-red-500 focus:ring-red-500' : ''
              ]"
              placeholder="you@example.com"
            />
            <!-- VALIDATION ERROR -->
            <p v-if="touched.email && errors.email" class="mt-1 text-sm text-red-500">
              {{ errors.email }}
            </p>
          </div>

          <!-- Password -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Password
            </label>
            <input 
              v-model="values.password"
              type="password" 
              @blur="handleBlur('password')"
              :class="[
                'input',
                touched.password && errors.password ? 'border-red-500 focus:ring-red-500' : ''
              ]"
              placeholder="••••••••"
            />
            <!-- VALIDATION ERROR -->
            <p v-if="touched.password && errors.password" class="mt-1 text-sm text-red-500">
              {{ errors.password }}
            </p>
          </div>

          <!-- Remember & Forgot -->
          <div class="flex items-center justify-between">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" class="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500">
              <span class="text-sm text-gray-600 dark:text-gray-400">Remember me</span>
            </label>
            <a href="#" class="text-sm text-primary-500 hover:text-primary-600">Forgot password?</a>
          </div>

          <!-- Submit -->
          <button 
            type="submit"
            :disabled="isLoading"
            class="w-full btn btn-primary py-3 flex items-center justify-center gap-2"
          >
            <svg v-if="isLoading" class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>{{ isLoading ? 'Signing in...' : 'Sign In' }}</span>
          </button>
        </form>

        <!-- Demo Accounts -->
        <div class="mt-8 pt-6 border-t border-gray-200 dark:border-dark-600">
          <p class="text-sm text-gray-500 dark:text-gray-400 text-center mb-4">Quick demo login</p>
          <div class="flex gap-3">
            <button 
              v-for="demo in demoAccounts"
              :key="demo.email"
              @click="fillDemo(demo)"
              v-tooltip="'Click to fill credentials'"
              class="flex-1 btn btn-secondary text-sm"
            >
              {{ demo.label }}
            </button>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <p class="text-center text-white/60 text-sm mt-6">
        Don't have an account? 
        <a href="#" class="text-white hover:underline">Sign up</a>
      </p>
    </div>
  </div>
</template>
