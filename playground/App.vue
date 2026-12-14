<script setup lang="ts">
import { ref } from 'vue';
import { Sun, Moon } from '@lucide/vue';
import { Alert, Badge, Button, Card, Dialog, Input, Logo, Skeleton } from '../src';

const isDark = ref(true);
const sampleInput = ref('admin@garudabase.dev');
const dialogOpen = ref(false);

function toggleTheme() {
  isDark.value = !isDark.value;
  document.documentElement.classList.toggle('dark', isDark.value);
}
</script>

<template>
  <div class="mx-auto max-w-4xl space-y-6 px-4 py-10">
    <header class="flex items-center justify-between border-b border-border pb-5">
      <div class="flex items-center gap-3">
        <div class="flex h-9 w-11 items-center justify-center rounded-lg bg-secondary/70 px-1.5 border border-border">
          <Logo class="h-5" />
        </div>
        <div>
          <h1 class="text-xl font-bold tracking-tight">Garuda UI</h1>
          <p class="text-xs text-muted-foreground">Enterprise Design Tokens & Reka UI Primitives</p>
        </div>
      </div>
      <Button variant="outline" size="sm" @click="toggleTheme">
        <Sun v-if="isDark" class="h-4 w-4" />
        <Moon v-else class="h-4 w-4" />
        {{ isDark ? 'Light Mode' : 'Dark Mode' }}
      </Button>
    </header>

    <Card class="space-y-4 p-6">
      <h2 class="text-base font-semibold">Buttons & Badges</h2>
      <div class="flex flex-wrap gap-2">
        <Button>Primary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button size="sm" @click="dialogOpen = true">Open Dialog</Button>
      </div>
      <div class="flex flex-wrap gap-2">
        <Badge variant="default">ROLE_SUPER_ADMIN</Badge>
        <Badge variant="success">Active</Badge>
        <Badge variant="warning">MFA Pending</Badge>
        <Badge variant="secondary">users:read</Badge>
        <Badge variant="destructive">Revoked</Badge>
      </div>
    </Card>

    <Card class="space-y-3 p-6">
      <h2 class="text-base font-semibold">Alerts & Inputs</h2>
      <Alert variant="success">Zero-Trust BFF HttpOnly session active.</Alert>
      <Alert variant="warning">Refresh token rotation enabled.</Alert>
      <Alert variant="destructive">Invalid MFA verification code.</Alert>
      <Input v-model="sampleInput" placeholder="user@garudabase.dev" />
      <Skeleton class="h-4 w-48" />
    </Card>

    <Dialog
      v-model:open="dialogOpen"
      title="Confirm Action"
      description="Accessible Reka UI modal rendered with Garuda UI tokens."
    >
      <div class="flex justify-end gap-2">
        <Button variant="outline" size="sm" @click="dialogOpen = false">Cancel</Button>
        <Button size="sm" @click="dialogOpen = false">Confirm</Button>
      </div>
    </Dialog>
  </div>
</template>
