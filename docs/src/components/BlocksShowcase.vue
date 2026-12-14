<script setup lang="ts">
import { ref } from 'vue';
import { Check, Code2, Copy, Eye, ShieldCheck } from '@lucide/vue';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Dialog,
  Input,
  Logo,
  OtpInput,
  Select,
  Switch,
  Table,
  Tabs,
  Toast,
} from '@garudabase/ui';

type BlockId = 'mfa-login' | 'rbac-users' | 'session-audit' | 'profile-security';

const activeMode = ref<Record<BlockId, 'preview' | 'code'>>({
  'mfa-login': 'preview',
  'rbac-users': 'preview',
  'session-audit': 'preview',
  'profile-security': 'preview',
});
const copiedId = ref('');

// Interactive block states
const loginStep = ref<'credentials' | 'mfa'>('credentials');
const loginEmail = ref('admin@garudabase.dev');
const loginOtp = ref('482910');

const resetModalOpen = ref(false);
const selectedUser = ref('auditor@garudabase.dev');
const toastOpen = ref(false);

const mfaEnforced = ref(true);
const storageDriver = ref('s3');
const settingsTab = ref('profile');

const userRows = [
  { user: 'admin@garudabase.dev', role: 'ROLE_SUPER_ADMIN', mfa: 'Enabled', status: 'Active' },
  { user: 'auditor@garudabase.dev', role: 'ROLE_ADMIN', mfa: 'Pending', status: 'Active' },
  { user: 'member@garudabase.dev', role: 'ROLE_USER', mfa: 'Disabled', status: 'Active' },
];

const BLOCK_CODES: Record<BlockId, string> = {
  'mfa-login': `<Card class="max-w-md p-6 space-y-4">
  <div class="flex items-center gap-3"><Logo class="h-6" /><h2 class="font-bold">Sign In</h2></div>
  <Input v-model="email" type="email" placeholder="admin@garudabase.dev" />
  <OtpInput v-model="otp" :length="6" />
  <Button class="w-full">Verify & Sign In</Button>
</Card>`,
  'rbac-users': `<Table
  :columns="[{ key: 'user', label: 'User' }, { key: 'role', label: 'Role' }, { key: 'mfa', label: 'MFA' }]"
  :rows="users"
/>`,
  'session-audit': `<Card class="p-5 space-y-3">
  <div class="flex items-center justify-between">
    <div><div class="font-semibold">Chrome · Linux</div><div class="text-xs text-muted-foreground">103.14.22.10 · Active now</div></div>
    <Button variant="destructive" size="sm">Revoke</Button>
  </div>
</Card>`,
  'profile-security': `<Tabs v-model="tab" :items="[{ value: 'profile', label: 'Profile' }, { value: 'security', label: 'Security' }]">
  <Switch v-model="mfaEnforced" label="Require 2-Step TOTP MFA" />
  <Select v-model="storageDriver" :options="[{ label: 'S3 / R2', value: 's3' }, { label: 'Local', value: 'local' }]" />
</Tabs>`,
};

async function copyCode(id: BlockId) {
  await navigator.clipboard?.writeText(BLOCK_CODES[id]).catch(() => {});
  copiedId.value = id;
  setTimeout(() => {
    if (copiedId.value === id) copiedId.value = '';
  }, 1500);
}
</script>

