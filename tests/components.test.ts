import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import {
  Alert,
  Avatar,
  Badge,
  BottomNav,
  Breadcrumb,
  Button,
  Card,
  Chart,
  Drawer,
  EmptyState,
  Fab,
  Input,
  Logo,
  OtpInput,
  Pagination,
  Select,
  Skeleton,
  Switch,
  Table,
  Tabs,
  Textarea,
  Toast,
  cn,
  tokens,
} from '../src';

describe('@garudabase/ui primitives & tokens', () => {
  it('merges tailwind classes cleanly with cn()', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });

  it('exports Merah, Gold, Putih light and dark semantic design tokens', () => {
    expect(tokens.themes.light.primary).toBe('#dc2626');
    expect(tokens.themes.light.accent).toBe('#d97706');
    expect(tokens.themes.dark.primary).toBe('#dc2626');
    expect(tokens.themes.dark.accent).toBe('#f59e0b');
  });

  it('renders Button variants including gold and sizes', () => {
    const wrapper = mount(Button, {
      props: { variant: 'gold', size: 'sm' },
      slots: { default: 'Upgrade' },
    });
    expect(wrapper.text()).toBe('Upgrade');
    expect(wrapper.attributes('class')).toContain('bg-accent');
    expect(wrapper.attributes('class')).toContain('h-8');
  });

  it('renders Alert with role="alert" and variant styling', () => {
    const wrapper = mount(Alert, {
      props: { variant: 'success' },
      slots: { default: 'Saved' },
    });
    expect(wrapper.attributes('role')).toBe('alert');
    expect(wrapper.text()).toBe('Saved');
  });

  it('renders Badge, Card, Avatar, and Skeleton', () => {
    const badge = mount(Badge, { props: { variant: 'gold' }, slots: { default: 'Garuda Gold' } });
    expect(badge.text()).toBe('Garuda Gold');

    const card = mount(Card, { slots: { default: 'Panel' } });
    expect(card.text()).toBe('Panel');

    const avatar = mount(Avatar, { props: { fallback: 'SP', status: 'online' } });
    expect(avatar.text()).toBe('SP');

    const sk = mount(Skeleton, { props: { class: 'h-4 w-20' } });
    expect(sk.attributes('class')).toContain('animate-pulse');
  });

  it('emits update:modelValue on Input and Select', async () => {
    const wrapper = mount(Input, { props: { modelValue: '' } });
    await wrapper.setValue('admin@garudabase.dev');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['admin@garudabase.dev']);

    const sel = mount(Select, {
      props: {
        modelValue: 'en',
        options: [
          { label: 'English', value: 'en' },
          { label: 'Indonesia', value: 'id' },
        ],
      },
    });
    await sel.setValue('id');
    expect(sel.emitted('update:modelValue')?.[0]).toEqual(['id']);
  });

  it('renders OtpInput, Switch, Tabs, Table, Toast, and Logo', async () => {
    const otp = mount(OtpInput, { props: { modelValue: '123456' } });
    expect(otp.findAll('input')).toHaveLength(6);

    const sw = mount(Switch, { props: { modelValue: true, label: 'Enforce MFA' } });
    expect(sw.text()).toContain('Enforce MFA');

    const tabs = mount(Tabs, {
      props: {
        modelValue: 'a',
        items: [
          { value: 'a', label: 'Tab A' },
          { value: 'b', label: 'Tab B' },
        ],
      },
      slots: { default: 'Content' },
    });
    expect(tabs.text()).toContain('Tab A');

    const table = mount(Table, {
      props: {
        columns: [{ key: 'email', label: 'Email' }],
        rows: [{ email: 'admin@garudabase.dev' }],
      },
    });
    expect(table.text()).toContain('admin@garudabase.dev');

    const toast = mount(Toast, { props: { title: 'Saved', variant: 'gold' } });
    await toast.find('button').trigger('click');
    expect(toast.emitted('update:open')?.[0]).toEqual([false]);

    const logo = mount(Logo);
    expect(logo.find('svg').attributes('aria-label')).toBe('GarudaBase logo');
    expect(logo.findAll('path')).toHaveLength(3);

    const ta = mount(Textarea, { props: { modelValue: 'Ticket details' } });
    await ta.setValue('Updated details');
    expect(ta.emitted('update:modelValue')?.[0]).toEqual(['Updated details']);

    const pg = mount(Pagination, { props: { page: 1, totalPages: 3 } });
    await pg.findAll('button')[1]?.trigger('click');
    expect(pg.emitted('update:page')?.[0]).toEqual([2]);

    const bc = mount(Breadcrumb, { props: { items: [{ label: 'Home', href: '/' }, { label: 'Tickets' }] } });
    expect(bc.text()).toContain('Tickets');

    const empty = mount(EmptyState, { props: { title: 'No tickets yet' } });
    expect(empty.text()).toContain('No tickets yet');

    const drawer = mount(Drawer, { props: { open: true, title: 'Mobile Menu', side: 'bottom' }, slots: { default: 'Nav' } });
    expect(drawer.text()).toContain('Mobile Menu');

    const bnav = mount(BottomNav, {
      props: {
        active: 'tickets',
        items: [
          { key: 'home', label: 'Home', href: '/app' },
          { key: 'tickets', label: 'Tickets', badge: 3 },
        ],
      },
    });
    await bnav.find('button').trigger('click');
    expect(bnav.emitted('select')?.[0]).toEqual(['tickets']);

    const fab = mount(Fab, { props: { ariaLabel: 'New ticket', label: 'New', variant: 'gold' } });
    expect(fab.text()).toContain('New');

    const chart = mount(Chart, {
      props: {
        labels: ['Mon', 'Tue'],
        datasets: [{ label: 'Tickets', data: [5, 8] }],
      },
    });
    expect(chart.find('canvas').exists()).toBe(true);
  });
});
