<script setup>
defineProps({
  personName: {
    type: String,
    required: true,
  },
  personAge: {
    type: Number,
    default: 18,
  },
  personRole: {
    type: String,
    default: "Студент",
  },
});
</script>

<template>
  <div class="greeting-card">
    <h3 class="card-title">Привет, {{ personName }}!</h3>
    <p class="card-info">
      Возраст: <strong>{{ personAge }}</strong>
    </p>
    <p class="card-info">
      Роль: <strong>{{ personRole }}</strong>
    </p>
  </div>
</template>

<style scoped>
.greeting-card {
  padding: 20px;
  border: 2px solid #3498db;
  border-radius: 10px;
  background: #ebf5fb;
  margin-bottom: 12px;
}
.card-title {
  margin: 0 0 12px 0;
  color: #2c3e50;
  font-size: 1.3rem;
}
.card-info {
  margin: 6px 0;
  color: #555;
  font-size: 1rem;
}
</style>
