<script setup lang="ts">
withDefaults(
  defineProps<{
    level?: "h1" | "h2" | "h3";
  }>(),
  { level: "h2" }
);
</script>

<template>
  <component :is="level" v-bind="$attrs" class="font-display">
    <slot />
  </component>
</template>
