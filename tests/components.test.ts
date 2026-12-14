import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import { Alert, Badge, Button, Card, Input, Logo, Skeleton, cn, tokens } from '../src';

describe('@garudabase/ui primitives & tokens', () => {
  it('merges tailwind classes cleanly with cn()', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });

  it('exports light and dark semantic design tokens', () => {
    expect(tokens.themes.light.primary).toBe('#0284c7');
    expect(tokens.themes.dark.background).toBe('#090d16');
  });

  it('renders Button variants and sizes', () => {
    const wrapper = mount(Button, {
      props: { variant: 'destructive', size: 'sm' },
      slots: { default: 'Delete' },
    });
    expect(wrapper.text()).toBe('Delete');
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

  it('renders Badge, Card, and Skeleton', () => {
    const badge = mount(Badge, { props: { variant: 'warning' }, slots: { default: 'Pending' } });
    expect(badge.text()).toBe('Pending');

    const card = mount(Card, { slots: { default: 'Panel' } });
    expect(card.text()).toBe('Panel');

    const sk = mount(Skeleton, { props: { class: 'h-4 w-20' } });
    expect(sk.attributes('class')).toContain('animate-pulse');
  });

  it('emits update:modelValue on Input typing', async () => {
    const wrapper = mount(Input, { props: { modelValue: '' } });
    await wrapper.setValue('admin@garudabase.dev');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['admin@garudabase.dev']);
  });

  it('renders GarudaBase Logo SVG with adaptive currentColor core', () => {
    const wrapper = mount(Logo);
    expect(wrapper.find('svg').attributes('aria-label')).toBe('GarudaBase logo');
    expect(wrapper.findAll('path')).toHaveLength(3);
  });
});
