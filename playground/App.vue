<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  Eye,
  KeyRound,
  Layers,
  Moon,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
} from '@lucide/vue';
import { Alert, Badge, Button, Card, Dialog, Input, Logo, Skeleton, tokens } from '../src';
import { COMPONENT_DOCS, type ComponentDoc } from './docsData';

type PageTab = 'overview' | 'components' | 'tokens';
type DocViewMode = 'preview' | 'code';

const activePage = ref<PageTab>('overview');
const isDark = ref(true);
const selectedDocId = ref<ComponentDoc['id']>('button');
const docViewMode = ref<DocViewMode>('preview');
const searchQuery = ref('');
const copiedKey = ref('');

// Interactive playground states
const heroEmail = ref('admin@garudabase.dev');
const demoInput = ref('supardi@garudabase.dev');
const buttonVariant = ref<'default' | 'outline' | 'ghost' | 'destructive'>('default');
const buttonSize = ref<'default' | 'sm' | 'lg'>('default');
const dialogOpen = ref(false);

const filteredDocs = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  if (!q) return COMPONENT_DOCS;
  return COMPONENT_DOCS.filter(
    (d) => d.name.toLowerCase().includes(q) || d.category.toLowerCase().includes(q),
  );
});

const activeDoc = computed(
  () => COMPONENT_DOCS.find((d) => d.id === selectedDocId.value) ?? COMPONENT_DOCS[0]!,
);

function toggleTheme() {
  isDark.value = !isDark.value;
  document.documentElement.classList.toggle('dark', isDark.value);
}

async function copyText(key: string, value: string) {
  await navigator.clipboard?.writeText(value).catch(() => {});
  copiedKey.value = key;
  setTimeout(() => {
    if (copiedKey.value === key) copiedKey.value = '';
  }, 1500);
}

