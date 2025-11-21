<script setup lang="ts">
import { useI18nStore } from "~/stores/i18n";

defineProps<{
  timeToEarn: string | null;
  timeToLiveOff: string;
  hasBudget: boolean;
}>();

defineEmits<{
  (e: "save"): void;
}>();

const i18nStore = useI18nStore();
const { t } = i18nStore;
</script>

<template>
  <div
    class="relative overflow-hidden rounded-3xl p-[1.5px] bg-gradient-to-br from-emerald-500 via-lime-400 to-emerald-500 animate-gradient-x shadow-glow"
  >
    <div
      class="relative bg-[var(--surface)] rounded-3xl p-8 lg:p-10 overflow-hidden text-[var(--text-primary)]"
    >
      <div
        class="absolute inset-0 opacity-50 bg-[radial-gradient(circle_at_20%_20%,rgba(34,197,94,0.2),transparent_45%),radial-gradient(circle_at_80%_20%,rgba(132,204,22,0.2),transparent_40%),radial-gradient(circle_at_50%_80%,rgba(192,248,120,0.18),transparent_45%)]"
      ></div>
      <div class="absolute inset-0 pointer-events-none">
        <div
          class="absolute -right-20 -top-20 w-60 h-60 bg-emerald-500/30 blur-3xl animate-float"
        ></div>
        <div
          class="absolute -left-10 bottom-10 w-48 h-48 bg-lime-400/25 blur-3xl animate-float"
          style="animation-delay: 1.2s"
        ></div>
      </div>

      <div class="relative z-10 flex flex-col gap-6">
        <div class="flex items-center justify-between">
          <div>
            <p
              class="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)]"
            >
              {{ t("results.label") }}
            </p>
            <BaseHeading
              level="h2"
              class="text-3xl font-bold text-[var(--text-primary)] mt-1"
              >{{ t("results.heading") }}</BaseHeading
            >
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            class="glass rounded-2xl p-6 border border-[color-mix(in_srgb,var(--border) 70%,transparent)] shadow-card"
          >
            <p class="text-sm text-[var(--text-muted)]">
              {{ t("results.timeToEarnLabel") }}
            </p>
            <p
              class="text-3xl font-black text-[var(--text-primary)] mt-2 tracking-tight"
            >
              <template v-if="timeToEarn">
                <span
                  v-for="(part, idx) in timeToEarn.split(', ')"
                  :key="idx"
                  class="block leading-tight"
                >
                  {{ part }}
                </span>
              </template>
              <span v-else class="text-xl">---</span>
            </p>
            <p class="text-xs text-[var(--text-muted)] mt-2">
              {{ t("results.timeToEarnHint") }}
            </p>
          </div>

          <div
            class="glass rounded-2xl p-6 border border-[color-mix(in_srgb,var(--border) 70%,transparent)] shadow-card"
          >
            <p class="text-sm text-[var(--text-muted)]">
              {{ t("results.timeToLiveOffLabel") }}
            </p>
            <p
              class="text-3xl font-bold text-[var(--text-primary)] mt-2 tracking-tight"
            >
              <template v-if="hasBudget">
                <span
                  v-for="(part, idx) in timeToLiveOff.split(', ')"
                  :key="idx"
                  class="block leading-tight"
                >
                  {{ part }}
                </span>
              </template>
              <span v-else class="text-lg">{{
                t("results.timeToLiveOffEmpty")
              }}</span>
            </p>
            <p class="text-xs text-[var(--text-muted)] mt-2">
              {{ t("results.timeToLiveOffHint") }}
            </p>
          </div>
        </div>

        <div class="mt-2">
          <button
            @click="$emit('save')"
            :disabled="!timeToEarn"
            class="w-full py-4 px-6 rounded-2xl font-semibold text-lg text-slate-900 bg-gradient-to-r from-emerald-400 via-emerald-300 to-lime-300 hover:brightness-110 focus:ring-4 focus:ring-emerald-300/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <span>{{ t("results.saveCta") }}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="w-5 h-5"
            >
              <path
                fill-rule="evenodd"
                d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 9a.75.75 0 00-1.5 0v2.25H9a.75.75 0 000 1.5h2.25V15a.75.75 0 001.5 0v-2.25H15a.75.75 0 000-1.5h-2.25V9z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
