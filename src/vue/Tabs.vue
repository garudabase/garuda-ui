<script setup lang="ts">
import { TabsList, TabsRoot, TabsTrigger } from 'reka-ui';
import { cn } from '@/lib/utils';

export interface TabItem {
  value: string;
  label: string;
}

const props = defineProps<{
  modelValue: string;
  items: TabItem[];
  class?: string;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();
</script>

<template>
  <TabsRoot
    :model-value="props.modelValue"
    :class="cn('w-full', props.class)"
    @update:model-value="emit('update:modelValue', String($event))"
  >
    <TabsList class="inline-flex h-10 items-center rounded-lg border border-border bg-secondary/60 p-1">
      <TabsTrigger
        v-for="item in props.items"
        :key="item.value"
        :value="item.value"
        class="inline-flex cursor-pointer items-center justify-center rounded-md px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs"
      >
        {{ item.label }}
      </TabsTrigger>
    </TabsList>
    <div class="mt-4">
      <slot />
    </div>
  </TabsRoot>
</template>
