<script setup lang="ts">
import { ref } from 'vue';
import { ShieldCheck } from '@lucide/vue';
import { Alert, Badge, Button, Card, Dialog, Input, Logo } from '@garudabase/ui';

const heroEmail = ref('admin@garudabase.dev');
const dialogOpen = ref(false);
</script>

<template>
  <Card class="overflow-hidden border-border/80 shadow-lg">
    <div class="flex items-center justify-between border-b border-border bg-secondary/40 px-4 py-2.5">
      <div class="flex items-center gap-2">
        <Logo class="h-4" />
        <span class="text-xs font-semibold">Security Console Preview</span>
      </div>
      <Badge variant="success">BFF Active</Badge>
    </div>

    <div class="space-y-4 p-5">
      <Alert variant="success">
        <ShieldCheck class="mt-0.5 h-4 w-4 shrink-0" />
        <span>HttpOnly cookie session &amp; RS256 rotation verified.</span>
      </Alert>

      <div class="space-y-2">
        <label class="text-xs font-medium text-muted-foreground">Admin Identifier</label>
        <Input v-model="heroEmail" type="email" />
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <Badge variant="default">ROLE_SUPER_ADMIN</Badge>
        <Badge variant="secondary">users:write</Badge>
        <Badge variant="warning">TOTP Enforced</Badge>
      </div>

      <div class="flex items-center justify-between border-t border-border pt-4">
        <a href="/components/dialog" class="inline-flex h-8 items-center rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-secondary">
          Inspect Dialog
        </a>
        <Button size="sm" @click="dialogOpen = true">Test Modal</Button>
      </div>
    </div>
  </Card>

  <Dialog
    v-model:open="dialogOpen"
    title="Confirm Action"
    description="Accessible Reka UI modal rendered with Garuda UI semantic tokens."
  >
    <div class="flex justify-end gap-2">
      <Button variant="outline" size="sm" @click="dialogOpen = false">Cancel</Button>
      <Button size="sm" @click="dialogOpen = false">Confirm</Button>
    </div>
  </Dialog>
</template>
