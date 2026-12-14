export interface PropSpec {
  name: string;
  type: string;
  default: string;
  description: string;
}

export interface ComponentDoc {
  id: 'button' | 'input' | 'badge' | 'alert' | 'card' | 'dialog' | 'skeleton' | 'logo';
  name: string;
  category: 'Primitives' | 'Feedback' | 'Overlay' | 'Brand';
  description: string;
  importCode: string;
  exampleCode: string;
  props: PropSpec[];
}

export const COMPONENT_DOCS: ComponentDoc[] = [
  {
    id: 'button',
    name: 'Button',
    category: 'Primitives',
    description: 'Accessible action trigger built on Reka UI Primitive with semantic variants and sizes.',
    importCode: "import { Button } from '@garudabase/ui';",
    exampleCode: `<template>
  <div class="flex flex-wrap gap-2">
    <Button>Primary</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="destructive" size="sm">Revoke</Button>
  </div>
</template>`,
    props: [
      { name: 'variant', type: "'default' | 'destructive' | 'outline' | 'ghost'", default: "'default'", description: 'Visual style of the button.' },
      { name: 'size', type: "'default' | 'sm' | 'lg'", default: "'default'", description: 'Height and horizontal padding.' },
      { name: 'as', type: 'string | Component', default: "'button'", description: 'Underlying HTML tag or component (Reka Primitive).' },
      { name: 'asChild', type: 'boolean', default: 'false', description: 'Merge props onto immediate child element.' },
    ],
  },
  {
    id: 'input',
    name: 'Input',
    category: 'Primitives',
    description: 'Styled form input supporting v-model two-way binding and accessible focus rings.',
    importCode: "import { Input } from '@garudabase/ui';",
    exampleCode: `<script setup lang="ts">
import { ref } from 'vue';
import { Input } from '@garudabase/ui';

const email = ref('admin@garudabase.dev');
</script>

<template>
  <Input v-model="email" type="email" placeholder="user@garudabase.dev" />
</template>`,
    props: [
      { name: 'modelValue', type: 'string', default: 'undefined', description: 'Bound input value via v-model.' },
      { name: 'class', type: 'string', default: 'undefined', description: 'Additional Tailwind classes merged via cn().' },
    ],
  },
  {
    id: 'badge',
    name: 'Badge',
    category: 'Primitives',
    description: 'Compact status pill ideal for RBAC roles, MFA status, and permission tags.',
    importCode: "import { Badge } from '@garudabase/ui';",
    exampleCode: `<template>
  <div class="flex flex-wrap gap-2">
    <Badge variant="default">ROLE_SUPER_ADMIN</Badge>
    <Badge variant="success">Active</Badge>
    <Badge variant="warning">MFA Pending</Badge>
    <Badge variant="secondary">users:read</Badge>
    <Badge variant="destructive">Revoked</Badge>
  </div>
</template>`,
    props: [
      { name: 'variant', type: "'default' | 'secondary' | 'destructive' | 'success' | 'warning'", default: "'secondary'", description: 'Semantic color variant.' },
      { name: 'class', type: 'string', default: 'undefined', description: 'Additional Tailwind classes.' },
    ],
  },
  {
    id: 'alert',
    name: 'Alert',
    category: 'Feedback',
    description: 'Accessible status banner with role="alert" for Problem Details errors and security notices.',
    importCode: "import { Alert } from '@garudabase/ui';",
    exampleCode: `<template>
  <div class="space-y-2">
    <Alert variant="success">Zero-Trust BFF HttpOnly session active.</Alert>
    <Alert variant="warning">Refresh token rotation enabled.</Alert>
    <Alert variant="destructive">Invalid MFA verification code.</Alert>
  </div>
</template>`,
    props: [
      { name: 'variant', type: "'default' | 'destructive' | 'success' | 'warning'", default: "'default'", description: 'Alert severity style.' },
      { name: 'class', type: 'string', default: 'undefined', description: 'Additional Tailwind classes.' },
    ],
  },
  {
    id: 'card',
    name: 'Card',
    category: 'Primitives',
    description: 'Elevated surface container with border and subtle shadow using semantic card tokens.',
    importCode: "import { Card } from '@garudabase/ui';",
    exampleCode: `<template>
  <Card class="p-6 space-y-2">
    <h3 class="font-semibold">Security Posture</h3>
    <p class="text-sm text-muted-foreground">Argon2id + RS256 + XChaCha20-Poly1305</p>
  </Card>
</template>`,
    props: [
      { name: 'class', type: 'string', default: 'undefined', description: 'Padding, width, or layout overrides.' },
    ],
  },
  {
    id: 'dialog',
    name: 'Dialog',
    category: 'Overlay',
    description: 'Focus-trapped, Escape-dismissible modal dialog powered by Reka UI Dialog primitives.',
    importCode: "import { Dialog, Button } from '@garudabase/ui';",
    exampleCode: `<script setup lang="ts">
import { ref } from 'vue';
import { Dialog, Button } from '@garudabase/ui';

const open = ref(false);
</script>

<template>
  <Button @click="open = true">Open Dialog</Button>
  <Dialog v-model:open="open" title="Revoke Session" description="This immediately invalidates the refresh token.">
    <div class="flex justify-end gap-2">
      <Button variant="outline" size="sm" @click="open = false">Cancel</Button>
      <Button variant="destructive" size="sm" @click="open = false">Revoke</Button>
    </div>
  </Dialog>
</template>`,
    props: [
      { name: 'open', type: 'boolean', default: 'false', description: 'Controls dialog visibility (supports v-model:open).' },
      { name: 'title', type: 'string', default: 'required', description: 'Accessible dialog heading.' },
      { name: 'description', type: 'string', default: 'undefined', description: 'Optional subtitle below title.' },
    ],
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    category: 'Feedback',
    description: 'Animated loading placeholder while async API/BFF data is hydrating.',
    importCode: "import { Skeleton } from '@garudabase/ui';",
    exampleCode: `<template>
  <div class="space-y-2">
    <Skeleton class="h-5 w-48" />
    <Skeleton class="h-4 w-72" />
  </div>
</template>`,
    props: [
      { name: 'class', type: 'string', default: 'undefined', description: 'Dimensions and shape classes (e.g. h-4 w-48).' },
    ],
  },
  {
    id: 'logo',
    name: 'Logo',
    category: 'Brand',
    description: 'Official GarudaBase Dev Brackets Winged Core SVG mark with adaptive currentColor center diamond.',
    importCode: "import { Logo } from '@garudabase/ui';",
    exampleCode: `<template>
  <div class="flex items-center gap-3">
    <Logo class="h-7" />
    <span class="text-lg font-bold tracking-tight">GarudaBase</span>
  </div>
</template>`,
    props: [
      { name: 'class', type: 'string', default: "'h-6 w-auto text-foreground'", description: 'Size and text-color classes for the center core.' },
    ],
  },
];
