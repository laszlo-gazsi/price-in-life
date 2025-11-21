<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useI18nStore } from "~/stores/i18n";
import { computed, ref } from "vue";

defineProps<{
  isDark: boolean;
}>();

defineEmits<{
  (e: "toggleTheme"): void;
}>();

const i18nStore = useI18nStore();
const { locale, availableLocales } = storeToRefs(i18nStore);
const { t } = i18nStore;

type LocaleCode = "en" | "ro" | "hu" | "de";

const showLanguageMenu = ref(false);

const currentLocale = computed(() =>
  availableLocales.value.find((l) => l.code === locale.value)
);

const changeLanguage = (code: LocaleCode) => {
  i18nStore.setLocale(code);
  showLanguageMenu.value = false;
};
</script>

<template>
  <header
    class="relative z-30 mb-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 rounded-3xl p-8 glass card-border overflow-visible"
  >
    <div
      class="absolute inset-0 opacity-30 bg-gradient-to-r from-emerald-400/40 via-lime-300/20 to-emerald-400/30 blur-3xl pointer-events-none"
    ></div>
    <div class="relative z-10 flex flex-col gap-3">
      <div>
        <BaseHeading
          level="h1"
          class="text-5xl md:text-6xl tracking-tight leading-tight text-[var(--text-primary)]"
        >
          {{ t("header.title") }}
        </BaseHeading>
        <p class="text-lg md:text-xl text-[var(--text-muted)] max-w-2xl mt-3">
          {{ t("header.tagline") }}
        </p>
      </div>
    </div>

    <div class="relative z-10 flex items-center gap-3">
      <div
        class="relative"
        tabindex="0"
        @focusout="showLanguageMenu = false"
        @keydown.escape="showLanguageMenu = false"
      >
        <button
          type="button"
          class="flex items-center gap-2 px-4 h-12 rounded-2xl bg-[color-mix(in_srgb,var(--surface) 80%,transparent)] border border-[var(--border)] shadow-sm hover:border-emerald-400 transition-colors"
          @click.stop="showLanguageMenu = !showLanguageMenu"
          :aria-expanded="showLanguageMenu"
        >
          <img
            v-if="currentLocale?.flag"
            :src="currentLocale.flag"
            :alt="currentLocale.label"
            class="w-6 h-6 rounded-full object-cover"
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-4 h-4 text-[var(--text-muted)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.6"
              d="M6 9l6 6 6-6"
            />
          </svg>
        </button>
        <div
          v-if="showLanguageMenu"
          class="absolute right-0 mt-2 w-44 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-xl overflow-hidden z-[999]"
        >
          <div
            class="px-3 py-2 text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]"
          >
            {{ t("language.label") }}
          </div>
          <div
            class="divide-y divide-[color-mix(in_srgb,var(--border) 70%,transparent)]"
          >
            <button
              v-for="option in availableLocales"
              :key="option.code"
              type="button"
              @mousedown.prevent.stop="changeLanguage(option.code)"
              class="w-full flex items-center gap-2 px-3 py-3 text-sm transition-colors"
              :class="
                option.code === locale
                  ? 'bg-[color-mix(in_srgb,var(--surface-2) 80%,transparent)] text-[var(--text-primary)]'
                  : 'text-[var(--text-muted)] hover:bg-[color-mix(in_srgb,var(--surface-2) 60%,transparent)]'
              "
            >
              <img
                :src="option.flag"
                :alt="option.label"
                class="w-5 h-5 rounded-full object-cover"
              />
              <span class="font-medium">{{ option.label }}</span>
            </button>
          </div>
        </div>
      </div>

      <button
        @click="$emit('toggleTheme')"
        class="p-3 rounded-full bg-[color-mix(in_srgb,var(--surface) 80%,transparent)] border border-[var(--border)] text-[var(--text-primary)] hover:text-[var(--text-primary)] hover:border-emerald-400 shadow-md transition-all hover:-translate-y-0.5"
        :title="isDark ? t('header.toggleLight') : t('header.toggleDark')"
      >
        <svg
          v-if="isDark"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          class="w-6 h-6"
        >
          <path
            d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"
          />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          class="w-6 h-6"
        >
          <path
            fill-rule="evenodd"
            d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.7-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z"
            clip-rule="evenodd"
          />
        </svg>
      </button>
    </div>
  </header>
</template>
