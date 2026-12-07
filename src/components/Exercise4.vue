<script setup>
import { ref } from "vue";

const isDarkMode = ref(false);

function toggleTheme() {
  isDarkMode.value = !isDarkMode.value;
}
</script>

<template>
  <section class="exercise">
    <h2>Упражнение 4</h2>

    <div :class="['theme-block', { dark: isDarkMode }]">
      <p>
        Это демо блок. Его оформление меняется в зависимости от выбранного
        режима. Попробуйте переключить тему кнопкой ниже.
      </p>
    </div>

    <button @click="toggleTheme">
      {{ isDarkMode ? "Включить светлый режим" : "Включить тёмный режим" }}
    </button>
  </section>
</template>

<style scoped>
.exercise {
  padding: 20px;
  border: 2px solid #8e44ad;
  border-radius: 10px;
  margin-bottom: 20px;
  background: #faf0ff;
}
.theme-block {
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 16px;
  background: #ffffff;
  color: #2c3e50;
  border: 1px solid #ddd;
  transition: all 0.3s ease;
}
.theme-block.dark {
  background: #2c3e50;
  color: #ecf0f1;
  border-color: #000;
}
button {
  padding: 8px 16px;
  background: #8e44ad;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
button:hover {
  background: #71368a;
}
</style>
