<script setup>
import { ref } from "vue";

const props = defineProps({
  counterLabel: {
    type: String,
    required: true,
  },
  incrementStep: {
    type: Number,
    default: 1,
  },
});

const emit = defineEmits(["change"]);
const currentValue = ref(0);

function increaseCounter() {
  currentValue.value += props.incrementStep;
  emit("change", currentValue.value);
}
</script>

<template>
  <div class="counter-wrapper">
    <h4 class="counter-title">{{ counterLabel }}</h4>
    <p class="counter-value">
      Значение: <strong>{{ currentValue }}</strong>
    </p>
    <button class="counter-btn" @click="increaseCounter">
      Увеличить на {{ incrementStep }}
    </button>
  </div>
</template>

<style scoped>
.counter-wrapper {
  padding: 16px;
  border: 2px solid #27ae60;
  border-radius: 8px;
  background: #eafaf1;
  margin-bottom: 12px;
  text-align: center;
}
.counter-title {
  margin: 0 0 10px 0;
  color: #2c3e50;
  font-size: 1.1rem;
}
.counter-value {
  font-size: 1.2rem;
  color: #27ae60;
  margin: 8px 0;
}
.counter-btn {
  padding: 8px 16px;
  background: #27ae60;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.2s;
}
.counter-btn:hover {
  background: #229954;
}
</style>
