<script setup>
import { ref, computed } from "vue";

const CHAMPION_LEVEL = 70;

const players = ref([
  { id: 1, nickname: "Игрок_1", points: 85 },
  { id: 2, nickname: "Игрок_2", points: 42 },
  { id: 3, nickname: "Игрок_3", points: 91 },
  { id: 4, nickname: "Игрок_4", points: 67 },
  { id: 5, nickname: "Игрок_5", points: 55 },
]);

const highestScore = computed(() => {
  if (players.value.length === 0) return null;
  return Math.max(...players.value.map((p) => p.points));
});

const lowestScore = computed(() => {
  if (players.value.length === 0) return null;
  return Math.min(...players.value.map((p) => p.points));
});

const averageScore = computed(() => {
  if (players.value.length === 0) return 0;
  const total = players.value.reduce((sum, p) => sum + p.points, 0);
  return total / players.value.length;
});

const championsNumber = computed(
  () => players.value.filter((p) => p.points >= CHAMPION_LEVEL).length,
);

function adjustPoints(player, change) {
  player.points = Math.max(0, player.points + change);
}
</script>

<template>
  <section class="exercise">
    <h2>Упражнение 4. Рейтинг игроков</h2>

    <div class="stats-panel">
      <div class="stat">
        <span class="stat-label">🥇 Максимум:</span>
        <span class="stat-value">{{
          highestScore !== null ? highestScore : "—"
        }}</span>
      </div>
      <div class="stat">
        <span class="stat-label">🥉 Минимум:</span>
        <span class="stat-value">{{
          lowestScore !== null ? lowestScore : "—"
        }}</span>
      </div>
      <div class="stat">
        <span class="stat-label">📊 Среднее:</span>
        <span class="stat-value">{{ averageScore.toFixed(1) }}</span>
      </div>
      <div class="stat">
        <span class="stat-label">🏆 Чемпионов (≥{{ CHAMPION_LEVEL }}):</span>
        <span class="stat-value">{{ championsNumber }}</span>
      </div>
    </div>

    <ul class="players-list">
      <li
        v-for="player in players"
        :key="player.id"
        :class="['player-card', { champion: player.points >= CHAMPION_LEVEL }]"
      >
        <span class="player-name">{{ player.nickname }}</span>
        <span class="player-points">{{ player.points }} очков</span>
        <div class="player-controls">
          <button @click="adjustPoints(player, 10)">+10</button>
          <button class="minus" @click="adjustPoints(player, -10)">−10</button>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.exercise {
  padding: 20px;
  border: 2px solid #8e44ad;
  border-radius: 10px;
  margin-bottom: 20px;
  background: #f4ecf7;
}
.stats-panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 10px;
  margin-bottom: 16px;
}
.stat {
  background: white;
  padding: 10px 14px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.stat-label {
  color: #555;
  font-size: 0.9rem;
}
.stat-value {
  font-weight: bold;
  color: #8e44ad;
  font-size: 1.1rem;
}
.players-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 8px;
}
.player-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: white;
  border-radius: 8px;
  border-left: 4px solid #8e44ad;
}
.player-card.champion {
  border-left-color: #f39c12;
  background: #fef9e7;
}
.player-name {
  flex: 1;
  font-weight: bold;
  color: #2c3e50;
}
.player-points {
  min-width: 90px;
  text-align: right;
  color: #8e44ad;
  font-weight: bold;
}
.player-controls {
  display: flex;
  gap: 6px;
}
button {
  padding: 6px 12px;
  background: #8e44ad;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
}
button:hover {
  background: #7d3c98;
}
button.minus {
  background: #95a5a6;
}
button.minus:hover {
  background: #7f8c8d;
}
</style>
