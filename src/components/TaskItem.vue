<template>
  <div class="task-item" :class="{ done: task.done }">
    <img
      v-if="task.img_url"
      :src="task.img_url"
      class="task-thumbnail"
      alt="Imagem da tarefa"
    />

    <label class="task-label">
      <input
        type="checkbox"
        :checked="task.done"
        @change="$emit('toggle', task.id)"
      />
      <span class="task-title">{{ task.title }}</span>
    </label>

    <div class="task-actions">
      <button class="task-edit" @click="$emit('edit', task)">
        Editar
      </button>

      <button class="task-remove" @click="$emit('remove', task.id)">
        Remover
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  task: {
    type: Object,
    required: true,
  },
})

defineEmits(['toggle', 'remove', 'edit'])
</script>

<style scoped>
.task-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background-color: var(--card);
  color: var(--text);
  border-radius: 8px;
  margin-bottom: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition:
    background-color 0.3s ease,
    color 0.3s ease,
    opacity 0.2s;
  gap: 10px;
}

.task-thumbnail {
  width: 44px;
  height: 44px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid var(--border);
  flex-shrink: 0;
}

.task-item.done {
  opacity: 0.6;
}

.task-label {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  flex: 1;
}

.task-label input[type='checkbox'] {
  width: 20px;
  height: 20px;
  accent-color: #4a90d9;
}

.task-title {
  font-size: 1rem;
  color: var(--text);
}

.task-item.done .task-title {
  text-decoration: line-through;
  color: #999;
}


.task-remove {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 0.85rem;
  padding: 4px 8px;
  background-color: #e74c3c;
  border-radius: 8px;

  box-shadow: 0 4px 0 #a93226;
  transition: 0.1s;
}

.task-remove:hover {
  transform: translateY(-2px);
  background-color: #c0392b;
  box-shadow: 0 6px 0 #a93226;
  text-decoration: none;
}

.task-remove:active {
  transform: translateY(3px);
  box-shadow: 0 1px 0 #a93226;
}


.task-actions {
  display: flex;
  gap: 4px;
  align-items: center;
}


.task-edit {
  background-color: #4a90d9;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 0.85rem;
  padding: 4px 8px;
  border-radius: 8px;

  box-shadow: 0 4px 0 #357abd;
  transition: 0.1s;
}

.task-edit:hover {
  background-color: #357abd;
  transform: translateY(-2px);
  box-shadow: 0 6px 0 #2d68a0;
  text-decoration: none;
}

.task-edit:active {
  transform: translateY(3px);
  box-shadow: 0 1px 0 #2d68a0;
}
</style>