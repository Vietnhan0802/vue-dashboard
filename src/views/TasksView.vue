<script setup>
import { ref, computed } from 'vue'
import { useTasksStore } from '../stores/tasks'

const tasksStore = useTasksStore()

// Filters
const searchQuery = ref('')
const statusFilter = ref('all')
const priorityFilter = ref('all')

// Modal state
const showAddModal = ref(false)
const newTask = ref({
  title: '',
  description: '',
  priority: 'medium',
  status: 'todo',
  dueDate: '',
  tags: []
})

// Computed
const filteredTasks = computed(() => {
  return tasksStore.tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                          task.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesStatus = statusFilter.value === 'all' || task.status === statusFilter.value
    const matchesPriority = priorityFilter.value === 'all' || task.priority === priorityFilter.value
    return matchesSearch && matchesStatus && matchesPriority
  })
})

// Actions
const handleAddTask = () => {
  if (newTask.value.title.trim()) {
    tasksStore.addTask({
      ...newTask.value,
      tags: newTask.value.tags.length ? newTask.value.tags : ['general']
    })
    showAddModal.value = false
    resetNewTask()
  }
}

const resetNewTask = () => {
  newTask.value = {
    title: '',
    description: '',
    priority: 'medium',
    status: 'todo',
    dueDate: '',
    tags: []
  }
}

const handleDeleteTask = (id) => {
  if (confirm('Are you sure you want to delete this task?')) {
    tasksStore.deleteTask(id)
  }
}

const handleToggleComplete = (task) => {
  const newStatus = task.status === 'completed' ? 'todo' : 'completed'
  tasksStore.updateTaskStatus(task.id, newStatus)
}

// Helpers
const getPriorityClass = (priority) => {
  const classes = {
    high: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    low: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
  }
  return classes[priority] || classes.medium
}

const getStatusClass = (status) => {
  const classes = {
    'todo': 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
    'in-progress': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    'completed': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
  }
  return classes[status] || classes.todo
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Tasks</h1>
        <p class="text-gray-500 dark:text-gray-400 mt-1">Manage and track your tasks</p>
      </div>
      <button @click="showAddModal = true" class="btn btn-primary flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Add Task
      </button>
    </div>

    <!-- Filters -->
    <div class="card">
      <div class="flex flex-col md:flex-row gap-4">
        <!-- Search -->
        <div class="flex-1 relative">
          <input 
            v-model="searchQuery"
            type="text"
            placeholder="Search tasks..."
            class="input pl-10"
          />
          <svg class="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        
        <!-- Status Filter -->
        <select v-model="statusFilter" class="input w-full md:w-40">
          <option value="all">All Status</option>
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        
        <!-- Priority Filter -->
        <select v-model="priorityFilter" class="input w-full md:w-40">
          <option value="all">All Priority</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
    </div>

    <!-- Task List -->
    <div class="space-y-3">
      <TransitionGroup name="list">
        <div 
          v-for="task in filteredTasks" 
          :key="task.id"
          class="card hover:shadow-md transition-all group"
        >
          <div class="flex items-start gap-4">
            <!-- Checkbox -->
            <button 
              @click="handleToggleComplete(task)"
              :class="[
                'w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all',
                task.status === 'completed' 
                  ? 'bg-green-500 border-green-500' 
                  : 'border-gray-300 dark:border-dark-500 hover:border-green-500'
              ]"
            >
              <svg v-if="task.status === 'completed'" class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </button>

            <!-- Content -->
            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2">
                <h3 :class="[
                  'font-medium transition-all',
                  task.status === 'completed' 
                    ? 'text-gray-400 line-through' 
                    : 'text-gray-900 dark:text-white'
                ]">
                  {{ task.title }}
                </h3>
                <div class="flex items-center gap-2">
                  <span :class="['px-2 py-1 rounded-full text-xs font-medium', getPriorityClass(task.priority)]">
                    {{ task.priority }}
                  </span>
                  <span :class="['px-2 py-1 rounded-full text-xs font-medium', getStatusClass(task.status)]">
                    {{ task.status }}
                  </span>
                </div>
              </div>
              
              <p class="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                {{ task.description }}
              </p>
              
              <div class="flex items-center gap-4 mt-3">
                <span class="text-xs text-gray-400 flex items-center gap-1">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {{ task.dueDate }}
                </span>
                <div class="flex gap-1">
                  <span 
                    v-for="tag in task.tags" 
                    :key="tag"
                    class="px-2 py-0.5 bg-gray-100 dark:bg-dark-600 rounded text-xs text-gray-600 dark:text-gray-300"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Actions -->
            <button 
              @click="handleDeleteTask(task.id)"
              class="p-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </TransitionGroup>

      <!-- Empty State -->
      <div v-if="filteredTasks.length === 0" class="card text-center py-12">
        <svg class="w-16 h-16 mx-auto text-gray-300 dark:text-dark-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <h3 class="mt-4 text-lg font-medium text-gray-900 dark:text-white">No tasks found</h3>
        <p class="text-gray-500 dark:text-gray-400 mt-1">Try adjusting your filters or create a new task</p>
      </div>
    </div>

    <!-- Add Task Modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="showAddModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div class="absolute inset-0 bg-black/50" @click="showAddModal = false"></div>
          <div class="relative bg-white dark:bg-dark-800 rounded-2xl shadow-xl max-w-lg w-full p-6">
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Add New Task</h2>
            
            <form @submit.prevent="handleAddTask" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title</label>
                <input v-model="newTask.title" type="text" required class="input" placeholder="Task title..." />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
                <textarea v-model="newTask.description" rows="3" class="input" placeholder="Task description..."></textarea>
              </div>
              
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Priority</label>
                  <select v-model="newTask.priority" class="input">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Due Date</label>
                  <input v-model="newTask.dueDate" type="date" class="input" />
                </div>
              </div>
              
              <div class="flex gap-3 pt-4">
                <button type="button" @click="showAddModal = false" class="btn btn-secondary flex-1">Cancel</button>
                <button type="submit" class="btn btn-primary flex-1">Add Task</button>
              </div>
            </form>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from .relative,
.modal-leave-to .relative {
  transform: scale(0.95);
}
</style>