function openComponentDoc(id: ComponentDoc['id']) {
  selectedDocId.value = id;
  docViewMode.value = 'preview';
  activePage.value = 'components';
}
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Top Sticky Header -->
    <header class="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div class="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div class="flex items-center gap-6">
          <button
            type="button"
            class="flex cursor-pointer items-center gap-2.5 text-left"
            @click="activePage = 'overview'"
          >
            <Logo class="h-5" />
            <span class="text-sm font-bold tracking-tight">Garuda UI</span>
            <Badge variant="default" class="hidden sm:inline-flex text-[10px] px-2 py-0">v1.0.0</Badge>
          </button>

          <nav class="flex items-center gap-1">
            <button
              v-for="tab in ([
                { id: 'overview', label: 'Overview' },
                { id: 'components', label: 'Components' },
                { id: 'tokens', label: 'Tokens' },
              ] as const)"
              :key="tab.id"
              type="button"
              class="cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
              :class="
                activePage === tab.id
                  ? 'bg-primary/15 text-primary'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              "
              @click="activePage = tab.id"
            >
              {{ tab.label }}
            </button>
          </nav>
        </div>

        <div class="flex items-center gap-2">
          <a
            href="https://github.com/garudabase/garuda-ui"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden sm:inline-flex h-8 items-center rounded-md border border-border bg-card px-3 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            GitHub
          </a>
          <Button variant="outline" size="sm" @click="toggleTheme">
            <Sun v-if="isDark" class="h-3.5 w-3.5" />
            <Moon v-else class="h-3.5 w-3.5" />
            <span class="hidden sm:inline">{{ isDark ? 'Light' : 'Dark' }}</span>
          </Button>
        </div>
      </div>
    </header>

    <!-- LANDING PAGE (OVERVIEW) -->
    <main v-if="activePage === 'overview'" class="flex-1">
      <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div class="grid items-center gap-10 lg:grid-cols-12">
          <div class="space-y-6 lg:col-span-6">
            <div class="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <Sparkles class="h-3.5 w-3.5" />
              Zero-Trust Design System · Tailwind v4 + Reka UI
            </div>

            <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Build secure enterprise portals faster.
            </h1>

            <p class="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Accessible Vue 3 primitives, framework-agnostic CSS/JSON design tokens, and battle-tested
              security UI patterns crafted for the GarudaBase polyglot ecosystem.
            </p>

            <div class="flex flex-wrap items-center gap-3">
              <Button @click="activePage = 'components'">
                Browse Components
                <ArrowRight class="h-4 w-4" />
              </Button>
              <Button variant="outline" @click="activePage = 'tokens'">
                <Palette class="h-4 w-4" />
                Design Tokens
              </Button>
            </div>

            <div class="inline-flex items-center gap-3 rounded-lg border border-border bg-card px-3.5 py-2 font-mono text-xs text-muted-foreground">
              <span>npm install @garudabase/ui</span>
              <button
                type="button"
                class="cursor-pointer text-foreground hover:text-primary"
                @click="copyText('install', 'npm install @garudabase/ui')"
              >
                <Check v-if="copiedKey === 'install'" class="h-3.5 w-3.5 text-emerald-500" />
                <Copy v-else class="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <!-- Hero Interactive Preview -->
          <div class="lg:col-span-6">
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
                  <Button variant="outline" size="sm" @click="openComponentDoc('dialog')">
                    Inspect Dialog
                  </Button>
                  <Button size="sm" @click="dialogOpen = true">Test Modal</Button>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <!-- Bento Features -->
        <div class="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card class="p-5 space-y-2">
            <Palette class="h-5 w-5 text-primary" />
            <h3 class="text-sm font-semibold">Framework-Agnostic Tokens</h3>
            <p class="text-xs leading-relaxed text-muted-foreground">
              Exported as Tailwind v4 CSS variables and W3C-friendly JSON for Vue, React, Svelte, or Angular.
            </p>
          </Card>
          <Card class="p-5 space-y-2">
            <Layers class="h-5 w-5 text-primary" />
            <h3 class="text-sm font-semibold">Reka UI Accessibility</h3>
            <p class="text-xs leading-relaxed text-muted-foreground">
              Keyboard navigation, focus trapping, and WAI-ARIA attributes powered by Reka UI primitives.
            </p>
          </Card>
          <Card class="p-5 space-y-2">
            <Sun class="h-5 w-5 text-primary" />
            <h3 class="text-sm font-semibold">Light &amp; Dark First-Class</h3>
            <p class="text-xs leading-relaxed text-muted-foreground">
              Semantic surface, foreground, and ring tokens switch cleanly without layout shift.
            </p>
          </Card>
          <Card class="p-5 space-y-2">
            <KeyRound class="h-5 w-5 text-primary" />
            <h3 class="text-sm font-semibold">Enterprise Auth Ready</h3>
            <p class="text-xs leading-relaxed text-muted-foreground">
              Crafted specifically for MFA challenges, RBAC permission pills, and RFC 9457 alerts.
            </p>
          </Card>
        </div>
      </section>
    </main>

    <!-- COMPONENTS DOCUMENTATION PAGE -->
    <main v-else-if="activePage === 'components'" class="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      <div class="grid gap-8 md:grid-cols-[220px_1fr]">
        <!-- Sidebar -->
        <aside class="space-y-4">
          <div class="relative">
            <Search class="absolute top-2.5 left-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Filter components..."
              class="h-8 w-full rounded-md border border-border bg-card pr-3 pl-8 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <nav class="space-y-1">
            <button
              v-for="doc in filteredDocs"
              :key="doc.id"
              type="button"
              class="flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-left text-xs font-medium transition-colors"
              :class="
                selectedDocId === doc.id
                  ? 'bg-primary/15 text-primary'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              "
              @click="selectedDocId = doc.id"
            >
              <span>{{ doc.name }}</span>
              <span class="text-[10px] opacity-70">{{ doc.category }}</span>
            </button>
          </nav>
        </aside>

        <!-- Component Doc Content -->
        <div class="min-w-0 space-y-6">
          <div class="space-y-2 border-b border-border pb-5">
            <div class="flex items-center gap-2.5">
              <h1 class="text-2xl font-bold tracking-tight">{{ activeDoc.name }}</h1>
              <Badge variant="secondary">{{ activeDoc.category }}</Badge>
            </div>
            <p class="text-sm text-muted-foreground">{{ activeDoc.description }}</p>

            <div class="mt-3 flex items-center justify-between rounded-lg border border-border bg-card px-3.5 py-2 font-mono text-xs">
              <span class="truncate">{{ activeDoc.importCode }}</span>
              <button
                type="button"
                class="ml-3 shrink-0 cursor-pointer text-muted-foreground hover:text-foreground"
                @click="copyText('import', activeDoc.importCode)"
              >
                <Check v-if="copiedKey === 'import'" class="h-3.5 w-3.5 text-emerald-500" />
                <Copy v-else class="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <!-- Preview / Code Switcher -->
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <div class="inline-flex rounded-lg border border-border bg-card p-1">
                <button
                  type="button"
                  class="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors"
                  :class="docViewMode === 'preview' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'"
                  @click="docViewMode = 'preview'"
                >
                  <Eye class="h-3.5 w-3.5" />
                  Preview
                </button>
                <button
                  type="button"
                  class="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors"
                  :class="docViewMode === 'code' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'"
                  @click="docViewMode = 'code'"
                >
                  <Code2 class="h-3.5 w-3.5" />
                  Code
                </button>
              </div>

              <Button
                v-if="docViewMode === 'code'"
                variant="outline"
                size="sm"
                @click="copyText('code', activeDoc.exampleCode)"
              >
                <Check v-if="copiedKey === 'code'" class="h-3.5 w-3.5 text-emerald-500" />
                <Copy v-else class="h-3.5 w-3.5" />
                {{ copiedKey === 'code' ? 'Copied!' : 'Copy Code' }}
              </Button>
            </div>

            <!-- Live Preview Stage -->
            <Card v-if="docViewMode === 'preview'" class="min-h-[220px] p-6 flex flex-col justify-center">
              <template v-if="activeDoc.id === 'button'">
                <div class="space-y-4">
                  <div class="flex flex-wrap gap-2 text-xs">
                    <button
                      v-for="v in (['default', 'outline', 'ghost', 'destructive'] as const)"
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
                      :class="buttonSize === s ? 'bg-primary/15 text-primary border-primary/40' : 'text-muted-foreground'"
                      @click="buttonSize = s"
                    >
                      size="{{ s }}"
                    </button>
                  </div>
                  <div class="flex items-center gap-3 pt-2">
                    <Button :variant="buttonVariant" :size="buttonSize">Interactive Button</Button>
                  </div>
                </div>
              </template>

              <template v-else-if="activeDoc.id === 'input'">
                <div class="max-w-sm space-y-2">
                  <Input v-model="demoInput" placeholder="user@garudabase.dev" />
                  <p class="text-xs text-muted-foreground">Value: <span class="font-mono text-foreground">{{ demoInput }}</span></p>
                </div>
              </template>

              <template v-else-if="activeDoc.id === 'badge'">
                <div class="flex flex-wrap gap-2">
                  <Badge variant="default">ROLE_SUPER_ADMIN</Badge>
                  <Badge variant="success">Active</Badge>
                  <Badge variant="warning">MFA Pending</Badge>
                  <Badge variant="secondary">users:read</Badge>
                  <Badge variant="destructive">Revoked</Badge>
                </div>
              </template>

              <template v-else-if="activeDoc.id === 'alert'">
                <div class="space-y-2.5">
                  <Alert variant="default">Standard operational notice.</Alert>
                  <Alert variant="success">Zero-Trust BFF HttpOnly session active.</Alert>
                  <Alert variant="warning">Refresh token rotation enabled.</Alert>
                  <Alert variant="destructive">Invalid MFA verification code.</Alert>
                </div>
              </template>

              <template v-else-if="activeDoc.id === 'card'">
                <Card class="max-w-md p-5 space-y-1.5">
                  <h3 class="text-sm font-semibold">Security Posture</h3>
                  <p class="text-xs text-muted-foreground">Argon2id + RS256 + XChaCha20-Poly1305</p>
                </Card>
              </template>

              <template v-else-if="activeDoc.id === 'dialog'">
                <div>
                  <Button @click="dialogOpen = true">Open Accessible Dialog</Button>
                </div>
              </template>

              <template v-else-if="activeDoc.id === 'skeleton'">
                <div class="space-y-2.5">
                  <Skeleton class="h-5 w-48" />
                  <Skeleton class="h-4 w-72" />
                  <Skeleton class="h-4 w-56" />
                </div>
              </template>

              <template v-else-if="activeDoc.id === 'logo'">
                <div class="flex flex-wrap items-center gap-6">
                  <div class="flex items-center gap-3">
                    <Logo class="h-8" />
                    <span class="text-xl font-bold tracking-tight">GarudaBase</span>
                  </div>
                  <Logo class="h-5 opacity-80" />
                </div>
              </template>
            </Card>

            <!-- Code Snippet -->
            <pre
              v-else
              class="overflow-x-auto rounded-xl border border-border bg-card p-5 font-mono text-xs leading-relaxed text-foreground"
            ><code>{{ activeDoc.exampleCode }}</code></pre>
          </div>

          <!-- Props API Table -->
          <div class="space-y-3 pt-2">
            <h2 class="text-base font-semibold">Props &amp; API</h2>
            <div class="overflow-x-auto rounded-xl border border-border bg-card">
              <table class="w-full text-left text-xs">
                <thead class="border-b border-border bg-secondary/50 text-muted-foreground">
                  <tr>
                    <th class="px-4 py-2.5 font-medium">Prop</th>
                    <th class="px-4 py-2.5 font-medium">Type</th>
                    <th class="px-4 py-2.5 font-medium">Default</th>
                    <th class="px-4 py-2.5 font-medium">Description</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-border">
                  <tr v-for="prop in activeDoc.props" :key="prop.name">
                    <td class="px-4 py-2.5 font-mono font-semibold text-primary">{{ prop.name }}</td>
                    <td class="px-4 py-2.5 font-mono text-muted-foreground">{{ prop.type }}</td>
                    <td class="px-4 py-2.5 font-mono">{{ prop.default }}</td>
                    <td class="px-4 py-2.5 text-muted-foreground">{{ prop.description }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- DESIGN TOKENS PAGE -->
    <main v-else class="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6">
      <div class="space-y-2 border-b border-border pb-5">
        <h1 class="text-2xl font-bold tracking-tight">Design Tokens</h1>
        <p class="text-sm text-muted-foreground">
          Semantic Light and Dark tokens exported from <code class="font-mono text-foreground">@garudabase/ui/tokens.css</code> and <code class="font-mono text-foreground">tokens.json</code>. Click any swatch to copy its hex value.
        </p>
      </div>

      <div class="grid gap-8 lg:grid-cols-2">
        <div v-for="mode in (['dark', 'light'] as const)" :key="mode" class="space-y-3">
          <h2 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{{ mode }} theme</h2>
          <div class="grid gap-2.5 sm:grid-cols-2">
            <button
              v-for="(hex, name) in tokens.themes[mode]"
              :key="`${mode}-${name}`"
              type="button"
              class="flex cursor-pointer items-center justify-between rounded-lg border border-border bg-card p-3 text-left transition-colors hover:border-primary/50"
              @click="copyText(`${mode}-${name}`, hex)"
            >
              <div class="flex items-center gap-3">
                <span class="h-7 w-7 shrink-0 rounded-md border border-border" :style="{ backgroundColor: hex }" />
                <div>
                  <div class="text-xs font-semibold">{{ name }}</div>
                  <div class="font-mono text-[11px] text-muted-foreground">{{ hex }}</div>
                </div>
              </div>
              <Check v-if="copiedKey === `${mode}-${name}`" class="h-3.5 w-3.5 text-emerald-500" />
              <Copy v-else class="h-3.5 w-3.5 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
    </main>

    <!-- Shared Interactive Dialog -->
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
  </div>
</template>
