import { ref, watch } from "vue";

export function useLocalStorage(storageKey, initialValue) {
  const storedData = ref(initialValue);

  try {
    const savedValue = localStorage.getItem(storageKey);
    if (savedValue !== null) {
      storedData.value = JSON.parse(savedValue);
    }
  } catch (error) {
    console.warn("Не удалось прочитать данные из localStorage:", error);
  }

  watch(
    storedData,
    (newValue) => {
      localStorage.setItem(storageKey, JSON.stringify(newValue));
    },
    { deep: true },
  );

  return storedData;
}
