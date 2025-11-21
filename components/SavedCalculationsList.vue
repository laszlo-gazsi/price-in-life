<script setup lang="ts">
import { computed, watch } from "vue";
import { storeToRefs } from "pinia";
import type { Calculation } from "~/stores/calculations";
import { useI18nStore } from "~/stores/i18n";

const props = defineProps<{
  calculations: Calculation[];
}>();

defineEmits<{
  (e: "remove", id: string): void;
}>();

const i18nStore = useI18nStore();
const { locale } = storeToRefs(i18nStore);
const { t } = i18nStore;

watch(
  () => props.calculations,
  (newVal) => {
    console.log("SavedCalculationsList: calculations prop updated", newVal);
  },
  { deep: true }
);

const priceFormatter = computed(
  () =>
    new Intl.NumberFormat(locale.value, {
      maximumFractionDigits: 2,
    })
);

const relativeFormatter = computed(
  () =>
    new Intl.RelativeTimeFormat(locale.value, {
      numeric: "auto",
    })
);

const formatElapsed = (iso: string) => {
  const created = new Date(iso).getTime();
  const now = Date.now();
  const diffMs = Math.max(0, now - created);

  const minutes = Math.floor(diffMs / (1000 * 60));
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (Number.isNaN(created)) return "--";

  if (days >= 30) return new Date(iso).toLocaleDateString(locale.value);
  if (days >= 1) return relativeFormatter.value.format(-days, "day");
  if (hours >= 1) return relativeFormatter.value.format(-hours, "hour");
  return relativeFormatter.value.format(-minutes, "minute");
};

const formatPrice = (value: number) => {
  if (value === null || value === undefined || Number.isNaN(value)) return "-";
  return priceFormatter.value.format(value);
};
</script>

<template>
  <div class="mt-16 space-y-6 text-[var(--text-primary)]">
    <div class="flex items-center gap-3">
      <span
        class="w-2 h-10 rounded-full bg-gradient-to-b from-emerald-400 to-lime-300"
      ></span>
      <div>
        <p class="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
          {{ t("history.label") }}
        </p>
        <BaseHeading
          level="h2"
          class="text-3xl font-bold text-[var(--text-primary)]"
          >{{ t("history.heading") }}</BaseHeading
        >
      </div>
    </div>

    <div class="glass card-border rounded-3xl overflow-hidden">
      <div
        class="hidden md:grid grid-cols-12 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] border-b border-[color-mix(in_srgb,var(--border) 70%,transparent)] bg-[color-mix(in_srgb,var(--surface-2) 60%,transparent)]"
      >
        <span class="px-6 py-4 col-span-2">{{
          t("history.headers.date")
        }}</span>
        <span class="px-6 py-4 col-span-3">{{
          t("history.headers.item")
        }}</span>
        <span class="px-6 py-4 col-span-2">{{
          t("history.headers.price")
        }}</span>
        <span class="px-6 py-4 col-span-2">{{
          t("history.headers.timeToEarn")
        }}</span>
        <span class="px-6 py-4 col-span-2">{{
          t("history.headers.timeToLiveOff")
        }}</span>
        <span class="px-6 py-4 text-right col-span-1">{{
          t("history.headers.action")
        }}</span>
      </div>

      <div
        class="divide-y divide-[color-mix(in_srgb,var(--border) 70%,transparent)]"
      >
        <div
          v-for="calculation in calculations"
          :key="calculation.id"
          class="grid grid-cols-12 items-center gap-4 px-6 py-5 hover:bg-[color-mix(in_srgb,var(--surface-2) 35%,transparent)] transition-colors"
        >
          <div
            class="col-span-12 md:col-span-2 text-[var(--text-muted)] text-sm"
          >
            {{ formatElapsed(calculation.createdAt) }}
          </div>
          <div class="col-span-12 md:col-span-3">
            <p class="text-lg font-semibold text-[var(--text-primary)]">
              {{ calculation.itemName }}
            </p>
          </div>
          <div class="col-span-12 md:col-span-2">
            <p class="text-[var(--text-primary)] font-semibold">
              {{ formatPrice(calculation.itemPrice) }}
            </p>
          </div>
          <div class="col-span-12 md:col-span-2">
            <p class="text-[var(--text-primary)] font-semibold">
              {{ calculation.timeToEarn }}
            </p>
          </div>
          <div class="col-span-12 md:col-span-2 text-[var(--text-muted)]">
            <p>{{ calculation.timeToLiveOff }}</p>
          </div>
          <div class="col-span-12 md:col-span-1 text-right">
            <button
              @click="$emit('remove', calculation.id)"
              class="text-[var(--text-muted)] hover:text-red-400 transition-colors p-2 hover:bg-red-500/10 rounded-lg"
              :title="t('history.remove')"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M9.5 4.5h5" />
                <path d="M10.5 11v5.5" />
                <path d="M13.5 11v5.5" />
                <path d="M4.75 6.5h14.5" />
                <path
                  d="M6.5 6.5l.6 11.3a1.4 1.4 0 001.4 1.2h7a1.4 1.4 0 001.4-1.2l.6-11.3"
                />
                <path
                  d="M9 6.5l.4-1.8A1.2 1.2 0 0110.57 4h2.86a1.2 1.2 0 011.18.94l.39 1.56"
                />
              </svg>
            </button>
          </div>
        </div>

        <div
          v-if="calculations.length === 0"
          class="px-8 py-14 text-center text-[var(--text-muted)]"
        >
          {{ t("history.empty") }}
        </div>
      </div>
    </div>
  </div>
</template>
