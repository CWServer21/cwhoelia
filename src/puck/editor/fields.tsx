import type { ArrayField, CustomField, Field } from '@puckeditor/core';
import { ICONS, type IconName } from '@/components/icon';
import type { Button, Crumb, ImageValue, Tone } from '../types';
import { ImageInput } from './image-input';
import { SeoInput } from './seo-input';

type Options<T> = readonly (readonly [label: string, value: T])[];
const toOptions = <T,>(options: Options<T>) =>
  options.map(([label, value]) => ({ label, value }));

export const text = (label: string) => ({ type: 'text' as const, label });
export const area = (label: string) => ({ type: 'textarea' as const, label });

/** Text that can also be edited directly on the page. */
export const inline = (label: string) => ({
  type: 'textarea' as const,
  label,
  contentEditable: true,
});

export const select = <T extends string>(label: string, options: Options<T>) =>
  ({
    type: 'select' as const,
    label,
    options: toOptions(options),
  }) as unknown as Field<T>;

export const toggle = (label: string) =>
  ({
    type: 'radio' as const,
    label,
    options: toOptions([
      ['Yes', true],
      ['No', false],
    ] as const),
  }) as unknown as Field<boolean>;

export const list = <T extends object>(
  label: string,
  arrayFields: { [K in keyof T]: Field<T[K]> },
  defaultItemProps: T,
  summary: keyof T
) =>
  ({
    type: 'array' as const,
    label,
    arrayFields,
    defaultItemProps,
    // With inline editing on, a value can be an element; only show real text.
    getItemSummary: (item: T, index?: number) =>
      typeof item[summary] === 'string' && item[summary]
        ? item[summary]
        : `${label} ${(index ?? 0) + 1}`,
  }) as unknown as ArrayField<T[]>;

export const image = (label: string): CustomField<ImageValue | null> => ({
  type: 'custom',
  label,
  render: ({ value, onChange }) => (
    <ImageInput label={label} value={value} onChange={onChange} />
  ),
});

export const seoText = (
  label: string,
  range: { min: number; max: number },
  multiline = false
): CustomField<string> => ({
  type: 'custom',
  label,
  render: ({ value, onChange }) => (
    <SeoInput
      label={label}
      value={value}
      onChange={onChange}
      multiline={multiline}
      {...range}
    />
  ),
});

const iconOptions = (Object.keys(ICONS) as IconName[]).map(
  (name) => [name.replaceAll('-', ' '), name] as const
);
export const icon = select<IconName>('Icon', iconOptions);
export const tone = select<Tone>('Icon colour', [
  ['Orange', 'orange'],
  ['Navy', 'navy'],
  ['Green', 'green'],
]);

export const link = () => text('Link (e.g. /pms, #features or https://…)');

export const lines = (label: string) =>
  list<{ text: string }>(
    label,
    { text: text('Text') },
    { text: 'New item' },
    'text'
  );

export const crumbs = list<Crumb>(
  'Breadcrumb',
  { label: text('Label'), href: text('Link (empty for the current page)') },
  { label: 'Page', href: '' },
  'label'
);

export const buttons = list<Button>(
  'Buttons',
  {
    label: text('Label'),
    href: link(),
    variant: select('Style', [
      ['Solid', 'primary'],
      ['Outline', 'outline'],
    ]),
  },
  { label: 'Book a Demo', href: '/demo', variant: 'primary' },
  'label'
);

export const sectionFields = {
  anchor: text('Anchor name (for #links)'),
  background: select('Background', [
    ['White', 'white'],
    ['Light grey', 'paper'],
  ]),
  spacing: select('Spacing', [
    ['Normal', 'default'],
    ['Compact', 'compact'],
    ['Less space above', 'tightTop'],
    ['No space above', 'flushTop'],
    ['No space below', 'flushBottom'],
  ]),
};
export const sectionDefaults = {
  anchor: '',
  background: 'white',
  spacing: 'default',
} as const;

export const headingFields = {
  eyebrow: inline('Small label'),
  heading: inline('Heading'),
  lead: inline('Intro text'),
};
export const headingDefaults = {
  eyebrow: 'Label',
  heading: 'Section heading',
  lead: '',
};
