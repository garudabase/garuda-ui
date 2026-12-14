<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  Activity,
  AlertTriangle,
  Bell,
  CheckCircle2,
  Download,
  FileText,
  KeyRound,
  LayoutDashboard,
  Lock,
  LogOut,
  Search,
  Settings,
  ShieldCheck,
  Ticket,
  Upload,
  User,
  Users,
} from '@lucide/vue';
import Chart from '../../../src/vue/Chart.vue';

const iconSearch = ref('');
const copiedName = ref('');
const chartType = ref<'bar' | 'line'>('bar');

const iconList = [
  { name: 'LayoutDashboard', component: LayoutDashboard },
  { name: 'Ticket', component: Ticket },
  { name: 'User', component: User },
  { name: 'Users', component: Users },
  { name: 'ShieldCheck', component: ShieldCheck },
  { name: 'KeyRound', component: KeyRound },
  { name: 'Lock', component: Lock },
  { name: 'Activity', component: Activity },
  { name: 'Bell', component: Bell },
  { name: 'FileText', component: FileText },
  { name: 'Upload', component: Upload },
  { name: 'Download', component: Download },
  { name: 'CheckCircle2', component: CheckCircle2 },
  { name: 'AlertTriangle', component: AlertTriangle },
  { name: 'Search', component: Search },
  { name: 'Settings', component: Settings },
  { name: 'LogOut', component: LogOut },
];

const filteredIcons = computed(() => {
  const q = iconSearch.value.trim().toLowerCase();
  return q ? iconList.filter((i) => i.name.toLowerCase().includes(q)) : iconList;
});

function copyImport(name: string) {
  const snippet = `import { ${name} } from '@lucide/vue';`;
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(snippet).catch(() => {});
  }
  copiedName.value = name;
  setTimeout(() => {
    if (copiedName.value === name) copiedName.value = '';
  }, 1800);
}
</script>

<template>
  <div class="space-y-8 mt-8">
    <!-- Chart.js Section -->
    <section class="rounded-xl border border-border bg-card p-6 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-lg font-bold tracking-tight">Chart.js Enterprise Analytics</h2>
          <p class="text-xs text-muted-foreground">
            Powered by <code>chart.js</code> via <code>GbChart</code> with Merah-Gold-Putih tokens.
          </p>
        </div>
        <div class="flex gap-2">
          <button
            type="button"
            :class="[
              'cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium',
              chartType === 'bar' ? 'border-primary/50 bg-primary/15 text-primary' : 'border-border bg-secondary text-muted-foreground',
            ]"
            @click="chartType = 'bar'"
          >
            Bar Chart
          </button>
          <button
            type="button"
            :class="[
              'cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium',
              chartType === 'line' ? 'border-primary/50 bg-primary/15 text-primary' : 'border-border bg-secondary text-muted-foreground',
            ]"
            @click="chartType = 'line'"
          >
            Line Chart
          </button>
        </div>
      </div>

      <div class="grid gap-6 lg:grid-cols-3">
        <div class="lg:col-span-2 rounded-lg border border-border bg-background/60 p-4">
          <Chart
            :type="chartType"
            :labels="['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']"
            :datasets="[
              {
                label: 'Tickets Opened',
                data: [24, 31, 18, 42, 35, 14, 19],
                backgroundColor: 'rgba(220, 38, 38, 0.75)',
                borderColor: '#DC2626',
                borderWidth: 2,
                tension: 0.35,
              },
              {
                label: 'Resolved Within SLA',
                data: [21, 29, 17, 39, 34, 14, 18],
                backgroundColor: 'rgba(217, 119, 6, 0.75)',
                borderColor: '#D97706',
                borderWidth: 2,
                tension: 0.35,
              },
            ]"
            :height="240"
          />
        </div>

        <div class="rounded-lg border border-border bg-background/60 p-4">
          <div class="mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Priority Breakdown</div>
          <Chart
            type="doughnut"
            :labels="['Critical', 'High', 'Medium', 'Low']"
            :datasets="[
              {
                label: 'Tickets',
                data: [12, 28, 45, 15],
                backgroundColor: ['#DC2626', '#D97706', '#64748B', '#10B981'],
                borderWidth: 0,
              },
            ]"
            :height="210"
          />
        </div>
      </div>
    </section>

    <!-- Lucide Icons Gallery -->
    <section class="rounded-xl border border-border bg-card p-6 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-lg font-bold tracking-tight">Lucide Icons (@lucide/vue)</h2>
          <p class="text-xs text-muted-foreground">
            Tap any icon to copy its <code>@lucide/vue</code> import statement.
          </p>
        </div>
        <input
          v-model="iconSearch"
          type="search"
          placeholder="Filter icons..."
          class="h-9 w-full sm:w-56 rounded-lg border border-border bg-background px-3 text-base md:text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <div class="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 gap-2.5">
        <button
          v-for="item in filteredIcons"
          :key="item.name"
          type="button"
          class="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-border bg-background/60 p-3 text-center transition-colors hover:border-primary/50 hover:bg-primary/5"
          @click="copyImport(item.name)"
        >
          <component :is="item.component" class="h-5 w-5 text-foreground" />
          <span class="w-full truncate text-[10px] font-medium text-muted-foreground">
            {{ copiedName === item.name ? 'Copied!' : item.name }}
          </span>
        </button>
      </div>
    </section>
  </div>
</template>
