<script setup lang="ts">
import "~/assets/css/main.css";
import { computed, ref, watch } from "vue";
import { useHead, useRequestURL } from "#imports";
import { storeToRefs } from "pinia";
import { useCalculatorStore } from "~/stores/calculator";
import { useCalculationsStore, type Calculation } from "~/stores/calculations";
import { useThemeStore } from "~/stores/theme";
import { useI18nStore } from "~/stores/i18n";

const themeStore = useThemeStore();
const calculatorStore = useCalculatorStore();
const calculationsStore = useCalculationsStore();
const i18nStore = useI18nStore();

const { isDark } = storeToRefs(themeStore);
const {
  incomeAmount,
  periodType,
  periodValue,
  itemPrice,
  monthlyBudget,
  timeToEarn,
  timeToLiveOffFormatted,
} = storeToRefs(calculatorStore);
const { savedCalculations } = storeToRefs(calculationsStore);
const { locale } = storeToRefs(i18nStore);
const { toggleTheme } = themeStore;
const { saveCalculation, removeCalculation } = calculationsStore;
const { t } = i18nStore;

const ogLocale = computed(() => {
  switch (locale.value) {
    case "ro":
      return "ro_RO";
    case "hu":
      return "hu_HU";
    case "de":
      return "de_DE";
    default:
      return "en_US";
  }
});

// --- SEO ---
const requestUrl = useRequestURL();
const canonicalUrl = computed(() => requestUrl.href);
const themeInitScript = `(function(){try{const storage=localStorage.getItem('price-in-life-theme');const prefers=window.matchMedia('(prefers-color-scheme: dark)').matches;const isDark=storage?storage==='dark':prefers;const root=document.documentElement;root.classList.toggle('dark',isDark);root.style.backgroundColor=isDark?'#0b1021':'#f4f7ff';}catch(e){document.documentElement.style.backgroundColor='#0b1021';}})();`;

useHead(() => ({
  title: t("seo.title"),
  htmlAttrs: { lang: locale.value },
  meta: [
    {
      name: "description",
      content: t("seo.description"),
    },
    {
      name: "keywords",
      content: t("seo.keywords"),
    },
    { name: "author", content: t("seo.author") },
    { name: "robots", content: "index, follow" },
    { name: "theme-color", content: "#4f46e5" },
    { property: "og:title", content: t("seo.title") },
    {
      property: "og:description",
      content: t("seo.description"),
    },
    { property: "og:type", content: t("seo.ogType") },
    { property: "og:site_name", content: t("seo.siteName") },
    { property: "og:url", content: canonicalUrl.value },
    { property: "og:image", content: "/cover.png" },
    { property: "og:locale", content: ogLocale.value },
    { name: "twitter:card", content: t("seo.twitterCard") },
    { name: "twitter:title", content: t("seo.title") },
    {
      name: "twitter:description",
      content: t("seo.description"),
    },
    { name: "twitter:image", content: "/cover.png" },
    { name: "twitter:image:alt", content: t("seo.imageAlt") },
  ],
  link: [{ rel: "canonical", href: canonicalUrl.value }],
  script: [
    {
      key: "theme-init",
      children: themeInitScript,
    },
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: t("brand.name"),
        description: t("seo.description"),
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        url: canonicalUrl.value,
        image: "/cover.png",
      }),
    },
  ],
}));

// --- Local State ---
const showSaveModal = ref(false);
const newCalculationName = ref("");
const currentYear = computed(() => new Date().getFullYear());

// --- Actions ---
function openSaveModal() {
  if (!timeToEarn.value) return;
  newCalculationName.value = "";
  showSaveModal.value = true;
}

function handleSaveCalculation() {
  if (!newCalculationName.value) return;

  const newCalculation: Calculation = {
    id: Math.random().toString(36).substring(2, 6),
    itemName: newCalculationName.value,
    timeToEarn: timeToEarn.value || t("time.notAvailable"),
    timeToLiveOff: timeToLiveOffFormatted.value,
    itemPrice: itemPrice.value || 0,
    createdAt: new Date().toISOString(),
  };

  saveCalculation(newCalculation);
  showSaveModal.value = false;
}

// --- Watchers ---
watch(periodType, (newVal) => {
  if (newVal === "Hour") {
    periodValue.value = 1;
  }
});
</script>

<template>
  <div
    :class="{ dark: isDark }"
    class="min-h-screen transition-colors duration-300 text-[var(--text-primary)] bg-[var(--bg)] relative overflow-hidden"
  >
    <div class="halo"></div>
    <div class="grain"></div>
    <div class="relative min-h-screen">
      <div class="container mx-auto px-4 py-12 max-w-6xl space-y-12">
        <TheHeader :is-dark="isDark" @toggle-theme="toggleTheme" />

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <InputSection
            v-model:income-amount="incomeAmount"
            v-model:period-type="periodType"
            v-model:period-value="periodValue"
            v-model:item-price="itemPrice"
            v-model:monthly-budget="monthlyBudget"
          />

          <div class="flex flex-col gap-8">
            <ResultsCard
              :time-to-earn="timeToEarn"
              :time-to-live-off="timeToLiveOffFormatted"
              :has-budget="!!monthlyBudget"
              @save="openSaveModal"
            />
          </div>
        </div>

        <SavedCalculationsList
          :calculations="savedCalculations"
          @remove="removeCalculation"
        />

        <SaveCalculationModal
          v-model:show="showSaveModal"
          v-model:name="newCalculationName"
          @save="handleSaveCalculation"
        />

        <footer
          class="border-t border-[var(--border)] pt-6 pb-2 text-center text-sm text-[var(--text-muted)]"
        >
          <span class="text-[var(--text-primary)] font-semibold">{{
            t("footer.copyright", { year: currentYear })
          }}</span>
          <span class="mx-1">·</span>
          <a
            href="https://laszlo.gazsi.net"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[var(--text-primary)] hover:text-emerald-500 transition-colors font-semibold"
            title="László Gazsi"
          >
            {{ t("footer.by") }}
          </a>
        </footer>
      </div>
    </div>
  </div>
</template>
