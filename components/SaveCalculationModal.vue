<script setup lang="ts">
import { useI18nStore } from "~/stores/i18n";

const show = defineModel<boolean>("show");
const name = defineModel<string>("name");

defineEmits<{
  (e: "save"): void;
}>();

const i18nStore = useI18nStore();
const { t } = i18nStore;
</script>

<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 flex items-center justify-center p-4"
  >
    <div
      class="absolute inset-0 bg-slate-950/60 dark:bg-slate-900/80 backdrop-blur-xl transition-opacity"
      @click="show = false"
    ></div>
    <div class="relative z-10 w-full max-w-md">
      <div
        class="relative overflow-hidden rounded-3xl p-[1px] bg-gradient-to-br from-emerald-500 via-lime-400 to-emerald-500 shadow-glow"
      >
        <div
          class="relative bg-[var(--surface)] rounded-3xl p-8 text-[var(--text-primary)]"
        >
          <div
            class="absolute -right-20 -top-20 w-48 h-48 bg-emerald-500/25 blur-3xl"
          ></div>
          <div
            class="absolute -left-16 bottom-0 w-44 h-44 bg-lime-400/20 blur-3xl"
          ></div>

          <div class="relative z-10">
            <BaseHeading level="h3" class="text-2xl font-bold mb-2">{{
              t("modal.title")
            }}</BaseHeading>
            <p class="text-sm text-[var(--text-muted)] mb-6">
              {{ t("modal.subtitle") }}
            </p>

            <div class="space-y-3 mb-8">
              <label class="text-sm text-[var(--text-muted)]">{{
                t("modal.label")
              }}</label>
              <input
                v-model="name"
                type="text"
                :placeholder="t('modal.placeholder')"
                class="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-2xl px-4 py-4 text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:ring-2 focus:ring-emerald-400 outline-none transition-all"
                @keyup.enter="$emit('save')"
                autoFocus
              />
            </div>

            <div class="flex gap-4">
              <button
                @click="show = false"
                class="flex-1 py-3 px-4 rounded-2xl font-semibold text-[var(--text-muted)] bg-[color-mix(in_srgb,var(--surface-2) 70%,transparent)] border border-[color-mix(in_srgb,var(--border) 70%,transparent)] hover:bg-[color-mix(in_srgb,var(--surface-2) 90%,transparent)] transition-colors"
              >
                {{ t("modal.cancel") }}
              </button>
              <button
                id="save-calculation-modal-btn"
                type="button"
                @click="$emit('save')"
                :disabled="!name"
                class="flex-1 py-3 px-4 bg-gradient-to-r from-emerald-400 to-lime-300 text-slate-900 rounded-2xl font-bold hover:brightness-110 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ t("modal.save") }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
