import { defineStore } from "pinia";
import { onMounted, ref, watch } from "vue";

export const useThemeStore = defineStore("theme", () => {
  const isDark = ref(true);

  const updateDOM = (value: boolean) => {
    if (!import.meta.client) return;
    document.documentElement.classList.toggle("dark", value);
  };

  const persist = (value: boolean) => {
    if (!import.meta.client) return;
    localStorage.setItem("price-in-life-theme", value ? "dark" : "light");
  };

  const loadTheme = () => {
    if (!import.meta.client) return;
    const savedTheme = localStorage.getItem("price-in-life-theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    isDark.value = savedTheme ? savedTheme === "dark" : prefersDark;
    updateDOM(isDark.value);
  };

  const toggleTheme = () => {
    isDark.value = !isDark.value;
  };

  onMounted(() => {
    loadTheme();
  });

  watch(isDark, (value) => {
    persist(value);
    updateDOM(value);
  });

  return {
    isDark,
    toggleTheme,
    loadTheme,
  };
});
