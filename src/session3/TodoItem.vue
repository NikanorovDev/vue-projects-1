<script setup>
const props = defineProps({
  task: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["toggle", "remove"]);
</script>

<template>
  <li :class="['todo-item', { completed: task.done }]">
    <label class="todo-label">
      <input
        type="checkbox"
        :checked="task.done"
        @change="emit('toggle', task.id)"
      />
      <span class="todo-title">{{ task.title }}</span>
    </label>
    <button class="remove-btn" @click="emit('remove', task.id)">Удалить</button>
  </li>
</template>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  margin-bottom: 8px;
  background: white;
  border-radius: 8px;
  border-left: 4px solid #8e44ad;
  transition: all 0.2s;
}
.todo-item.completed {
  border-left-color: #27ae60;
  background: #eafaf1;
}
.todo-label {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  flex: 1;
}
.todo-title {
  font-size: 1rem;
  color: #2c3e50;
}
.todo-item.completed .todo-title {
  text-decoration: line-through;
  color: #7f8c8d;
}
.remove-btn {
  padding: 6px 12px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background 0.2s;
}
.remove-btn:hover {
  background: #c0392b;
}
</style>
