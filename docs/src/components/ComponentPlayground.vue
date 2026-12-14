<script setup lang="ts">
import { ref } from 'vue';
import {
  Activity,
  Bell,
  Check,
  Code2,
  Copy,
  Eye,
  KeyRound,
  LayoutDashboard,
  Lock,
  ShieldCheck,
  Ticket,
  User,
} from '@lucide/vue';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Chart,
  Dialog,
  Input,
  Logo,
  OtpInput,
  Select,
  Skeleton,
  Switch,
  Table,
  Tabs,
  Toast,
} from '@garudabase/ui';
import type { ComponentDoc } from '../data/components';

const props = defineProps<{
  id: ComponentDoc['id'];
  importCode: string;
  exampleCode: string;
}>();

const viewMode = ref<'preview' | 'code'>('preview');
const copiedKey = ref('');
const demoInput = ref('supardi@garudabase.dev');
const demoOtp = ref('482910');
const demoSelect = ref('s3');
const demoSwitch = ref(true);
const demoTab = ref('overview');
const toastOpen = ref(true);
const buttonVariant = ref<'default' | 'gold' | 'outline' | 'ghost' | 'destructive'>('default');
const buttonSize = ref<'default' | 'sm' | 'lg'>('default');
const dialogOpen = ref(false);

