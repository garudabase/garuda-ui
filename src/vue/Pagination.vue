<script setup lang="ts">
import { cn } from '@/lib/utils';

const props = defineProps<{
  page: number;
  totalPages: number;
  class?: string;
}>();

const emit = defineEmits<{
  'update:page': [value: number];
}>();

function go(target: number) {
  if (target < 1 || target > props.totalPages || target === props.page) return;
  emit('update:page', target);
}
</script>

<template>
  <nav aria-label="Pagination" :class="cn('flex items-center justify-between gap-3 text-xs', props.class)">
    <span class="text-muted-foreground">Page {{ page }} of {{ Math.max(1, totalPages) }}</span>
    <div class="flex items-center gap-1.5">
      <button
        type="button"
        :disabled="page <= 1"
        class="h-8 cursor-pointer rounded-md border border-border bg-card px-3 font-medium text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
        @click="go(page - 1)"
      >
        Previous
      </button>
      <button
        type="button"
        :disabled="page >= totalPages"
        class="h-8 cursor-pointer rounded-md border border-border bg-card px-3 font-medium text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
        @click="go(page + 1)"
      >
        Next
      </button>
    </div>
  </nav>
</template>
