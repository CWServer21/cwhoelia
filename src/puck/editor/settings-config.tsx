import type { Config } from '@puckeditor/core';
import { SiteFooter } from '@/components/site/footer';
import { SiteHeader } from '@/components/site/header';
import type { SiteSettings } from '@/lib/cms/types';
import * as f from './fields';

type MenuGroup = SiteSettings['menuGroups'][number];
type NavLink = SiteSettings['navLinks'][number];

const links = (label: string) =>
  f.list<NavLink>(
    label,
    { label: f.text('Label'), href: f.link() },
    { label: 'Link', href: '/' },
    'label'
  );

/** Header, menu, footer and contact details: all fields, no blocks. */
export const settingsConfig: Config<{
  components: Record<string, never>;
  root: SiteSettings;
}> = {
  components: {},
  root: {
    label: 'Header & footer',
    fields: {
      tagline: f.text('Top bar text'),
      phone: f.text('Phone'),
      whatsapp: f.text('WhatsApp'),
      email: f.text('Email (hidden while empty)'),
      address: f.area('Address'),
      facebook: f.text('Facebook URL'),
      linkedin: f.text('LinkedIn URL'),
      instagram: f.text('Instagram URL'),
      ctaLabel: f.text('Header button'),
      ctaHref: f.link(),
      menuLabel: f.text('Dropdown menu name'),
      menuGroups: f.list<MenuGroup>(
        'Dropdown columns',
        {
          title: f.text('Title'),
          items: f.list<MenuGroup['items'][number]>(
            'Main links',
            {
              label: f.text('Label'),
              description: f.text('Description'),
              href: f.link(),
              icon: f.icon,
              tone: f.tone,
              badge: f.text('Badge (optional)'),
            },
            {
              label: 'Product',
              description: '',
              href: '/',
              icon: 'check',
              tone: 'orange',
              badge: '',
            },
            'label'
          ),
          modules: f.list<MenuGroup['modules'][number]>(
            'Small links',
            {
              label: f.text('Label'),
              href: f.link(),
              icon: f.icon,
              badge: f.text('Badge (optional)'),
            },
            { label: 'Module', href: '/', icon: 'check', badge: '' },
            'label'
          ),
        },
        { title: 'Column', items: [], modules: [] },
        'title'
      ),
      navLinks: links('Menu links'),
      footerText: f.area('Footer text'),
      footerColumns: f.list<SiteSettings['footerColumns'][number]>(
        'Footer columns',
        { title: f.text('Title'), links: links('Links') },
        { title: 'Column', links: [] },
        'title'
      ),
      copyright: f.text('Copyright (after the year)'),
      legalLinks: links('Legal links'),
    },
    render: (props) => (
      <>
        <SiteHeader settings={props} />
        <div style={{ height: 160 }} />
        <SiteFooter settings={props} />
      </>
    ),
  },
};
