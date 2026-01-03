/**
 * Custom Directives - Demonstrates Vue.js CUSTOM DIRECTIVES
 * 
 * Directives included:
 * - v-click-outside: Detect clicks outside an element
 * - v-focus: Auto-focus input on mount
 * - v-tooltip: Show tooltip on hover
 */

// v-click-outside directive
export const vClickOutside = {
  mounted(el, binding) {
    el.__clickOutsideHandler__ = (event) => {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value(event)
      }
    }
    document.addEventListener('click', el.__clickOutsideHandler__)
  },
  unmounted(el) {
    document.removeEventListener('click', el.__clickOutsideHandler__)
    delete el.__clickOutsideHandler__
  }
}

// v-focus directive
export const vFocus = {
  mounted(el, binding) {
    // Support both input elements and elements containing inputs
    const input = el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' 
      ? el 
      : el.querySelector('input, textarea')
    
    if (input) {
      // Delay focus if binding value is a number (delay in ms)
      const delay = typeof binding.value === 'number' ? binding.value : 0
      setTimeout(() => input.focus(), delay)
    }
  }
}

// v-tooltip directive
export const vTooltip = {
  mounted(el, binding) {
    const tooltip = document.createElement('div')
    tooltip.className = 'v-tooltip'
    tooltip.textContent = binding.value
    tooltip.style.cssText = `
      position: absolute;
      background: #1f2937;
      color: white;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      white-space: nowrap;
      z-index: 9999;
      opacity: 0;
      transition: opacity 0.2s;
      pointer-events: none;
    `
    
    el.__tooltip__ = tooltip
    document.body.appendChild(tooltip)
    
    el.__showTooltip__ = () => {
      const rect = el.getBoundingClientRect()
      tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`
      tooltip.style.top = `${rect.top - tooltip.offsetHeight - 8}px`
      tooltip.style.opacity = '1'
    }
    
    el.__hideTooltip__ = () => {
      tooltip.style.opacity = '0'
    }
    
    el.addEventListener('mouseenter', el.__showTooltip__)
    el.addEventListener('mouseleave', el.__hideTooltip__)
  },
  updated(el, binding) {
    if (el.__tooltip__) {
      el.__tooltip__.textContent = binding.value
    }
  },
  unmounted(el) {
    if (el.__tooltip__) {
      document.body.removeChild(el.__tooltip__)
      el.removeEventListener('mouseenter', el.__showTooltip__)
      el.removeEventListener('mouseleave', el.__hideTooltip__)
    }
  }
}

// Register all directives
export function registerDirectives(app) {
  app.directive('click-outside', vClickOutside)
  app.directive('focus', vFocus)
  app.directive('tooltip', vTooltip)
}
