<script setup lang="ts">
import { ref } from 'vue';
import { Check, Copy } from '@lucide/vue';
import { tokens } from '@garudabase/ui';

const copiedKey = ref('');

async function copyHex(key: string, hex: string) {
  await navigator.clipboard?.writeText(hex).catch(() => {});
  copiedKey.value = key;
  setTimeout(() => {
    if (copiedKey.value === key) copiedKey.value = '';
  }, 1500);
}
</script>

<template>
  <div class="grid gap-8 lg:grid-cols-2">
    <div v-for="mode in (['dark', 'light'] as const)" :key="mode" class="space-y-3">
      <h2 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{{ mode }} theme</h2>
      <div class="grid gap-2.5 sm:grid-cols-2">
        <button
          v-for="(hex, name) in tokens.themes[mode]"
          :key="`${mode}-${name}`"
          type="button"
          class="flex cursor-pointer items-center justify-between rounded-lg border border-border bg-card p-3 text-left transition-colors hover:border-primary/50"
          @click="copyHex(`${mode}-${name}`, hex)"
        >
          <div class="flex items-center gap-3">
            <span class="h-7 w-7 shrink-0 rounded-md border border-border" :style="{ backgroundColor: hex }" />
            <div>
              <div class="text-xs font-semibold">{{ name }}</div>
              <div class="font-mono text-[11px] text-muted-foreground">{{ hex }}</div>
            </div>
          </div>
          <Check v-if="copiedKey === `${mode}-${name}`" class="h-3.5 w-3.5 text-emerald-500" />
          <Copy v-else class="h-3.5 w-3.5 text-muted-foreground" />
        </button>
      </div>
    </div>
  </div>
</template>
