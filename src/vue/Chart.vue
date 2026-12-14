<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import Chart, { type ChartConfiguration, type ChartType } from 'chart.js/auto';
import { cn } from '../lib/utils';

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
  borderWidth?: number;
  tension?: number;
  fill?: boolean;
}

const props = withDefaults(
  defineProps<{
    type?: ChartType;
    labels: string[];
    datasets: ChartDataset[];
    height?: number;
    class?: string;
  }>(),
  {
    type: 'bar',
    height: 260,
  },
);

const canvasRef = ref<HTMLCanvasElement | null>(null);
let instance: Chart | null = null;

function renderChart() {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (instance) {
    instance.destroy();
    instance = null;
  }

  const isDark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
  const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)';
  const tickColor = isDark ? '#94A3B8' : '#64748B';

  const config: ChartConfiguration = {
    type: props.type,
    data: {
      labels: props.labels,
      datasets: props.datasets,
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: tickColor, boxWidth: 12, font: { size: 12 } },
        },
      },
      scales:
        props.type === 'doughnut' || props.type === 'pie'
          ? undefined
          : {
              x: { ticks: { color: tickColor }, grid: { color: gridColor } },
              y: { ticks: { color: tickColor }, grid: { color: gridColor }, beginAtZero: true },
            },
    },
  };

  instance = new Chart(ctx, config);
}

onMounted(renderChart);
watch(() => [props.type, props.labels, props.datasets], renderChart, { deep: true });
onUnmounted(() => {
  instance?.destroy();
  instance = null;
});
</script>

<template>
  <div :class="cn('relative w-full', props.class)" :style="{ height: `${height}px` }">
    <canvas ref="canvasRef" />
  </div>
</template>
