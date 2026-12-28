import type { Data } from '@puckeditor/core';
import type { BlockProps, PageRootProps } from '@/puck/types';

export type PageData = Data<BlockProps, PageRootProps>;

export type PageSummary = {
  path: string;
  title: string;
  noindex: boolean;
  /** "original" = shipped content, "edited" = original changed in the CMS, "new" = created in the CMS */
  state: 'original' | 'edited' | 'new';
  updatedAt?: string;
};

type NavLink = { label: string; href: string };

export type SiteSettings = {
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  facebook: string;
  linkedin: string;
  instagram: string;
  ctaLabel: string;
  ctaHref: string;
  menuLabel: string;
  menuGroups: {
    title: string;
    items: {
      label: string;
      description: string;
      href: string;
      icon: import('@/components/icon').IconName;
      tone: import('@/puck/types').Tone;
      badge: string;
    }[];
    modules: {
      label: string;
      href: string;
      icon: import('@/components/icon').IconName;
      badge: string;
    }[];
  }[];
  navLinks: NavLink[];
  footerText: string;
  footerColumns: { title: string; links: NavLink[] }[];
  copyright: string;
  legalLinks: NavLink[];
};
