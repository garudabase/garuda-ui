<script setup lang="ts">
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const toastVariants = cva(
  'gb-animate-pop flex items-start justify-between gap-3 rounded-xl border p-4 text-sm shadow-lg transition-all duration-200',
  {
    variants: {
      variant: {
        default: 'border-border bg-card text-foreground',
        success: 'border-emerald-500/40 bg-card text-foreground',
        gold: 'border-amber-500/50 bg-card text-foreground',
        destructive: 'border-destructive/50 bg-card text-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

type ToastVariants = VariantProps<typeof toastVariants>;

const props = withDefaults(
  defineProps<{
    open?: boolean;
    title: string;
    description?: string;
    variant?: ToastVariants['variant'];
    class?: string;
  }>(),
  {
    open: true,
    variant: 'default',
  },
);

const emit = defineEmits<{
  'update:open': [value: boolean];
}>();
</script>

<template>
  <div v-if="open" role="status" :class="cn(toastVariants({ variant }), props.class)">
    <div class="space-y-0.5">
      <div class="text-xs font-semibold">{{ title }}</div>
      <div v-if="description" class="text-xs text-muted-foreground">{{ description }}</div>
    </div>
    <button
      type="button"
      aria-label="Dismiss notification"
      class="cursor-pointer rounded px-1.5 py-0.5 text-xs text-muted-foreground hover:bg-secondary hover:text-foreground"
      @click="emit('update:open', false)"
    >
      ✕
    </button>
  </div>
</template>
