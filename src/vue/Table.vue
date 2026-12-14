<script setup lang="ts">
import { cn } from '@/lib/utils';

export interface TableColumn {
  key: string;
  label: string;
}

const props = withDefaults(
  defineProps<{
    columns: TableColumn[];
    rows: Array<Record<string, unknown>>;
    emptyText?: string;
    class?: string;
  }>(),
  {
    emptyText: 'No records found.',
  },
);
</script>

<template>
  <div :class="cn('overflow-x-auto rounded-xl border border-border bg-card', props.class)">
    <table class="w-full text-left text-xs">
      <thead class="border-b border-border bg-secondary/50 text-muted-foreground">
        <tr>
          <th v-for="col in columns" :key="col.key" class="px-4 py-3 font-semibold">
            {{ col.label }}
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border">
        <tr v-if="rows.length === 0">
          <td :colspan="columns.length" class="px-4 py-8 text-center text-muted-foreground">
            {{ emptyText }}
          </td>
        </tr>
        <tr v-for="(row, idx) in rows" :key="idx" class="transition-colors hover:bg-secondary/30">
          <td v-for="col in columns" :key="col.key" class="px-4 py-3 text-foreground">
            <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
              {{ row[col.key] }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
