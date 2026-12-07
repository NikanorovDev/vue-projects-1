<script setup>
import { ref } from "vue";

const MIN_LIMIT = 0;
const MAX_LIMIT = 20;

const currentValue = ref(0);
const incrementStep = ref(1);

function increase() {
  const next = currentValue.value + incrementStep.value;
  currentValue.value = next > MAX_LIMIT ? MAX_LIMIT : next;
}

function decrease() {
  const next = currentValue.value - incrementStep.value;
  currentValue.value = next < MIN_LIMIT ? MIN_LIMIT : next;
}
</script>

<template>
  <section class="exercise">
    <h2>Упражнение 2</h2>

    <div class="counter-display">
      <span class="value">{{ currentValue }}</span>
      <span class="limits">[{{ MIN_LIMIT }} … {{ MAX_LIMIT }}]</span>
    </div>

    <div class="controls">
      <button :disabled="currentValue <= MIN_LIMIT" @click="decrease">
        Уменьшить
      </button>
      <button :disabled="currentValue >= MAX_LIMIT" @click="increase">
        Увеличить
      </button>
    </div>

    <label class="step-input">
      Шаг:
      <input type="number" v-model.number="incrementStep" min="1" max="10" />
    </label>
  </section>
</template>

<style scoped>
.exercise {
  padding: 20px;
  border: 2px solid #27ae60;
  border-radius: 10px;
  margin-bottom: 20px;
  background: #f0fff4;
}
.counter-display {
  font-size: 2rem;
  text-align: center;
  margin: 16px 0;
}
.value {
  font-weight: bold;
  color: #27ae60;
}
.limits {
  font-size: 1rem;
  color: #888;
  margin-left: 10px;
}
.controls {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 16px;
}
button {
  padding: 8px 16px;
  background: #27ae60;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.step-input {
  display: block;
  text-align: center;
}
.step-input input {
  width: 80px;
  padding: 6px;
  margin-left: 8px;
  border: 1px solid #27ae60;
  border-radius: 4px;
}
</style>
