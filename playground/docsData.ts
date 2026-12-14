export interface PropSpec {
  name: string;
  type: string;
  default: string;
  description: string;
}

export interface ComponentDoc {
  id:
    | 'button'
    | 'input'
    | 'otp-input'
    | 'select'
    | 'switch'
    | 'tabs'
    | 'badge'
    | 'alert'
    | 'toast'
    | 'card'
    | 'avatar'
    | 'table'
    | 'dialog'
    | 'skeleton'
    | 'logo'
    | 'chart'
    | 'lucide-icons';
  name: string;
  category: 'Primitives' | 'Forms' | 'Feedback' | 'Data Display' | 'Overlay' | 'Brand' | 'Third-Party';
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
    description: 'Accessible action trigger built on Reka UI Primitive with Crimson Primary, Garuda Gold, and Outline variants.',
    importCode: "import { Button } from '@garudabase/ui';",
    exampleCode: `<template>
  <div class="flex flex-wrap gap-2">
    <Button>Primary Crimson</Button>
    <Button variant="gold">Garuda Gold</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="destructive" size="sm">Revoke</Button>
  </div>
</template>`,
    props: [
      { name: 'variant', type: "'default' | 'gold' | 'destructive' | 'outline' | 'ghost'", default: "'default'", description: 'Visual style of the button.' },
      { name: 'size', type: "'default' | 'sm' | 'lg'", default: "'default'", description: 'Height and horizontal padding.' },
      { name: 'as', type: 'string | Component', default: "'button'", description: 'Underlying HTML tag or component (Reka Primitive).' },
      { name: 'asChild', type: 'boolean', default: 'false', description: 'Merge props onto immediate child element.' },
    ],
  },
  {
    id: 'input',
    name: 'Input',
    category: 'Forms',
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
    id: 'otp-input',
    name: 'OtpInput',
    category: 'Forms',
    description: '6-digit TOTP/MFA code input with auto-advance, backspace navigation, and full paste support.',
    importCode: "import { OtpInput } from '@garudabase/ui';",
    exampleCode: `<script setup lang="ts">
import { ref } from 'vue';
import { OtpInput } from '@garudabase/ui';

const code = ref('');
</script>

<template>
  <OtpInput v-model="code" :length="6" @complete="(v) => console.log(v)" />
</template>`,
    props: [
      { name: 'modelValue', type: 'string', default: "''", description: 'Current numeric OTP string.' },
      { name: 'length', type: 'number', default: '6', description: 'Number of digit boxes.' },
    ],
  },
  {
    id: 'select',
    name: 'Select',
    category: 'Forms',
    description: 'Accessible native select styled with Garuda UI border, background, and focus ring tokens.',
    importCode: "import { Select } from '@garudabase/ui';",
    exampleCode: `<script setup lang="ts">
import { ref } from 'vue';
import { Select } from '@garudabase/ui';

const driver = ref('s3');
const options = [
  { label: 'Local Filesystem (var/storage)', value: 'local' },
  { label: 'S3 / Cloudflare R2', value: 's3' },
];
</script>

<template>
  <Select v-model="driver" :options="options" />
</template>`,
    props: [
      { name: 'modelValue', type: 'string', default: 'undefined', description: 'Selected option value.' },
      { name: 'options', type: 'Array<{ label: string; value: string }>', default: 'required', description: 'Selectable options list.' },
      { name: 'placeholder', type: 'string', default: 'undefined', description: 'Optional disabled placeholder item.' },
    ],
  },
  {
    id: 'switch',
    name: 'Switch',
    category: 'Forms',
    description: 'Accessible toggle switch powered by Reka UI Switch primitives.',
    importCode: "import { Switch } from '@garudabase/ui';",
    exampleCode: `<script setup lang="ts">
import { ref } from 'vue';
import { Switch } from '@garudabase/ui';

const mfaRequired = ref(true);
</script>

<template>
  <Switch v-model="mfaRequired" label="Enforce 2-Step TOTP MFA" />
</template>`,
    props: [
      { name: 'modelValue', type: 'boolean', default: 'required', description: 'Checked state via v-model.' },
      { name: 'label', type: 'string', default: 'undefined', description: 'Optional label beside the switch.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables interaction.' },
    ],
  },
  {
    id: 'tabs',
    name: 'Tabs',
    category: 'Primitives',
    description: 'Keyboard-navigable tabbed container powered by Reka UI Tabs primitives.',
    importCode: "import { Tabs } from '@garudabase/ui';",
    exampleCode: `<script setup lang="ts">
import { ref } from 'vue';
import { Tabs } from '@garudabase/ui';

const tab = ref('overview');
</script>

<template>
  <Tabs v-model="tab" :items="[{ value: 'overview', label: 'Overview' }, { value: 'security', label: 'Security' }]">
    <p class="text-sm text-muted-foreground">Active tab: {{ tab }}</p>
  </Tabs>
</template>`,
    props: [
      { name: 'modelValue', type: 'string', default: 'required', description: 'Active tab value.' },
      { name: 'items', type: 'Array<{ value: string; label: string }>', default: 'required', description: 'Tab triggers to render.' },
    ],
  },
  {
    id: 'badge',
    name: 'Badge',
    category: 'Data Display',
    description: 'Compact status pill ideal for RBAC roles, Garuda Gold tiers, MFA status, and permission tags.',
    importCode: "import { Badge } from '@garudabase/ui';",
    exampleCode: `<template>
  <div class="flex flex-wrap gap-2">
    <Badge variant="default">ROLE_SUPER_ADMIN</Badge>
    <Badge variant="gold">Garuda Gold</Badge>
    <Badge variant="success">Active</Badge>
    <Badge variant="warning">MFA Pending</Badge>
    <Badge variant="secondary">users:read</Badge>
    <Badge variant="destructive">Revoked</Badge>
  </div>
</template>`,
    props: [
      { name: 'variant', type: "'default' | 'gold' | 'secondary' | 'destructive' | 'success' | 'warning'", default: "'secondary'", description: 'Semantic color variant.' },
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
    id: 'toast',
    name: 'Toast',
    category: 'Feedback',
    description: 'Dismissible notification card for async action feedback with Gold, Success, and Destructive variants.',
    importCode: "import { Toast } from '@garudabase/ui';",
    exampleCode: `<template>
  <Toast
    variant="gold"
    title="RBAC Policy Updated"
    description="ROLE_AUDITOR permissions synced to Redis cache."
  />
</template>`,
    props: [
      { name: 'open', type: 'boolean', default: 'true', description: 'Controls visibility (supports v-model:open).' },
      { name: 'title', type: 'string', default: 'required', description: 'Toast heading.' },
      { name: 'description', type: 'string', default: 'undefined', description: 'Optional body message.' },
      { name: 'variant', type: "'default' | 'success' | 'gold' | 'destructive'", default: "'default'", description: 'Border accent style.' },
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
    id: 'avatar',
    name: 'Avatar',
    category: 'Data Display',
    description: 'Circular user avatar with image rendering, initials fallback, and live status indicator dot.',
    importCode: "import { Avatar } from '@garudabase/ui';",
    exampleCode: `<template>
  <div class="flex items-center gap-4">
    <Avatar fallback="SP" status="online" size="lg" />
    <Avatar fallback="AD" status="warning" />
    <Avatar fallback="US" status="offline" size="sm" />
  </div>
</template>`,
    props: [
      { name: 'src', type: 'string | null', default: 'null', description: 'Optional avatar image URL.' },
      { name: 'fallback', type: 'string', default: "'GB'", description: '2-char initials fallback.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Avatar dimensions.' },
      { name: 'status', type: "'online' | 'warning' | 'offline'", default: 'undefined', description: 'Optional status indicator dot.' },
    ],
  },
  {
    id: 'table',
    name: 'Table',
    category: 'Data Display',
    description: 'Typed responsive enterprise data table with named cell slots and empty state handling.',
    importCode: "import { Table } from '@garudabase/ui';",
    exampleCode: `<template>
  <Table
    :columns="[{ key: 'email', label: 'User' }, { key: 'role', label: 'Role' }]"
    :rows="[{ email: 'admin@garudabase.dev', role: 'ROLE_SUPER_ADMIN' }]"
  />
</template>`,
    props: [
      { name: 'columns', type: 'Array<{ key: string; label: string }>', default: 'required', description: 'Column definitions.' },
      { name: 'rows', type: 'Array<Record<string, unknown>>', default: 'required', description: 'Row objects.' },
      { name: 'emptyText', type: 'string', default: "'No records found.'", description: 'Empty table message.' },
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
    description: 'Official GarudaBase Merah, Gold, Putih Dev Brackets Winged Core SVG mark.',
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
  {
    id: 'chart',
    name: 'Chart (Chart.js)',
    category: 'Third-Party',
    description: 'Interactive Bar, Line, and Doughnut charts powered by chart.js with GarudaBase Merah-Gold-Putih theme tokens.',
    importCode: "import { Chart } from '@garudabase/ui';",
    exampleCode: `<template>
  <Chart
    type="bar"
    :labels="['Mon', 'Tue', 'Wed', 'Thu', 'Fri']"
    :datasets="[
      { label: 'Tickets Opened', data: [24, 31, 18, 42, 35], backgroundColor: '#DC2626' },
      { label: 'Resolved SLA', data: [21, 29, 17, 39, 34], backgroundColor: '#D97706' },
    ]"
    :height="240"
  />
</template>`,
    props: [
      { name: 'type', type: "'bar' | 'line' | 'doughnut' | 'pie'", default: "'bar'", description: 'Chart.js visualization type.' },
      { name: 'labels', type: 'string[]', default: 'required', description: 'X-axis or slice labels.' },
      { name: 'datasets', type: 'ChartDataset[]', default: 'required', description: 'Series data and Merah/Gold/Emerald colors.' },
      { name: 'height', type: 'number', default: '260', description: 'Container height in pixels.' },
    ],
  },
  {
    id: 'lucide-icons',
    name: 'Lucide Icons',
    category: 'Third-Party',
    description: 'Crisp tree-shakeable enterprise iconography powered by @lucide/vue.',
    importCode: "import { LayoutDashboard, Ticket, ShieldCheck, KeyRound } from '@lucide/vue';",
    exampleCode: `<template>
  <div class="flex items-center gap-4">
    <LayoutDashboard class="h-5 w-5 text-primary" />
    <Ticket class="h-5 w-5 text-accent" />
    <ShieldCheck class="h-5 w-5 text-emerald-500" />
    <KeyRound class="h-5 w-5" />
  </div>
</template>`,
    props: [
      { name: 'size', type: 'number | string', default: '24', description: 'Icon width and height in px.' },
      { name: 'stroke-width', type: 'number', default: '2', description: 'SVG stroke thickness.' },
      { name: 'class', type: 'string', default: 'undefined', description: 'Tailwind size and color utilities (e.g. h-5 w-5 text-primary).' },
    ],
  },
];
