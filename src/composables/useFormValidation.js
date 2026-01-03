/**
 * useFormValidation Composable - Demonstrates Vue.js FORM VALIDATION
 * 
 * A custom composable for handling form validation with:
 * - Reactive form state
 * - Validation rules
 * - Error messages
 * - Touched state tracking
 */

import { reactive, computed, ref } from 'vue'

export function useFormValidation(initialValues, validationRules) {
  // Form values
  const values = reactive({ ...initialValues })
  
  // Track which fields have been touched
  const touched = reactive(
    Object.keys(initialValues).reduce((acc, key) => {
      acc[key] = false
      return acc
    }, {})
  )
  
  // Errors object
  const errors = reactive(
    Object.keys(initialValues).reduce((acc, key) => {
      acc[key] = ''
      return acc
    }, {})
  )
  
  // Validation rules
  const rules = {
    required: (value) => {
      if (value === null || value === undefined || value === '') {
        return 'This field is required'
      }
      return ''
    },
    email: (value) => {
      if (!value) return ''
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(value)) {
        return 'Please enter a valid email address'
      }
      return ''
    },
    minLength: (min) => (value) => {
      if (!value) return ''
      if (value.length < min) {
        return `Must be at least ${min} characters`
      }
      return ''
    },
    maxLength: (max) => (value) => {
      if (!value) return ''
      if (value.length > max) {
        return `Must be no more than ${max} characters`
      }
      return ''
    },
    pattern: (regex, message) => (value) => {
      if (!value) return ''
      if (!regex.test(value)) {
        return message || 'Invalid format'
      }
      return ''
    }
  }
  
  // Validate a single field
  const validateField = (fieldName) => {
    const fieldRules = validationRules[fieldName]
    if (!fieldRules) return true
    
    for (const rule of fieldRules) {
      let error = ''
      
      if (typeof rule === 'string') {
        // Built-in rule name
        error = rules[rule]?.(values[fieldName]) || ''
      } else if (typeof rule === 'function') {
        // Custom rule function
        error = rule(values[fieldName])
      } else if (typeof rule === 'object' && rule.rule) {
        // Rule with params: { rule: 'minLength', params: 6 }
        const ruleFn = rules[rule.rule]
        if (typeof ruleFn === 'function') {
          const validator = ruleFn(rule.params)
          error = validator(values[fieldName])
        }
      }
      
      if (error) {
        errors[fieldName] = error
        return false
      }
    }
    
    errors[fieldName] = ''
    return true
  }
  
  // Validate all fields
  const validateAll = () => {
    let isValid = true
    for (const fieldName of Object.keys(validationRules)) {
      touched[fieldName] = true
      if (!validateField(fieldName)) {
        isValid = false
      }
    }
    return isValid
  }
  
  // Mark field as touched and validate
  const handleBlur = (fieldName) => {
    touched[fieldName] = true
    validateField(fieldName)
  }
  
  // Reset form
  const reset = () => {
    Object.keys(initialValues).forEach(key => {
      values[key] = initialValues[key]
      touched[key] = false
      errors[key] = ''
    })
  }
  
  // Check if form is valid
  const isValid = computed(() => {
    return Object.values(errors).every(error => !error)
  })
  
  // Check if form has been touched
  const isDirty = computed(() => {
    return Object.values(touched).some(t => t)
  })
  
  return {
    values,
    errors,
    touched,
    rules,
    validateField,
    validateAll,
    handleBlur,
    reset,
    isValid,
    isDirty
  }
}
