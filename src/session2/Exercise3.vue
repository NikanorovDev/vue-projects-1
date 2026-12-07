<script setup>
import { ref, computed } from "vue";

const ANY_GENRE = "Все";

const bookLibrary = ref([
  { id: 1, title: "Солярис", author: "Станислав Лем", genre: "Фантастика" },
  { id: 2, title: "Дюна", author: "Фрэнк Герберт", genre: "Фантастика" },
  { id: 3, title: "Гиперион", author: "Дэн Симмонс", genre: "Фантастика" },
  {
    id: 4,
    title: "Шерлок Холмс",
    author: "Конан Дойл",
    genre: "Детектив",
  },
  {
    id: 5,
    title: "Десять",
    author: "Агата Кристи",
    genre: "Детектив",
  },
  { id: 6, title: "Война и мир", author: "Лев Толстой", genre: "Классика" },
  {
    id: 7,
    title: "Преступление и наказание",
    author: "Фёдор Достоевский",
    genre: "Классика",
  },
]);

const searchPhrase = ref("");
const chosenGenre = ref(ANY_GENRE);

const availableGenres = computed(() => {
  const uniqueGenres = [
    ...new Set(bookLibrary.value.map((book) => book.genre)),
  ];
  return [ANY_GENRE, ...uniqueGenres];
});

const filteredBooks = computed(() => {
  const query = searchPhrase.value.trim().toLowerCase();
  return bookLibrary.value.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query);
    const matchesGenre =
      chosenGenre.value === ANY_GENRE || book.genre === chosenGenre.value;
    return matchesSearch && matchesGenre;
  });
});
</script>

<template>
  <section class="exercise">
    <h2>Упражнение 3. Каталог книг</h2>

    <div class="filters">
      <input
        v-model="searchPhrase"
        placeholder="🔍 Поиск по названию или автору"
        class="search-input"
      />
      <select v-model="chosenGenre" class="genre-select">
        <option v-for="genre in availableGenres" :key="genre" :value="genre">
          {{ genre }}
        </option>
      </select>
    </div>

    <ul v-if="filteredBooks.length" class="book-list">
      <li v-for="book in filteredBooks" :key="book.id" class="book-card">
        <div class="book-info">
          <h3 class="book-title">«{{ book.title }}»</h3>
          <p class="book-author">{{ book.author }}</p>
        </div>
        <span class="genre-badge">{{ book.genre }}</span>
      </li>
    </ul>

    <p v-else class="no-results">
      Ничего не найдено. Попробуйте изменить запрос.
    </p>
  </section>
</template>

<style scoped>
.exercise {
  padding: 20px;
  border: 2px solid #e67e22;
  border-radius: 10px;
  margin-bottom: 20px;
  background: #fef5e7;
}
.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}
.search-input {
  flex: 1;
  min-width: 200px;
  padding: 8px 12px;
  border: 2px solid #e67e22;
  border-radius: 6px;
  font-size: 1rem;
}
.genre-select {
  padding: 8px 12px;
  border: 2px solid #e67e22;
  border-radius: 6px;
  background: white;
  font-size: 1rem;
  cursor: pointer;
}
.book-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 10px;
}
.book-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: white;
  border-radius: 8px;
  border-left: 4px solid #e67e22;
}
.book-info {
  flex: 1;
}
.book-title {
  margin: 0 0 4px 0;
  font-size: 1.1rem;
  color: #2c3e50;
}
.book-author {
  margin: 0;
  font-size: 0.9rem;
  color: #7f8c8d;
}
.genre-badge {
  padding: 4px 10px;
  background: #e67e22;
  color: white;
  border-radius: 12px;
  font-size: 0.85rem;
  white-space: nowrap;
}
.no-results {
  text-align: center;
  color: #7f8c8d;
  font-style: italic;
  padding: 20px;
}
</style>
