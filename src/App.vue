<script setup>
import { ref } from "vue";

// Компоненты занятия 1
import Session1Ex1 from "./components/Exercise1.vue";
import Session1Ex2 from "./components/Exercise2.vue";
import Session1Ex3 from "./components/Exercise3.vue";
import Session1Ex4 from "./components/Exercise4.vue";

// Компоненты занятия 2
import Session2Ex1 from "./session2/Exercise1.vue";
import Session2Ex2 from "./session2/Exercise2.vue";
import Session2Ex3 from "./session2/Exercise3.vue";
import Session2Ex4 from "./session2/Exercise4.vue";

const activeSession = ref(1);
</script>

<template>
  <div class="app-container">
    <header class="app-header">
      <h1>Практика по Vue.js</h1>
      <nav class="session-switcher">
        <button
          :class="{ active: activeSession === 1 }"
          @click="activeSession = 1"
        >
          Занятие 1
        </button>
        <button
          :class="{ active: activeSession === 2 }"
          @click="activeSession = 2"
        >
          Занятие 2
        </button>
      </nav>
    </header>

    <main class="app-main">
      <template v-if="activeSession === 1">
        <Session1Ex1 />
        <Session1Ex2 />
        <Session1Ex3 />
        <Session1Ex4 />
      </template>

      <template v-else>
        <Session2Ex1 />
        <Session2Ex2 />
        <Session2Ex3 />
        <Session2Ex4 />
      </template>
    </main>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: #f5f6fa;
  color: #2c3e50;
}
.app-container {
  max-width: 780px;
  margin: 0 auto;
  padding: 20px;
}
.app-header {
  text-align: center;
  margin-bottom: 30px;
}
.session-switcher {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 16px;
}
.session-switcher button {
  padding: 10px 24px;
  background: #ecf0f1;
  color: #2c3e50;
  border: 2px solid #bdc3c7;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.2s;
}
.session-switcher button:hover {
  background: #d5dbdb;
}
.session-switcher button.active {
  background: #3498db;
  color: white;
  border-color: #2980b9;
}
</style>
