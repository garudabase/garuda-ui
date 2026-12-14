<script setup lang="ts">
import { computed, ref } from 'vue';
import { cn } from '@/lib/utils';

const props = withDefaults(
  defineProps<{
    modelValue?: string;
    length?: number;
    class?: string;
  }>(),
  {
    modelValue: '',
    length: 6,
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
  complete: [value: string];
}>();

const inputs = ref<HTMLInputElement[]>([]);
const digits = computed(() =>
  Array.from({ length: props.length }, (_, i) => props.modelValue[i] ?? ''),
);

function setDigit(index: number, raw: string) {
  const clean = raw.replace(/\D/g, '');
  if (clean.length > 1) {
    const sliced = clean.slice(0, props.length);
    emit('update:modelValue', sliced);
    if (sliced.length === props.length) emit('complete', sliced);
    inputs.value[Math.min(sliced.length, props.length - 1)]?.focus();
    return;
  }
  const arr = [...digits.value];
  arr[index] = clean;
  const next = arr.join('');
  emit('update:modelValue', next);
  if (clean && index < props.length - 1) {
    inputs.value[index + 1]?.focus();
  }
  if (next.length === props.length && !arr.includes('')) {
    emit('complete', next);
  }
}

function onKeydown(index: number, e: KeyboardEvent) {
  if (e.key === 'Backspace' && !digits.value[index] && index > 0) {
    inputs.value[index - 1]?.focus();
  }
}
</script>

<template>
  <div :class="cn('flex flex-wrap items-center gap-2', props.class)" role="group" aria-label="One-time password">
    <input
      v-for="(_, i) in digits"
      :key="i"
      :ref="(el) => { if (el) inputs[i] = el as HTMLInputElement; }"
      type="text"
      inputmode="numeric"
      maxlength="1"
      size="1"
      :value="digits[i]"
      :aria-label="`Digit ${i + 1}`"
      class="h-11 w-10 shrink-0 rounded-lg border border-border bg-background text-center font-mono text-base font-bold text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      @input="setDigit(i, ($event.target as HTMLInputElement).value)"
      @keydown="onKeydown(i, $event)"
    />
  </div>
</template>
