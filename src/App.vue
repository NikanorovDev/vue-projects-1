<script setup>
import { ref, computed } from "vue";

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

// Компоненты занятия 3
import GreetingCard from "./session3/GreetingCard.vue";
import CounterButton from "./session3/CounterButton.vue";
import InfoBox from "./session3/InfoBox.vue";
import TodoItem from "./session3/TodoItem.vue";
import { useLocalStorage } from "../src/session3/composables/useLocalStorage.js";

const activeSession = ref(1);

// Упражнение 1: массив людей
const peopleList = ref([
  { id: 1, name: "Александр", age: 25, role: "Разработчик" },
  { id: 2, name: "Мария" },
  { id: 3, name: "Дмитрий", age: 30, role: "Дизайнер" },
]);

// Упражнение 2: счётчики
const applesCount = ref(0);
const pearsCount = ref(0);

const totalFruits = computed(() => applesCount.value + pearsCount.value);

function updateApples(newValue) {
  applesCount.value = newValue;
}

function updatePears(newValue) {
  pearsCount.value = newValue;
}

// Упражнение 4: список задач
const tasksList = useLocalStorage("my-tasks", [
  { id: 1, title: "Изучить Vue.js", done: false },
  { id: 2, title: "Сделать домашнее задание", done: true },
  { id: 3, title: "Прочитать документацию", done: false },
]);

const newTaskTitle = ref("");
let nextTaskId = 4;

const remainingTasks = computed(
  () => tasksList.value.filter((task) => !task.done).length,
);

const hasCompletedTasks = computed(() =>
  tasksList.value.some((task) => task.done),
);

function addNewTask() {
  const cleanTitle = newTaskTitle.value.trim();
  if (cleanTitle.length === 0) return;

  tasksList.value.push({
    id: nextTaskId++,
    title: cleanTitle,
    done: false,
  });
  newTaskTitle.value = "";
}

function toggleTaskStatus(taskId) {
  const task = tasksList.value.find((t) => t.id === taskId);
  if (task) {
    task.done = !task.done;
  }
}

function removeTask(taskId) {
  tasksList.value = tasksList.value.filter((t) => t.id !== taskId);
}

function clearCompletedTasks() {
  tasksList.value = tasksList.value.filter((t) => !t.done);
}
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
        <button
          :class="{ active: activeSession === 3 }"
          @click="activeSession = 3"
        >
          Занятие 3
        </button>
      </nav>
    </header>

    <main class="app-main">
      <!-- Занятие 1 -->
      <template v-if="activeSession === 1">
        <Session1Ex1 />
        <Session1Ex2 />
        <Session1Ex3 />
        <Session1Ex4 />
      </template>

      <!-- Занятие 2 -->
      <template v-else-if="activeSession === 2">
        <Session2Ex1 />
        <Session2Ex2 />
        <Session2Ex3 />
        <Session2Ex4 />
      </template>

      <!-- Занятие 3 -->
      <template v-else>
        <!-- Упражнение 1: Карточки приветствия -->
        <section class="exercise">
          <h2>Упражнение 1. Карточка приветствия</h2>
          <div class="cards-grid">
            <GreetingCard
              v-for="person in peopleList"
              :key="person.id"
              :person-name="person.name"
              :person-age="person.age"
              :person-role="person.role"
            />
          </div>
        </section>

        <!-- Упражнение 2: Счётчики с событиями -->
        <section class="exercise">
          <h2>Упражнение 2. Счётчик с событием</h2>
          <div class="counters-grid">
            <CounterButton
              counter-label="Яблоки"
              :increment-step="1"
              @change="updateApples"
            />
            <CounterButton
              counter-label="Груши"
              :increment-step="5"
              @change="updatePears"
            />
          </div>
          <div class="total-display">
            <p>
              Всего фруктов: <strong>{{ totalFruits }}</strong>
            </p>
          </div>
        </section>

        <!-- Упражнение 3: Блоки со слотами -->
        <section class="exercise">
          <h2>Упражнение 3. Блок со слотами</h2>

          <!-- Без заголовка и подвала -->
          <InfoBox>
            <p>
              Это содержимое без заголовка и подвала. Показывается текст по
              умолчанию "Информация" в заголовке.
            </p>
          </InfoBox>

          <!-- Только с заголовком -->
          <InfoBox>
            <template #header>Важное уведомление</template>
            <p>
              Здесь передан только заголовок. Подвал не отображается, потому что
              не был передан.
            </p>
          </InfoBox>

          <!-- С заголовком и подвалом -->
          <InfoBox>
            <template #header>Полный блок</template>
            <p>
              Это пример блока со всеми слотами: заголовок, содержимое и подвал.
            </p>
            <template #footer
              >Это подвал — дополнительная информация внизу блока</template
            >
          </InfoBox>
        </section>

        <!-- Упражнение 4: Список задач -->
        <section class="exercise">
          <h2>Упражнение 4. Список задач из компонентов</h2>

          <form class="task-form" @submit.prevent="addNewTask">
            <input
              v-model="newTaskTitle"
              placeholder="Что нужно сделать?"
              class="task-input"
            />
            <button type="submit">Добавить задачу</button>
          </form>

          <p class="tasks-counter">
            Осталось задач: <strong>{{ remainingTasks }}</strong>
          </p>

          <ul v-if="tasksList.length" class="tasks-list">
            <TodoItem
              v-for="task in tasksList"
              :key="task.id"
              :task="task"
              @toggle="toggleTaskStatus"
              @remove="removeTask"
            />
          </ul>

          <p v-else class="empty-tasks">Список задач пуст</p>

          <button
            v-if="hasCompletedTasks"
            class="clear-btn"
            @click="clearCompletedTasks"
          >
            🗑️ Очистить выполненные
          </button>
        </section>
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
  max-width: 800px;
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
.exercise {
  padding: 20px;
  border: 2px solid #9b59b6;
  border-radius: 10px;
  margin-bottom: 20px;
  background: #f4ecf7;
}
.cards-grid,
.counters-grid {
  display: grid;
  gap: 12px;
  margin-top: 16px;
}
.total-display {
  padding: 16px;
  background: white;
  border-radius: 8px;
  margin-top: 16px;
  text-align: center;
  font-size: 1.2rem;
}
.task-form {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}
.task-input {
  flex: 1;
  padding: 10px;
  border: 2px solid #9b59b6;
  border-radius: 6px;
  font-size: 1rem;
}
.task-form button {
  padding: 10px 20px;
  background: #9b59b6;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
}
.task-form button:hover {
  background: #8e44ad;
}
.tasks-counter {
  font-size: 1.1rem;
  color: #2c3e50;
  margin-bottom: 12px;
}
.tasks-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.empty-tasks {
  text-align: center;
  color: #7f8c8d;
  font-style: italic;
  padding: 20px;
}
.clear-btn {
  padding: 10px 20px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  margin-top: 12px;
}
.clear-btn:hover {
  background: #c0392b;
}
</style>
