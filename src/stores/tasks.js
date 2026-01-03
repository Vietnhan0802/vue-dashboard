import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import tasksData from '../data/tasks.json'

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref([...tasksData.tasks])

  // Computed
  const totalTasks = computed(() => tasks.value.length)
  const completedTasks = computed(() => tasks.value.filter(t => t.status === 'completed').length)
  const inProgressTasks = computed(() => tasks.value.filter(t => t.status === 'in-progress').length)
  const todoTasks = computed(() => tasks.value.filter(t => t.status === 'todo').length)

  const tasksByStatus = computed(() => ({
    todo: tasks.value.filter(t => t.status === 'todo'),
    'in-progress': tasks.value.filter(t => t.status === 'in-progress'),
    completed: tasks.value.filter(t => t.status === 'completed')
  }))

  // Actions
  function addTask(task) {
    const newTask = {
      ...task,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    }
    tasks.value.push(newTask)
    return newTask
  }

  function updateTask(id, updates) {
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) {
      tasks.value[index] = { ...tasks.value[index], ...updates }
    }
  }

  function deleteTask(id) {
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) {
      tasks.value.splice(index, 1)
    }
  }

  function updateTaskStatus(id, status) {
    updateTask(id, { status })
  }

  function getTaskById(id) {
    return tasks.value.find(t => t.id === id)
  }

  return {
    tasks,
    totalTasks,
    completedTasks,
    inProgressTasks,
    todoTasks,
    tasksByStatus,
    addTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    getTaskById
  }
})
