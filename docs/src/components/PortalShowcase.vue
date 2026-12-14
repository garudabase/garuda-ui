<script setup lang="ts">
import { ref } from 'vue';
import { Activity, KeyRound, ShieldAlert, Users } from '@lucide/vue';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Dialog,
  Input,
  Logo,
  Select,
  Switch,
  Table,
  Tabs,
  Toast,
} from '@garudabase/ui';

const activeSection = ref('overview');
const searchUser = ref('');
const roleFilter = ref('all');
const mfaStrict = ref(true);
const toastOpen = ref(false);
const toastTitle = ref('Policy synced');
const revokeOpen = ref(false);

const auditRows = [
  { time: '12:38:10', actor: 'admin@garudabase.dev', event: 'admin.user.reset_mfa', outcome: 'success', ip: '103.14.22.10' },
  { time: '12:35:42', actor: 'auditor@garudabase.dev', event: 'auth.login.success', outcome: 'success', ip: '103.14.22.18' },
  { time: '12:31:04', actor: 'unknown', event: 'auth.refresh.reuse_detected', outcome: 'revoked', ip: '45.82.19.4' },
];
</script>

<template>
  <Card class="overflow-hidden border-border shadow-xl">
    <div class="grid min-h-[540px] md:grid-cols-[220px_1fr]">
      <!-- Mock AppShell Sidebar -->
      <aside class="flex flex-col justify-between border-b border-border bg-secondary/30 p-4 md:border-r md:border-b-0">
        <div class="space-y-5">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <Logo class="h-5" />
              <span class="text-sm font-bold">GarudaBase</span>
            </div>
            <Badge variant="gold" class="text-[10px]">PRO</Badge>
          </div>

          <nav class="space-y-1">
            <button
              v-for="item in [
                { id: 'overview', label: 'Security Overview' },
                { id: 'users', label: 'Users & RBAC' },
                { id: 'audit', label: 'Audit Logs' },
              ]"
              :key="item.id"
              type="button"
              class="flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors"
              :class="activeSection === item.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'"
              @click="activeSection = item.id"
            >
              {{ item.label }}
            </button>
          </nav>
        </div>

        <div class="flex items-center gap-2.5 border-t border-border pt-4">
          <Avatar fallback="SP" size="sm" status="online" />
          <div class="min-w-0">
            <div class="truncate text-xs font-semibold">Supardi</div>
            <div class="truncate text-[10px] text-muted-foreground">ROLE_SUPER_ADMIN</div>
          </div>
        </div>
      </aside>

      <!-- Main Portal Area -->
      <div class="p-6 space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div>
            <h2 class="text-lg font-bold">Enterprise Security Console</h2>
            <p class="text-xs text-muted-foreground">Interactive live composition of all 15 Garuda UI components.</p>
          </div>
          <div class="flex items-center gap-2">
            <Button variant="outline" size="sm" @click="revokeOpen = true">Revoke Sessions</Button>
            <Button variant="gold" size="sm" @click="toastTitle = 'Zero-Trust Audit Exported'; toastOpen = true">Export Audit</Button>
          </div>
        </div>

        <Toast
          v-model:open="toastOpen"
          variant="gold"
          :title="toastTitle"
          description="Action executed cleanly with X-Request-Id trace propagation."
        />

        <!-- KPI Cards -->
        <div class="grid gap-3 sm:grid-cols-4">
          <Card class="p-4 space-y-1">
            <div class="flex items-center justify-between text-xs text-muted-foreground">
              <span>Active Sessions</span>
              <Activity class="h-3.5 w-3.5 text-primary" />
            </div>
            <div class="text-2xl font-extrabold">128</div>
          </Card>
          <Card class="p-4 space-y-1">
            <div class="flex items-center justify-between text-xs text-muted-foreground">
              <span>MFA Coverage</span>
              <KeyRound class="h-3.5 w-3.5 text-accent" />
            </div>
            <div class="text-2xl font-extrabold text-accent">98.4%</div>
          </Card>
          <Card class="p-4 space-y-1">
            <div class="flex items-center justify-between text-xs text-muted-foreground">
              <span>RBAC Users</span>
              <Users class="h-3.5 w-3.5 text-primary" />
            </div>
            <div class="text-2xl font-extrabold">42</div>
          </Card>
          <Card class="p-4 space-y-1">
            <div class="flex items-center justify-between text-xs text-muted-foreground">
              <span>Reuse Blocked</span>
              <ShieldAlert class="h-3.5 w-3.5 text-primary" />
            </div>
            <div class="text-2xl font-extrabold text-primary">3</div>
          </Card>
        </div>

        <Tabs
          v-model="activeSection"
          :items="[
            { value: 'overview', label: 'Overview' },
            { value: 'users', label: 'Users & RBAC' },
            { value: 'audit', label: 'Audit Logs' },
          ]"
        >
          <div v-if="activeSection === 'overview'" class="space-y-4">
            <Alert variant="success">
              PostgreSQL 16 + Redis 7 session store healthy. RS256 rotation &amp; XChaCha20-Poly1305 active.
            </Alert>
            <div class="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-secondary/20 p-4">
              <Switch v-model="mfaStrict" label="Require 2-Step TOTP MFA for privileged roles" />
              <Badge :variant="mfaStrict ? 'success' : 'warning'">
                {{ mfaStrict ? 'ISO 27001 Compliant' : 'Policy Relaxed' }}
              </Badge>
            </div>
          </div>

          <div v-else-if="activeSection === 'users'" class="space-y-3">
            <div class="flex flex-wrap gap-3">
              <Input v-model="searchUser" placeholder="Filter by email..." class="max-w-xs" />
              <Select
                v-model="roleFilter"
                class="max-w-[180px]"
                :options="[
                  { label: 'All Roles', value: 'all' },
                  { label: 'ROLE_SUPER_ADMIN', value: 'ROLE_SUPER_ADMIN' },
                  { label: 'ROLE_USER', value: 'ROLE_USER' },
                ]"
              />
            </div>
            <Table
              :columns="[
                { key: 'email', label: 'Account' },
                { key: 'role', label: 'Role' },
                { key: 'mfa', label: 'MFA' },
              ]"
              :rows="[
                { email: 'admin@garudabase.dev', role: 'ROLE_SUPER_ADMIN', mfa: 'Verified' },
                { email: 'member@garudabase.dev', role: 'ROLE_USER', mfa: 'Pending' },
              ]"
            >
              <template #cell-role="{ value }">
                <Badge :variant="value === 'ROLE_SUPER_ADMIN' ? 'default' : 'gold'">{{ value }}</Badge>
              </template>
            </Table>
          </div>

          <div v-else>
            <Table
              :columns="[
                { key: 'time', label: 'Time' },
                { key: 'actor', label: 'Actor' },
                { key: 'event', label: 'Event' },
                { key: 'outcome', label: 'Outcome' },
              ]"
              :rows="auditRows"
            >
              <template #cell-outcome="{ value }">
                <Badge :variant="value === 'success' ? 'success' : 'destructive'">{{ value }}</Badge>
              </template>
            </Table>
          </div>
        </Tabs>
      </div>
    </div>

    <Dialog
      v-model:open="revokeOpen"
      title="Logout Everywhere"
      description="Revoke all active JWT refresh sessions across devices?"
    >
      <div class="flex justify-end gap-2">
        <Button variant="outline" size="sm" @click="revokeOpen = false">Cancel</Button>
        <Button
          variant="destructive"
          size="sm"
          @click="revokeOpen = false; toastTitle = 'All sessions revoked'; toastOpen = true"
        >
          Revoke All
        </Button>
      </div>
    </Dialog>
  </Card>
</template>
