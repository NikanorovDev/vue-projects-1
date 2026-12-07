<script setup>
import { ref } from "vue";

const authorName = ref("");
const MIN_REQUIRED_LENGTH = 4;
const RED_ALERT_LENGTH = 12;

function submitRegistration() {
  alert(`Добро пожаловать, ${authorName.value}!`);
}
</script>

<template>
  <section class="exercise">
    <h2>Упражнение 3</h2>

    <input
      v-model="authorName"
      placeholder="Введите ваше имя"
      class="name-input"
    />

    <p class="greeting">
      {{
        authorName.length > 0 ? `Привет, ${authorName}!` : "Ожидание ввода..."
      }}
    </p>

    <p
      :class="{
        'char-info': true,
        'text-red': authorName.length >= RED_ALERT_LENGTH,
      }"
    >
      Введено символов: {{ authorName.length }}
    </p>

    <button
      :disabled="authorName.length < MIN_REQUIRED_LENGTH"
      @click="submitRegistration"
    >
      Регистрация
    </button>
  </section>
</template>

<style scoped>
.exercise {
  padding: 20px;
  border: 2px solid #e67e22;
  border-radius: 10px;
  margin-bottom: 20px;
  background: #fff8f0;
}
.name-input {
  display: block;
  width: 100%;
  padding: 10px;
  font-size: 1rem;
  border: 1px solid #e67e22;
  border-radius: 6px;
  box-sizing: border-box;
  margin-bottom: 12px;
  outline: none;
}
.name-input:focus {
  border-color: #d35400;
  box-shadow: 0 0 0 3px rgba(230, 126, 34, 0.2);
}
.greeting {
  min-height: 1.5em;
  color: #2c3e50;
  margin-bottom: 8px;
  font-size: 1.1rem;
}
.char-info {
  font-size: 0.9rem;
  color: #555;
  margin-bottom: 16px;
  transition: color 0.2s ease;
}
.text-red {
  color: #c0392b;
  font-weight: bold;
}
button {
  padding: 8px 16px;
  background: #e67e22;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.2s;
}
button:hover:not(:disabled) {
  background: #d35400;
}
button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  background: #95a5a6;
}
</style>