<template>
  <div class="space-y-10">
    <!-- Block 1: 2-Step MFA Login -->
    <section class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-lg font-bold">01 · Two-Step MFA Login Block</h2>
          <p class="text-xs text-muted-foreground">Conditional TOTP challenge flow matching GarudaBase AuthController.</p>
        </div>
        <div class="flex items-center gap-2">
          <Button size="sm" :variant="activeMode['mfa-login'] === 'preview' ? 'default' : 'outline'" @click="activeMode['mfa-login'] = 'preview'">
            <Eye class="h-3.5 w-3.5" /> Preview
          </Button>
          <Button size="sm" :variant="activeMode['mfa-login'] === 'code' ? 'default' : 'outline'" @click="activeMode['mfa-login'] = 'code'">
            <Code2 class="h-3.5 w-3.5" /> Code
          </Button>
          <Button size="sm" variant="outline" @click="copyCode('mfa-login')">
            <Check v-if="copiedId === 'mfa-login'" class="h-3.5 w-3.5 text-emerald-500" />
            <Copy v-else class="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <Card v-if="activeMode['mfa-login'] === 'preview'" class="p-6 flex justify-center bg-secondary/20">
        <Card class="w-full max-w-md p-6 space-y-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <Logo class="h-5" />
              <span class="text-sm font-bold">GarudaBase Portal</span>
            </div>
            <Badge variant="gold">Zero-Trust BFF</Badge>
          </div>

          <template v-if="loginStep === 'credentials'">
            <div class="space-y-2">
              <label class="text-xs font-medium">Email Address</label>
              <Input v-model="loginEmail" type="email" />
            </div>
            <div class="space-y-2">
              <label class="text-xs font-medium">Password</label>
              <Input model-value="••••••••••••" type="password" />
            </div>
            <Button class="w-full" @click="loginStep = 'mfa'">Sign In →</Button>
          </template>

          <template v-else>
            <Alert variant="warning">Enter your 6-digit authenticator code.</Alert>
            <OtpInput v-model="loginOtp" :length="6" />
            <div class="flex gap-2">
              <Button variant="outline" class="flex-1" @click="loginStep = 'credentials'">Back</Button>
              <Button variant="gold" class="flex-1" @click="loginStep = 'credentials'">Verify &amp; Enter</Button>
            </div>
          </template>
        </Card>
      </Card>
      <pre v-else class="overflow-x-auto rounded-xl border border-border bg-card p-5 font-mono text-xs"><code>{{ BLOCK_CODES['mfa-login'] }}</code></pre>
    </section>

    <!-- Block 2: RBAC Users Table -->
    <section class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-lg font-bold">02 · RBAC User Management Block</h2>
          <p class="text-xs text-muted-foreground">Table + Avatar + Role Badges + Admin Reset MFA confirmation Dialog.</p>
        </div>
        <div class="flex items-center gap-2">
          <Button size="sm" :variant="activeMode['rbac-users'] === 'preview' ? 'default' : 'outline'" @click="activeMode['rbac-users'] = 'preview'">
            <Eye class="h-3.5 w-3.5" /> Preview
          </Button>
          <Button size="sm" :variant="activeMode['rbac-users'] === 'code' ? 'default' : 'outline'" @click="activeMode['rbac-users'] = 'code'">
            <Code2 class="h-3.5 w-3.5" /> Code
          </Button>
          <Button size="sm" variant="outline" @click="copyCode('rbac-users')">
            <Check v-if="copiedId === 'rbac-users'" class="h-3.5 w-3.5 text-emerald-500" />
            <Copy v-else class="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div v-if="activeMode['rbac-users'] === 'preview'">
        <Table
          :columns="[
            { key: 'user', label: 'User' },
            { key: 'role', label: 'Role' },
            { key: 'mfa', label: 'MFA' },
            { key: 'actions', label: 'Actions' },
          ]"
          :rows="userRows"
        >
          <template #cell-user="{ value }">
            <div class="flex items-center gap-2.5">
              <Avatar :fallback="String(value).slice(0, 2)" size="sm" status="online" />
              <span class="font-medium">{{ value }}</span>
            </div>
          </template>
          <template #cell-role="{ value }">
            <Badge :variant="value === 'ROLE_SUPER_ADMIN' ? 'default' : 'gold'">{{ value }}</Badge>
          </template>
          <template #cell-mfa="{ value }">
            <Badge :variant="value === 'Enabled' ? 'success' : 'warning'">{{ value }}</Badge>
          </template>
          <template #cell-actions="{ row }">
            <Button size="sm" variant="outline" @click="selectedUser = String(row.user); resetModalOpen = true">
              Reset MFA
            </Button>
          </template>
        </Table>
      </div>
      <pre v-else class="overflow-x-auto rounded-xl border border-border bg-card p-5 font-mono text-xs"><code>{{ BLOCK_CODES['rbac-users'] }}</code></pre>
    </section>

    <!-- Block 3: Session & Toast Block -->
    <section class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-lg font-bold">03 · Active Sessions &amp; Revocation Block</h2>
          <p class="text-xs text-muted-foreground">Session metadata card with instant Redis revocation trigger and Toast feedback.</p>
        </div>
        <div class="flex items-center gap-2">
          <Button size="sm" :variant="activeMode['session-audit'] === 'preview' ? 'default' : 'outline'" @click="activeMode['session-audit'] = 'preview'">
            <Eye class="h-3.5 w-3.5" /> Preview
          </Button>
          <Button size="sm" :variant="activeMode['session-audit'] === 'code' ? 'default' : 'outline'" @click="activeMode['session-audit'] = 'code'">
            <Code2 class="h-3.5 w-3.5" /> Code
          </Button>
        </div>
      </div>

      <Card v-if="activeMode['session-audit'] === 'preview'" class="p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <ShieldCheck class="h-5 w-5 text-accent" />
            <div>
              <div class="text-sm font-semibold">Chrome 132 · Linux Desktop</div>
              <div class="font-mono text-xs text-muted-foreground">103.14.22.10 · sid:0190-7000 · Active now</div>
            </div>
          </div>
          <Button variant="destructive" size="sm" @click="toastOpen = true">Revoke Session</Button>
        </div>
        <Toast
          v-model:open="toastOpen"
          variant="gold"
          title="Session Revoked"
          description="Refresh token family invalidated in Redis."
        />
      </Card>
      <pre v-else class="overflow-x-auto rounded-xl border border-border bg-card p-5 font-mono text-xs"><code>{{ BLOCK_CODES['session-audit'] }}</code></pre>
    </section>

    <!-- Block 4: Profile & Storage Settings -->
    <section class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-lg font-bold">04 · Profile &amp; Storage Driver Settings Block</h2>
          <p class="text-xs text-muted-foreground">Tabs + Avatar + Switch + Select for Local vs S3/R2 storage configuration.</p>
        </div>
        <div class="flex items-center gap-2">
          <Button size="sm" :variant="activeMode['profile-security'] === 'preview' ? 'default' : 'outline'" @click="activeMode['profile-security'] = 'preview'">
            <Eye class="h-3.5 w-3.5" /> Preview
          </Button>
          <Button size="sm" :variant="activeMode['profile-security'] === 'code' ? 'default' : 'outline'" @click="activeMode['profile-security'] = 'code'">
            <Code2 class="h-3.5 w-3.5" /> Code
          </Button>
        </div>
      </div>

      <Card v-if="activeMode['profile-security'] === 'preview'" class="p-6">
        <Tabs
          v-model="settingsTab"
          :items="[
            { value: 'profile', label: 'Profile & Storage' },
            { value: 'security', label: 'MFA Policy' },
          ]"
        >
          <div v-if="settingsTab === 'profile'" class="grid gap-4 sm:grid-cols-2">
            <div class="flex items-center gap-3">
              <Avatar fallback="SP" size="lg" status="online" />
              <div>
                <div class="text-sm font-semibold">Supardi</div>
                <div class="text-xs text-muted-foreground">supardi@garudabase.dev</div>
              </div>
            </div>
            <div class="space-y-1.5">
              <label class="text-xs font-medium">Avatar Storage Driver</label>
              <Select
                v-model="storageDriver"
                :options="[
                  { label: 'Local Filesystem (var/storage)', value: 'local' },
                  { label: 'S3 / Cloudflare R2', value: 's3' },
                ]"
              />
            </div>
          </div>
          <div v-else class="space-y-3">
            <Switch v-model="mfaEnforced" label="Enforce 2-Step TOTP MFA for all admins" />
            <Button variant="gold" size="sm">Save Security Policy</Button>
          </div>
        </Tabs>
      </Card>
      <pre v-else class="overflow-x-auto rounded-xl border border-border bg-card p-5 font-mono text-xs"><code>{{ BLOCK_CODES['profile-security'] }}</code></pre>
    </section>

    <Dialog
      v-model:open="resetModalOpen"
      title="Reset User MFA"
      :description="`Disable TOTP MFA and revoke all active sessions for ${selectedUser}?`"
    >
      <div class="flex justify-end gap-2">
        <Button variant="outline" size="sm" @click="resetModalOpen = false">Cancel</Button>
        <Button variant="destructive" size="sm" @click="resetModalOpen = false; toastOpen = true">Confirm Reset</Button>
      </div>
    </Dialog>
  </div>
</template>
