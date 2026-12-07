<script setup>
import Exercise1 from "./components/Exercise1.vue";
import Exercise2 from "./components/Exercise2.vue";
import Exercise3 from "./components/Exercise3.vue";
import Exercise4 from "./components/Exercise4.vue";
</script>

<template>
  <div class="app-container">
    <header class="app-header">
      <h1>Практика 1 по Vue.js</h1>
    </header>

    <main class="app-main">
      <Exercise1 />
      <Exercise2 />
      <Exercise3 />
      <Exercise4 />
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
  max-width: 720px;
  margin: 0 auto;
  padding: 20px;
}
.app-header {
  text-align: center;
  margin-bottom: 30px;
}
</style>
