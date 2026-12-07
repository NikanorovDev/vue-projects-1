<script setup>
import { ref } from "vue";

const examScore = ref(75);
</script>

<template>
  <section class="exercise">
    <h2>Упражнение 1</h2>

    <div class="input-block">
      <label for="score">Введите оценку (0–100):</label>
      <input
        id="score"
        type="number"
        v-model.number="examScore"
        min="0"
        max="100"
        class="score-input"
      />
    </div>

    <div class="status-box">
      <p v-if="examScore < 0 || examScore > 100" class="status error">
        Ошибка: число от 0 до 100
      </p>
      <p v-else-if="examScore >= 90" class="status excellent">Отлично</p>
      <p v-else-if="examScore >= 75" class="status good">Хорошо</p>
      <p v-else-if="examScore >= 60" class="status satisfactory">
        Удовлетворительно
      </p>
      <p v-else class="status failed">Не сдал</p>
    </div>
  </section>
</template>

<style scoped>
.exercise {
  padding: 20px;
  border: 2px solid #3498db;
  border-radius: 10px;
  margin-bottom: 20px;
  background: #ebf5fb;
}
.input-block {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.score-input {
  width: 100px;
  padding: 8px;
  font-size: 1.1rem;
  border: 2px solid #3498db;
  border-radius: 6px;
  text-align: center;
}
.status-box {
  padding: 16px;
  border-radius: 8px;
  background: white;
  text-align: center;
}
.status {
  margin: 0;
  font-size: 1.4rem;
  font-weight: bold;
}
.excellent {
  color: #27ae60;
}
.good {
  color: #2980b9;
}
.satisfactory {
  color: #f39c12;
}
.failed {
  color: #7f8c8d;
}
.error {
  color: #c0392b;
}
</style>
