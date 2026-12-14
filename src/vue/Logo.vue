<script setup lang="ts">
import { cn } from '@/lib/utils';

const props = defineProps<{
  class?: string;
}>();
</script>

<template>
  <svg
    viewBox="0 0 66 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="GarudaBase logo"
    :class="cn('h-6 w-auto text-foreground', props.class)"
  >
    <path d="M24 0L0 22L24 44V33L12 22L24 11V0Z" fill="#EF4444" />
    <path d="M42 0L66 22L42 44V33L54 22L42 11V0Z" fill="#F59E0B" />
    <path d="M33 11L44 22L33 33L22 22L33 11Z" fill="currentColor" />
  </svg>
</template>
