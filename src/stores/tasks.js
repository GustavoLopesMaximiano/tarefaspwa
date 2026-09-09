import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import tasksApi from '../api/tasksApi.js'

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref([])
  const loading = ref(false)
  const error = ref(null)

  const pendingTasks = computed(() => tasks.value.filter((t) => !t.done))
  const completedTasks = computed(() => tasks.value.filter((t) => t.done))

  async function fetchTasks() {
    loading.value = true
    error.value = null

    try {
      const response = await tasksApi.getAll()
      tasks.value = response.data
    } catch (err) {
      error.value = 'Erro ao carregar tarefas.'
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  async function addTask(payload) {
    const titleText = typeof payload === 'string' ? payload : payload?.title

    if (!titleText?.trim()) return

    error.value = null

    try {
      const response = await tasksApi.create(payload)
      tasks.value.push(response.data)
    } catch (err) {
      error.value = 'Erro ao adicionar tarefa.'
      console.error(err)
    }
  }

  async function toggleTask(id) {
    const task = tasks.value.find((t) => t.id === id)

    if (!task) return

    error.value = null

    try {
      const response = await tasksApi.update(id, {
        done: !task.done,
      })

      const index = tasks.value.findIndex((t) => t.id === id)

      if (index !== -1) {
        tasks.value[index] = response.data
      }
    } catch (err) {
      error.value = 'Erro ao atualizar tarefa.'
      console.error(err)
    }
  }

  async function removeTask(id) {
    error.value = null

    try {
      await tasksApi.remove(id)

      tasks.value = tasks.value.filter((t) => t.id !== id)
    } catch (err) {
      error.value = 'Erro ao remover tarefa.'
      console.error(err)
    }
  }

  async function updateTask(id, payload = {}) {
    const {
      title,
      imgAttachmentKey,
      latitude,
      longitude,
      geolocation_accuracy,
      geolocation_timestamp,
      location_label,
    } = payload

    if (title !== undefined && !title.trim()) return

    error.value = null

    const updatePayload = {}

    if (title !== undefined) {
      updatePayload.title = title.trim()
    }

    if (imgAttachmentKey != null) {
      updatePayload.img_attachment_key = imgAttachmentKey
    }


    if (latitude !== undefined) {
      updatePayload.latitude = latitude
    }

    if (longitude !== undefined) {
      updatePayload.longitude = longitude
    }

    if (geolocation_accuracy !== undefined) {
      updatePayload.geolocation_accuracy = geolocation_accuracy
    }

    if (geolocation_timestamp !== undefined) {
      updatePayload.geolocation_timestamp = geolocation_timestamp
    }

    if (location_label !== undefined) {
      updatePayload.location_label = location_label
    }

    try {
      console.log('PAYLOAD ENVIADO NO UPDATE:', updatePayload)

      const response = await tasksApi.update(id, updatePayload)

      const index = tasks.value.findIndex((t) => t.id === id)

      if (index !== -1) {
        tasks.value[index] = response.data
      }
    } catch (err) {
      error.value = 'Erro ao editar tarefa.'
      console.error(err)
    }
  }

  return {
    tasks,
    loading,
    error,
    pendingTasks,
    completedTasks,
    fetchTasks,
    addTask,
    toggleTask,
    removeTask,
    updateTask,
  }
})