# Vue.js Skills Documentation

Tài liệu này giải thích **tất cả các kỹ năng Vue.js** được thể hiện trong project Vue Dashboard.

---

## 📚 Mục Lục

1. [Composition API](#1-composition-api)
2. [Reactivity System](#2-reactivity-system)
3. [Template Directives](#3-template-directives)
4. [Component System](#4-component-system)
5. [Slots](#5-slots)
6. [Provide/Inject](#6-provideinject)
7. [Custom Directives](#7-custom-directives)
8. [Dynamic Components](#8-dynamic-components)
9. [Vue Router](#9-vue-router)
10. [Pinia State Management](#10-pinia-state-management)
11. [Composables](#11-composables)
12. [Transitions & Animations](#12-transitions--animations)
13. [Teleport](#13-teleport)
14. [Form Validation](#14-form-validation)

---

## 1. Composition API

**File:** Tất cả các component với \<script setup>\

Composition API là cách viết Vue hiện đại, cho phép tổ chức code theo logic thay vì options.

```javascript
<script setup>
import { ref, reactive, computed, onMounted } from 'vue'

// Reactive state
const count = ref(0)
const user = reactive({ name: 'John', age: 25 })

// Computed property
const doubleCount = computed(() => count.value * 2)

// Lifecycle hook
onMounted(() => {
  console.log('Component mounted')
})
</script>
```

**Áp dụng trong project:**

- [StatCard.vue](file:///D:/vue-dashboard/src/components/dashboard/StatCard.vue) - Counter animation
- [DashboardView.vue](file:///D:/vue-dashboard/src/views/DashboardView.vue) - Computed stats

---

## 2. Reactivity System

### ref()

Dùng cho primitive values (string, number, boolean).

```javascript
const count = ref(0);
count.value++; // Phải dùng .value
```

### reactive()

Dùng cho objects và arrays.

```javascript
const form = reactive({
  email: "",
  password: "",
});
form.email = "test@example.com"; // Không cần .value
```

### computed()

Tính toán giá trị dựa trên reactive state, tự động cập nhật khi dependencies thay đổi.

```javascript
const filteredTasks = computed(() =>
  tasks.value.filter((t) => t.status === "completed")
);
```

### watch() / watchEffect()

Theo dõi thay đổi của reactive state.

```javascript
// watch: Theo dõi cụ thể một source
watch(isDark, (newValue) => {
  document.documentElement.classList.toggle("dark", newValue);
});

// watchEffect: Tự động track dependencies
watchEffect(() => {
  console.log(count.value); // Tự động chạy khi count thay đổi
});
```

**Áp dụng trong project:**

- [useTheme.js](file:///D:/vue-dashboard/src/composables/useTheme.js) - watch dark mode

---

## 3. Template Directives

### v-if / v-else-if / v-else

Render có điều kiện.

```html
<div v-if="isLoading">Loading...</div>
<div v-else-if="error">Error occurred</div>
<div v-else>Content loaded</div>
```

### v-for

Render danh sách.

```html
<div v-for="task in tasks" :key="task.id">{{ task.title }}</div>
```

### v-model

Two-way data binding.

```html
<input v-model="searchQuery" placeholder="Search..." />
```

### v-bind (:)

Bind attributes động.

```html
<button :class="{ active: isActive }" :disabled="isLoading"></button>
```

### v-on (@)

Event listeners.

```html
<button @click="handleClick" @keyup.enter="submit"></button>
```

**Áp dụng trong project:**

- [TasksView.vue](file:///D:/vue-dashboard/src/views/TasksView.vue) - v-for, v-if, v-model
- [TheSidebar.vue](file:///D:/vue-dashboard/src/components/layout/TheSidebar.vue) - v-for menu items

---

## 4. Component System

### Props

Truyền data từ parent → child.

```javascript
// Child component
const props = defineProps({
  title: String,
  count: {
    type: Number,
    required: true,
    default: 0,
  },
});
```

```html
<!-- Parent component -->
<StatCard title="Total Tasks" :count="8" />
```

### Emit

Gửi events từ child → parent.

```javascript
// Child component
const emit = defineEmits(["update", "delete"]);
emit("update", { id: 1, title: "New title" });
```

```html
<!-- Parent component -->
<TaskItem @update="handleUpdate" @delete="handleDelete" />
```

**Áp dụng trong project:**

- [StatCard.vue](file:///D:/vue-dashboard/src/components/dashboard/StatCard.vue) - Props
- [TasksView.vue](file:///D:/vue-dashboard/src/views/TasksView.vue) - Child components

---

## 5. Slots

Slots cho phép truyền content từ parent vào vị trí cụ thể trong child component.

### Default Slot

```html
<!-- Parent -->
<BaseCard>
  <p>This goes into default slot</p>
</BaseCard>

<!-- Child (BaseCard.vue) -->
<div class="card">
  <slot>Default content if empty</slot>
</div>
```

### Named Slots

```html
<!-- Parent -->
<BaseCard>
  <template #header>
    <h2>Card Title</h2>
  </template>
  <p>Main content</p>
  <template #footer>
    <button>Save</button>
  </template>
</BaseCard>

<!-- Child -->
<div class="card">
  <div class="header"><slot name="header"></slot></div>
  <div class="body"><slot></slot></div>
  <div class="footer"><slot name="footer"></slot></div>
</div>
```

### Scoped Slots

Truyền data từ child về parent.

```html
<!-- Child -->
<slot :cardState="{ isExpanded, toggleExpand }"></slot>

<!-- Parent -->
<BaseCard v-slot="{ cardState }">
  <button @click="cardState.toggleExpand">Toggle</button>
</BaseCard>
```

**Áp dụng trong project:**

- [BaseCard.vue](file:///D:/vue-dashboard/src/components/common/BaseCard.vue) - All slot types

---

## 6. Provide/Inject

Truyền data qua nhiều cấp component mà không cần props drilling.

### Provider Component

```javascript
import { provide, readonly, ref } from "vue";

const theme = ref("dark");

// Provide to all descendants
provide("theme", {
  current: readonly(theme),
  toggle: () => {
    theme.value = theme.value === "dark" ? "light" : "dark";
  },
});
```

### Consumer Component

```javascript
import { inject } from "vue";

// Inject from ancestor
const theme = inject("theme");
console.log(theme.current); // 'dark'
```

**Áp dụng trong project:**

- [ThemeProvider.vue](file:///D:/vue-dashboard/src/components/common/ThemeProvider.vue) - Theme context

---

## 7. Custom Directives

Tạo directives tùy chỉnh như `v-focus`, `v-click-outside`.

```javascript
// v-focus directive
export const vFocus = {
  mounted(el) {
    el.focus();
  },
};

// v-click-outside directive
export const vClickOutside = {
  mounted(el, binding) {
    el.__handler__ = (e) => {
      if (!el.contains(e.target)) {
        binding.value(e); // Call the provided function
      }
    };
    document.addEventListener("click", el.__handler__);
  },
  unmounted(el) {
    document.removeEventListener("click", el.__handler__);
  },
};
```

### Sử dụng

```html
<input v-focus />
<div v-click-outside="closeModal">Modal content</div>
<button v-tooltip="'Click me!'">Hover</button>
```

**Áp dụng trong project:**

- [directives/index.js](file:///D:/vue-dashboard/src/directives/index.js) - v-focus, v-click-outside, v-tooltip

---

## 8. Dynamic Components

Render component động dựa trên điều kiện.

```html
<component :is="currentComponent" v-bind="componentProps" />
```

```javascript
import TabA from "./TabA.vue";
import TabB from "./TabB.vue";
import { markRaw } from "vue";

const tabs = [
  { id: "a", component: markRaw(TabA) },
  { id: "b", component: markRaw(TabB) },
];

const activeTab = ref("a");
const currentComponent = computed(
  () => tabs.find((t) => t.id === activeTab.value)?.component
);
```

**Áp dụng trong project:**

- [TabView.vue](file:///D:/vue-dashboard/src/components/tasks/TabView.vue) - Tab switching

---

## 9. Vue Router

### Route Configuration

```javascript
const routes = [
  {
    path: "/login",
    component: () => import("./views/LoginView.vue"), // Lazy loading
    meta: { requiresGuest: true },
  },
  {
    path: "/",
    component: AppLayout,
    meta: { requiresAuth: true },
    children: [
      { path: "", name: "Dashboard", component: DashboardView },
      { path: "tasks", name: "Tasks", component: TasksView },
    ],
  },
];
```

### Navigation Guards

```javascript
router.beforeEach((to, from, next) => {
  const isAuth = localStorage.getItem("user");

  if (to.meta.requiresAuth && !isAuth) {
    next("/login");
  } else {
    next();
  }
});
```

### Programmatic Navigation

```javascript
const router = useRouter();
router.push("/dashboard");
router.push({ name: "Tasks", query: { filter: "active" } });
```

**Áp dụng trong project:**

- [router/index.js](file:///D:/vue-dashboard/src/router/index.js) - Routes & guards

---

## 10. Pinia State Management

### Define Store

```javascript
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useTasksStore = defineStore("tasks", () => {
  // State
  const tasks = ref([]);

  // Getters
  const completedTasks = computed(() =>
    tasks.value.filter((t) => t.status === "completed")
  );

  // Actions
  function addTask(task) {
    tasks.value.push({ ...task, id: Date.now() });
  }

  return { tasks, completedTasks, addTask };
});
```

### Use Store

```javascript
const tasksStore = useTasksStore();
console.log(tasksStore.completedTasks);
tasksStore.addTask({ title: "New task" });
```

**Áp dụng trong project:**

- [stores/auth.js](file:///D:/vue-dashboard/src/stores/auth.js) - Auth state
- [stores/tasks.js](file:///D:/vue-dashboard/src/stores/tasks.js) - Tasks CRUD

---

## 11. Composables

Tái sử dụng logic với custom hooks.

```javascript
// useTheme.js
export function useTheme() {
  const isDark = useStorage("theme-dark", false);

  const toggleTheme = () => {
    isDark.value = !isDark.value;
  };

  watch(
    isDark,
    (value) => {
      document.documentElement.classList.toggle("dark", value);
    },
    { immediate: true }
  );

  return { isDark, toggleTheme };
}
```

### Sử dụng

```javascript
const { isDark, toggleTheme } = useTheme();
```

**Áp dụng trong project:**

- [useTheme.js](file:///D:/vue-dashboard/src/composables/useTheme.js) - Theme management
- [useFormValidation.js](file:///D:/vue-dashboard/src/composables/useFormValidation.js) - Form validation

---

## 12. Transitions & Animations

### Single Element

```html
<Transition name="fade">
  <div v-if="show">Content</div>
</Transition>
```

```css
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
```

### List Transitions

```html
<TransitionGroup name="list" tag="ul">
  <li v-for="item in items" :key="item.id">{{ item.text }}</li>
</TransitionGroup>
```

**Áp dụng trong project:**

- [TasksView.vue](file:///D:/vue-dashboard/src/views/TasksView.vue) - List animations
- [TabView.vue](file:///D:/vue-dashboard/src/components/tasks/TabView.vue) - Tab fade

---

## 13. Teleport

Render component ở vị trí khác trong DOM.

```html
<Teleport to="body">
  <div class="modal-overlay">
    <div class="modal">Modal content</div>
  </div>
</Teleport>
```

**Áp dụng trong project:**

- [TasksView.vue](file:///D:/vue-dashboard/src/views/TasksView.vue) - Add Task Modal

---

## 14. Form Validation

Custom validation composable với reactive errors.

```javascript
const { values, errors, validateAll, handleBlur } = useFormValidation(
  { email: "", password: "" },
  {
    email: ["required", "email"],
    password: ["required", { rule: "minLength", params: 6 }],
  }
);
```

```html
<input
  v-model="values.email"
  @blur="handleBlur('email')"
  :class="{ 'error': errors.email }"
/>
<span v-if="errors.email">{{ errors.email }}</span>
```

**Áp dụng trong project:**

- [useFormValidation.js](file:///D:/vue-dashboard/src/composables/useFormValidation.js)
- [LoginView.vue](file:///D:/vue-dashboard/src/views/auth/LoginView.vue)

---

## 🎯 Tổng Kết

| Concept                      | File Example                | Status |
| ---------------------------- | --------------------------- | ------ |
| Composition API              | All \<script setup>\        | ✅     |
| ref, reactive, computed      | StatCard, DashboardView     | ✅     |
| watch/watchEffect            | useTheme                    | ✅     |
| v-if, v-for, v-model         | TasksView                   | ✅     |
| Props & Emit                 | StatCard, TaskChart         | ✅     |
| Slots (default/named/scoped) | BaseCard                    | ✅     |
| Provide/Inject               | ThemeProvider               | ✅     |
| Custom Directives            | directives/index.js         | ✅     |
| Dynamic Components           | TabView                     | ✅     |
| Vue Router + Guards          | router/index.js             | ✅     |
| Pinia Stores                 | stores/auth, stores/tasks   | ✅     |
| Composables                  | useTheme, useFormValidation | ✅     |
| Transitions                  | TasksView, TabView          | ✅     |
| Teleport                     | TasksView modal             | ✅     |
| Form Validation              | LoginView                   | ✅     |

**Chúc mừng! 🎉 Project này đã cover 100% Vue.js core concepts!**
