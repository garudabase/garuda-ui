<script setup lang="ts">
import { cn } from '@/lib/utils';

export interface SelectOption {
  label: string;
  value: string;
}

const props = defineProps<{
  modelValue?: string;
  options: SelectOption[];
  placeholder?: string;
  class?: string;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();
</script>

<template>
  <select
    :value="props.modelValue"
    :class="
      cn(
        'flex h-10 w-full cursor-pointer rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
        props.class,
      )
    "
    @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
  >
    <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
    <option v-for="opt in options" :key="opt.value" :value="opt.value">
      {{ opt.label }}
    </option>
  </select>
</template>
