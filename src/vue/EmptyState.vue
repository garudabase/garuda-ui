<script setup lang="ts">
import { cn } from '@/lib/utils';

const props = defineProps<{
  title: string;
  description?: string;
  class?: string;
}>();
</script>

<template>
  <div :class="cn('flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 p-10 text-center', props.class)">
    <div class="text-sm font-semibold text-foreground">{{ title }}</div>
    <p v-if="description" class="mt-1 max-w-sm text-xs text-muted-foreground">{{ description }}</p>
    <div v-if="$slots.default" class="mt-4">
      <slot />
    </div>
  </div>
</template>
