<script setup lang="ts">
import { cn } from '@/lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

const props = defineProps<{
  items: BreadcrumbItem[];
  class?: string;
}>();
</script>

<template>
  <nav aria-label="Breadcrumb" :class="cn('flex items-center gap-1.5 text-xs text-muted-foreground', props.class)">
    <template v-for="(item, idx) in items" :key="item.label">
      <span v-if="idx > 0" aria-hidden="true">/</span>
      <a
        v-if="item.href && idx < items.length - 1"
        :href="item.href"
        class="hover:text-foreground transition-colors"
      >
        {{ item.label }}
      </a>
      <span v-else class="font-medium text-foreground">{{ item.label }}</span>
    </template>
  </nav>
</template>
