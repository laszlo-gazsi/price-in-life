<script setup lang="ts">
import { computed } from "vue";
import type { PeriodType } from "~/stores/calculator";
import { useI18nStore } from "~/stores/i18n";

const incomeAmount = defineModel<number | null>("incomeAmount");
const periodType = defineModel<PeriodType>("periodType");
const periodValue = defineModel<number>("periodValue");
const itemPrice = defineModel<number | null>("itemPrice");
const monthlyBudget = defineModel<number | null>("monthlyBudget");

const i18nStore = useI18nStore();
const { t } = i18nStore;

const periodPlural = computed(() =>
  t(`input.periodPlurals.${periodType.value || "Month"}`)
);
</script>

<template>
  <div
    class="relative glass card-border rounded-3xl p-8 overflow-hidden text-[var(--text-primary)]"
  >
    <div
      class="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-lime-400/5 to-emerald-500/5 pointer-events-none"
    ></div>
    <div
      class="absolute -right-16 -top-16 w-48 h-48 bg-emerald-500/30 rounded-full blur-3xl animate-float"
    ></div>
    <div
      class="absolute -left-24 -bottom-24 w-64 h-64 bg-lime-400/20 rounded-full blur-3xl animate-float"
      style="animation-delay: 1.5s"
    ></div>
    <div class="relative space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <p
            class="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]"
          >
            {{ t("input.label") }}
          </p>
          <BaseHeading
            level="h2"
            class="text-3xl font-bold text-[var(--text-primary)] mt-1"
            >{{ t("input.heading") }}</BaseHeading
          >
        </div>
      </div>

      <!-- Income -->
      <div class="space-y-2">
        <label class="text-sm font-medium text-[var(--text-muted)]">{{
          t("input.incomeLabel")
        }}</label>
        <input
          v-model.number="incomeAmount"
          type="number"
          :placeholder="t('input.incomePlaceholder')"
          class="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-2xl px-4 py-4 text-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none transition-all"
        />
        <p class="text-xs text-[var(--text-muted)]">
          {{ t("input.incomeHelp") }}
        </p>
      </div>

      <!-- Period Type & Value -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-2">
          <label class="text-sm font-medium text-[var(--text-muted)]">{{
            t("input.periodLabel")
          }}</label>
          <div class="relative">
            <select
              v-model="periodType"
              class="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-2xl px-4 py-4 text-[var(--text-primary)] focus:ring-2 focus:ring-emerald-400 outline-none transition-all appearance-none"
            >
              <option value="Hour">{{ t("input.periodOptions.Hour") }}</option>
              <option value="Week">{{ t("input.periodOptions.Week") }}</option>
              <option value="Month">
                {{ t("input.periodOptions.Month") }}
              </option>
              <option value="Year">{{ t("input.periodOptions.Year") }}</option>
            </select>
            <div
              class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            >
              ?
            </div>
          </div>
        </div>

        <div class="space-y-2">
          <label class="text-sm font-medium text-[var(--text-muted)]">{{
            t("input.quantityLabel")
          }}</label>
          <input
            v-model.number="periodValue"
            type="number"
            class="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-2xl px-4 py-4 text-[var(--text-primary)] focus:ring-2 focus:ring-emerald-400 outline-none transition-all"
          />
          <p class="text-xs text-[var(--text-muted)]">
            {{ t("input.quantityHelp", { period: periodPlural }) }}
          </p>
        </div>
      </div>

      <!-- Item Price -->
      <div class="space-y-2">
        <label class="text-sm font-medium text-[var(--text-muted)]">{{
          t("input.itemPriceLabel")
        }}</label>
        <input
          v-model.number="itemPrice"
          type="number"
          :placeholder="t('input.itemPricePlaceholder')"
          class="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-2xl px-4 py-4 text-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:ring-2 focus:ring-emerald-400 focus:border-transparent outline-none transition-all"
        />
      </div>

      <!-- Monthly Budget -->
      <div class="space-y-2">
        <label class="text-sm font-medium text-[var(--text-muted)]">{{
          t("input.budgetLabel")
        }}</label>
        <input
          v-model.number="monthlyBudget"
          type="number"
          :placeholder="t('input.budgetPlaceholder')"
          class="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-2xl px-4 py-4 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:ring-2 focus:ring-emerald-400 outline-none transition-all"
        />
        <p class="text-xs text-[var(--text-muted)]">
          {{ t("input.budgetHelp") }}
        </p>
      </div>
    </div>
  </div>
</template>
