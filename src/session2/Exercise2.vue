<script setup>
import { ref, computed } from "vue";

const shoppingList = ref([]);
const newItemName = ref("");
let nextItemId = 1;

const itemsCount = computed(() => shoppingList.value.length);

function addProduct() {
  const cleanName = newItemName.value.trim();
  if (cleanName.length === 0) return;
  shoppingList.value.push({ id: nextItemId++, name: cleanName });
  newItemName.value = "";
}

function deleteProduct(id) {
  shoppingList.value = shoppingList.value.filter((item) => item.id !== id);
}
</script>

<template>
  <section class="exercise">
    <h2>Упражнение 2. Список покупок</h2>

    <form class="add-form" @submit.prevent="addProduct">
      <input
        v-model="newItemName"
        placeholder="Что купить?"
        class="product-input"
      />
      <button type="submit">Добавить</button>
    </form>

    <p class="counter">
      Товаров в списке: <strong>{{ itemsCount }}</strong>
    </p>

    <ul v-if="shoppingList.length" class="products">
      <li v-for="item in shoppingList" :key="item.id" class="product-item">
        <span class="product-name">{{ item.name }}</span>
        <button class="delete-btn" @click="deleteProduct(item.id)">
          Удалить
        </button>
      </li>
    </ul>

    <p v-else class="empty-message">Список пуст</p>
  </section>
</template>

<style scoped>
.exercise {
  padding: 20px;
  border: 2px solid #27ae60;
  border-radius: 10px;
  margin-bottom: 20px;
  background: #eafaf1;
}
.add-form {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}
.product-input {
  flex: 1;
  padding: 8px 12px;
  border: 2px solid #27ae60;
  border-radius: 6px;
  font-size: 1rem;
}
button {
  padding: 8px 16px;
  background: #27ae60;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
button:hover {
  background: #229954;
}
.counter {
  font-size: 1rem;
  color: #2c3e50;
  margin-bottom: 12px;
}
.products {
  list-style: none;
  padding: 0;
  margin: 0;
}
.product-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  margin-bottom: 6px;
  background: white;
  border-radius: 6px;
  border-left: 4px solid #27ae60;
}
.product-name {
  font-size: 1rem;
}
.delete-btn {
  padding: 4px 10px;
  background: #e74c3c;
  font-size: 0.85rem;
}
.delete-btn:hover {
  background: #c0392b;
}
.empty-message {
  text-align: center;
  color: #7f8c8d;
  font-style: italic;
  padding: 16px;
}
</style>
