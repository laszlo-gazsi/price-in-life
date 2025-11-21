import { defineStore } from "pinia";
import { onMounted, ref, watch } from "vue";

export interface Calculation {
  id: string;
  itemName: string;
  timeToEarn: string;
  timeToLiveOff: string;
  itemPrice: number;
  createdAt: string;
}

const STORAGE_KEY = "price-in-life-calculations";

export const useCalculationsStore = defineStore("calculations", () => {
  const savedCalculations = ref<Calculation[]>([]);

  const saveCalculation = (calculation: Calculation) => {
    savedCalculations.value = [calculation, ...savedCalculations.value];
  };

  const removeCalculation = (id: string) => {
    savedCalculations.value = savedCalculations.value.filter(
      (c) => c.id !== id
    );
  };

  const saveCalculations = () => {
    if (!import.meta.client) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(savedCalculations.value)
      );
    } catch (error) {
      console.error("Failed to save calculations", error);
    }
  };

  const loadCalculations = () => {
    if (!import.meta.client) return;
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return;

    try {
      savedCalculations.value = JSON.parse(data);
    } catch (error) {
      console.error("Failed to parse saved calculations", error);
    }
  };

  onMounted(() => {
    loadCalculations();
  });

  watch(
    savedCalculations,
    () => {
      saveCalculations();
    },
    { deep: true }
  );

  return {
    savedCalculations,
    saveCalculation,
    removeCalculation,
  };
});
