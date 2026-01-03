import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import { registerDirectives } from './directives'
import './style.css'

const app = createApp(App)

// Register Pinia
app.use(createPinia())

// Register Vue Router
app.use(router)

// Register Custom Directives
registerDirectives(app)

app.mount('#app')