async function copyText(key: string, value: string) {
  await navigator.clipboard?.writeText(value).catch(() => {});
  copiedKey.value = key;
  setTimeout(() => {
    if (copiedKey.value === key) copiedKey.value = '';
  }, 1500);
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between rounded-lg border border-border bg-card px-3.5 py-2 font-mono text-xs">
      <span class="truncate">{{ props.importCode }}</span>
      <button
        type="button"
        class="ml-3 shrink-0 cursor-pointer text-muted-foreground hover:text-foreground"
        @click="copyText('import', props.importCode)"
      >
        <Check v-if="copiedKey === 'import'" class="h-3.5 w-3.5 text-emerald-500" />
        <Copy v-else class="h-3.5 w-3.5" />
      </button>
    </div>

    <div class="flex items-center justify-between">
      <div class="inline-flex rounded-lg border border-border bg-card p-1">
        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors"
          :class="viewMode === 'preview' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'"
          @click="viewMode = 'preview'"
        >
          <Eye class="h-3.5 w-3.5" />
          Preview
        </button>
        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors"
          :class="viewMode === 'code' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'"
          @click="viewMode = 'code'"
        >
          <Code2 class="h-3.5 w-3.5" />
          Code
        </button>
      </div>

      <Button
        v-if="viewMode === 'code'"
        variant="outline"
        size="sm"
        @click="copyText('code', props.exampleCode)"
      >
        <Check v-if="copiedKey === 'code'" class="h-3.5 w-3.5 text-emerald-500" />
        <Copy v-else class="h-3.5 w-3.5" />
        {{ copiedKey === 'code' ? 'Copied!' : 'Copy Code' }}
      </Button>
    </div>

    <Card v-if="viewMode === 'preview'" class="min-h-[220px] p-6 flex flex-col justify-center">
      <template v-if="props.id === 'button'">
        <div class="space-y-4">
          <div class="flex flex-wrap gap-2 text-xs">
            <button
              v-for="v in (['default', 'gold', 'outline', 'ghost', 'destructive'] as const)"
              :key="v"
              type="button"
              class="cursor-pointer rounded border border-border px-2 py-1"
              :class="buttonVariant === v ? 'bg-primary/15 text-primary border-primary/40' : 'text-muted-foreground'"
              @click="buttonVariant = v"
            >
              variant="{{ v }}"
            </button>
            <button
              v-for="s in (['sm', 'default', 'lg'] as const)"
              :key="s"
              type="button"
              class="cursor-pointer rounded border border-border px-2 py-1"
              :class="buttonSize === s ? 'bg-accent/15 text-accent border-accent/40' : 'text-muted-foreground'"
              @click="buttonSize = s"
            >
              size="{{ s }}"
            </button>
          </div>
          <div class="pt-2">
            <Button :variant="buttonVariant" :size="buttonSize">Interactive Button</Button>
          </div>
        </div>
      </template>

      <template v-else-if="props.id === 'input'">
        <div class="max-w-sm space-y-2">
          <Input v-model="demoInput" placeholder="user@garudabase.dev" />
          <p class="text-xs text-muted-foreground">Value: <span class="font-mono text-foreground">{{ demoInput }}</span></p>
        </div>
      </template>

      <template v-else-if="props.id === 'otp-input'">
        <div class="space-y-3">
          <OtpInput v-model="demoOtp" :length="6" />
          <p class="text-xs text-muted-foreground">Entered TOTP: <span class="font-mono font-semibold text-accent">{{ demoOtp }}</span></p>
        </div>
      </template>

      <template v-else-if="props.id === 'select'">
        <div class="max-w-xs space-y-2">
          <Select
            v-model="demoSelect"
            :options="[
              { label: 'Local Filesystem (var/storage)', value: 'local' },
              { label: 'S3 / Cloudflare R2', value: 's3' },
            ]"
          />
          <p class="text-xs text-muted-foreground">Driver: <span class="font-mono text-foreground">{{ demoSelect }}</span></p>
        </div>
      </template>

      <template v-else-if="props.id === 'switch'">
        <div class="space-y-3">
          <Switch v-model="demoSwitch" label="Enforce 2-Step TOTP MFA" />
          <p class="text-xs text-muted-foreground">State: <span class="font-mono text-foreground">{{ demoSwitch }}</span></p>
        </div>
      </template>

      <template v-else-if="props.id === 'tabs'">
        <Tabs
          v-model="demoTab"
          :items="[
            { value: 'overview', label: 'Overview' },
            { value: 'security', label: 'Security' },
            { value: 'audit', label: 'Audit Trail' },
          ]"
        >
          <div class="rounded-lg border border-border bg-secondary/40 p-4 text-xs text-muted-foreground">
            Active tab panel: <span class="font-mono font-semibold text-foreground">{{ demoTab }}</span>
          </div>
        </Tabs>
      </template>

      <template v-else-if="props.id === 'badge'">
        <div class="flex flex-wrap gap-2">
          <Badge variant="default">ROLE_SUPER_ADMIN</Badge>
          <Badge variant="gold">Garuda Gold</Badge>
          <Badge variant="success">Active</Badge>
          <Badge variant="warning">MFA Pending</Badge>
          <Badge variant="secondary">users:read</Badge>
          <Badge variant="destructive">Revoked</Badge>
        </div>
      </template>

      <template v-else-if="props.id === 'alert'">
        <div class="space-y-2.5">
          <Alert variant="default">Standard operational notice.</Alert>
          <Alert variant="success">Zero-Trust BFF HttpOnly session active.</Alert>
          <Alert variant="warning">Refresh token rotation enabled.</Alert>
          <Alert variant="destructive">Invalid MFA verification code.</Alert>
        </div>
      </template>

      <template v-else-if="props.id === 'toast'">
        <div class="space-y-3 max-w-md">
          <Toast
            v-model:open="toastOpen"
            variant="gold"
            title="RBAC Policy Updated"
            description="ROLE_AUDITOR permissions synced to Redis cache."
          />
          <Button v-if="!toastOpen" size="sm" variant="outline" @click="toastOpen = true">Show Toast Again</Button>
        </div>
      </template>

      <template v-else-if="props.id === 'card'">
        <Card class="max-w-md p-5 space-y-1.5">
          <h3 class="text-sm font-semibold">Security Posture</h3>
          <p class="text-xs text-muted-foreground">Argon2id + RS256 + XChaCha20-Poly1305</p>
        </Card>
      </template>

      <template v-else-if="props.id === 'avatar'">
        <div class="flex items-center gap-4">
          <Avatar fallback="SP" status="online" size="lg" />
          <Avatar fallback="AD" status="warning" />
          <Avatar fallback="US" status="offline" size="sm" />
        </div>
      </template>

      <template v-else-if="props.id === 'table'">
        <Table
          :columns="[
            { key: 'email', label: 'User' },
            { key: 'role', label: 'Role' },
            { key: 'status', label: 'Status' },
          ]"
          :rows="[
            { email: 'admin@garudabase.dev', role: 'ROLE_SUPER_ADMIN', status: 'Active' },
            { email: 'auditor@garudabase.dev', role: 'ROLE_AUDITOR', status: 'MFA Pending' },
          ]"
        />
      </template>

      <template v-else-if="props.id === 'dialog'">
        <div>
          <Button @click="dialogOpen = true">Open Accessible Dialog</Button>
          <Dialog
            v-model:open="dialogOpen"
            title="Revoke Session"
            description="This immediately invalidates the refresh token."
          >
            <div class="flex justify-end gap-2">
              <Button variant="outline" size="sm" @click="dialogOpen = false">Cancel</Button>
              <Button variant="destructive" size="sm" @click="dialogOpen = false">Revoke</Button>
            </div>
          </Dialog>
        </div>
      </template>

      <template v-else-if="props.id === 'skeleton'">
        <div class="space-y-2.5">
          <Skeleton class="h-5 w-48" />
          <Skeleton class="h-4 w-72" />
          <Skeleton class="h-4 w-56" />
        </div>
      </template>

      <template v-else-if="props.id === 'logo'">
        <div class="flex flex-wrap items-center gap-6">
          <div class="flex items-center gap-3">
            <Logo class="h-8" />
            <span class="text-xl font-bold tracking-tight">GarudaBase</span>
          </div>
          <Logo class="h-5 opacity-80" />
        </div>
      </template>

      <template v-else-if="props.id === 'chart'">
        <Chart
          type="bar"
          :labels="['Mon', 'Tue', 'Wed', 'Thu', 'Fri']"
          :datasets="[
            { label: 'Tickets Opened', data: [24, 31, 18, 42, 35], backgroundColor: '#DC2626' },
            { label: 'Resolved SLA', data: [21, 29, 17, 39, 34], backgroundColor: '#D97706' },
          ]"
          :height="240"
        />
      </template>

      <template v-else-if="props.id === 'lucide-icons'">
        <div class="grid grid-cols-4 sm:grid-cols-8 gap-3">
          <div class="flex flex-col items-center gap-1.5 rounded-lg border border-border bg-background/60 p-3">
            <LayoutDashboard class="h-5 w-5 text-primary" />
            <span class="text-[10px] text-muted-foreground">Dashboard</span>
          </div>
          <div class="flex flex-col items-center gap-1.5 rounded-lg border border-border bg-background/60 p-3">
            <Ticket class="h-5 w-5 text-accent" />
            <span class="text-[10px] text-muted-foreground">Ticket</span>
          </div>
          <div class="flex flex-col items-center gap-1.5 rounded-lg border border-border bg-background/60 p-3">
            <User class="h-5 w-5" />
            <span class="text-[10px] text-muted-foreground">User</span>
          </div>
          <div class="flex flex-col items-center gap-1.5 rounded-lg border border-border bg-background/60 p-3">
            <ShieldCheck class="h-5 w-5 text-emerald-500" />
            <span class="text-[10px] text-muted-foreground">Shield</span>
          </div>
          <div class="flex flex-col items-center gap-1.5 rounded-lg border border-border bg-background/60 p-3">
            <KeyRound class="h-5 w-5" />
            <span class="text-[10px] text-muted-foreground">Key</span>
          </div>
          <div class="flex flex-col items-center gap-1.5 rounded-lg border border-border bg-background/60 p-3">
            <Lock class="h-5 w-5" />
            <span class="text-[10px] text-muted-foreground">Lock</span>
          </div>
          <div class="flex flex-col items-center gap-1.5 rounded-lg border border-border bg-background/60 p-3">
            <Bell class="h-5 w-5" />
            <span class="text-[10px] text-muted-foreground">Bell</span>
          </div>
          <div class="flex flex-col items-center gap-1.5 rounded-lg border border-border bg-background/60 p-3">
            <Activity class="h-5 w-5 text-primary" />
            <span class="text-[10px] text-muted-foreground">Activity</span>
          </div>
        </div>
      </template>
    </Card>

    <pre
      v-else
      class="overflow-x-auto rounded-xl border border-border bg-card p-5 font-mono text-xs leading-relaxed text-foreground"
    ><code>{{ props.exampleCode }}</code></pre>
  </div>
</template>
