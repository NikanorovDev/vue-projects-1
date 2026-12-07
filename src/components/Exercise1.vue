<script setup>
import { ref } from "vue";

const studentName = ref("Иван");
const universityName = ref("МИСИС");
const programTitle = ref("веб-программироввание");

const defaultHeading = `Привет, ${studentName.value}!`;
const headingText = ref(defaultHeading);

function swapHeading() {
  headingText.value = "Заголовок изменен";
}
</script>

<template>
  <section class="exercise">
    <h2>Упражнение 1</h2>
    <h1>{{ headingText }}</h1>
    <p>
      Университет: <strong>{{ universityName }}</strong>
    </p>
    <p>
      Курс: <strong>{{ programTitle }}</strong>
    </p>
    <button @click="swapHeading">Изменить заголовок</button>
  </section>
</template>

<style scoped>
.exercise {
  padding: 20px;
  border: 2px solid #4a90e2;
  border-radius: 10px;
  margin-bottom: 20px;
  background: #f0f7ff;
}
button {
  padding: 8px 16px;
  background: #4a90e2;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
button:hover {
  background: #357abd;
}
</style>
