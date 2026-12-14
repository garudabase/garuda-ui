<script setup lang="ts">
import { computed } from 'vue';
import { cn } from '@/lib/utils';

const props = withDefaults(
  defineProps<{
    src?: string | null;
    alt?: string;
    fallback?: string;
    size?: 'sm' | 'md' | 'lg';
    status?: 'online' | 'warning' | 'offline';
    class?: string;
  }>(),
  {
    src: null,
    alt: 'User avatar',
    fallback: 'GB',
    size: 'md',
  },
);

const sizeClass = computed(() => {
  if (props.size === 'sm') return 'h-8 w-8 text-xs';
  if (props.size === 'lg') return 'h-14 w-14 text-base';
  return 'h-10 w-10 text-sm';
});

const statusColor = computed(() => {
  if (props.status === 'online') return 'bg-emerald-500';
  if (props.status === 'warning') return 'bg-amber-500';
  return 'bg-zinc-500';
});
</script>

<template>
  <div :class="cn('relative inline-flex shrink-0 items-center justify-center', props.class)">
    <img
      v-if="src"
      :src="src"
      :alt="alt"
      :class="cn('rounded-full border border-border object-cover', sizeClass)"
    />
    <div
      v-else
      :class="cn('flex items-center justify-center rounded-full border border-border bg-secondary font-bold text-foreground', sizeClass)"
    >
      {{ fallback.slice(0, 2).toUpperCase() }}
    </div>
    <span
      v-if="status"
      :class="cn('absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full ring-2 ring-card', statusColor)"
    />
  </div>
</template>
