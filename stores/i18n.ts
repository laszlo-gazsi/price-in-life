import { computed, onMounted, ref, watch } from "vue";
import { defineStore } from "pinia";
import en from "~/translations/en.json";
import ro from "~/translations/ro.json";
import hu from "~/translations/hu.json";
import de from "~/translations/de.json";

type Locale = "en" | "ro" | "hu" | "de";
type Messages = typeof en;

const STORAGE_KEY = "price-in-life-language";

const FALLBACK_LOCALE: Locale = "en";

const FLAG_BY_LOCALE: Record<Locale, string> = {
  en: "https://flagcdn.com/w80/gb.png",
  ro: "https://flagcdn.com/w80/ro.png",
  hu: "https://flagcdn.com/w80/hu.png",
  de: "https://flagcdn.com/w80/de.png",
};

const translations: Record<Locale, Messages> = {
  en,
  ro,
  hu,
  de,
};

const resolvePath = (object: Record<string, any>, path: string) => {
  return path
    .split(".")
    .reduce(
      (acc, part) => (acc && typeof acc === "object" ? acc[part] : undefined),
      object
    );
};

const applyParams = (
  value: string,
  params?: Record<string, string | number>
) => {
  if (!params) return value;
  return Object.entries(params).reduce((result, [key, paramValue]) => {
    return result.replaceAll(`{${key}}`, String(paramValue));
  }, value);
};

export const useI18nStore = defineStore("i18n", () => {
  const locale = ref<Locale>(FALLBACK_LOCALE);

  const currentMessages = computed(
    () => translations[locale.value] || translations[FALLBACK_LOCALE]
  );

  const t = (key: string, params?: Record<string, string | number>) => {
    const fromLocale = resolvePath(currentMessages.value, key);
    const fromFallback = resolvePath(translations[FALLBACK_LOCALE], key);
    const value =
      typeof fromLocale === "string"
        ? fromLocale
        : typeof fromFallback === "string"
        ? fromFallback
        : key;
    return applyParams(value, params);
  };

  const availableLocales = computed(() => {
    const defaultLabels =
      translations[FALLBACK_LOCALE]?.language?.options || {};
    return (Object.keys(translations) as Locale[]).map((code) => ({
      code,
      flag: FLAG_BY_LOCALE[code],
      label: defaultLabels[code] ?? code.toUpperCase(),
    }));
  });

  const setLocale = (code: Locale) => {
    if (!translations[code]) return;
    locale.value = code;
  };

  const loadLocale = () => {
    if (!import.meta.client) return;
    const stored = localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored && translations[stored]) {
      locale.value = stored;
    }
  };

  const persistLocale = (value: Locale) => {
    if (!import.meta.client) return;
    localStorage.setItem(STORAGE_KEY, value);
  };

  const updateDocumentLang = (value: Locale) => {
    if (!import.meta.client) return;
    document.documentElement.lang = value;
  };

  onMounted(() => {
    loadLocale();
    updateDocumentLang(locale.value);
  });

  watch(locale, (value) => {
    persistLocale(value);
    updateDocumentLang(value);
  });

  return {
    locale,
    availableLocales,
    t,
    setLocale,
  };
});
