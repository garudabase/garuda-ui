<script setup lang="ts">
import { SwitchRoot, SwitchThumb } from 'reka-ui';
import { cn } from '@/lib/utils';

const props = defineProps<{
  modelValue: boolean;
  label?: string;
  disabled?: boolean;
  class?: string;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
}>();
</script>

<template>
  <label :class="cn('inline-flex items-center gap-2.5 cursor-pointer select-none', disabled && 'opacity-50 cursor-not-allowed', props.class)">
    <SwitchRoot
      :model-value="props.modelValue"
      :disabled="props.disabled"
      class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border border-border bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:bg-primary"
      @update:model-value="emit('update:modelValue', $event)"
    >
      <SwitchThumb
        class="pointer-events-none block h-4 w-4 translate-x-1 rounded-full bg-white shadow-sm transition-transform data-[state=checked]:translate-x-6"
      />
    </SwitchRoot>
    <span v-if="label" class="text-sm font-medium text-foreground">{{ label }}</span>
  </label>
</template>
