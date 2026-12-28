import type { IconName } from '@/components/icon';
import type { HeroArt, MiniArt } from '@/components/illustrations';

export type Tone = 'orange' | 'navy' | 'green';
export type Background = 'white' | 'paper';
export type Spacing =
  'default' | 'compact' | 'tightTop' | 'flushTop' | 'flushBottom';

export type ImageValue = {
  src: string;
  width: number;
  height: number;
  alt: string;
};
export type Crumb = { label: string; href: string };
export type Button = {
  label: string;
  href: string;
  variant: 'primary' | 'outline';
};

/** Fields every full-width section shares. */
export type SectionFields = {
  anchor: string;
  background: Background;
  spacing: Spacing;
};
export type HeadingFields = { eyebrow: string; heading: string; lead: string };
type Headed = SectionFields & HeadingFields;

export type IconItem = {
  icon: IconName;
  tone: Tone;
  title: string;
  text: string;
};
export type FaqItem = { question: string; answer: string };

export type BlockProps = {
  Hero: {
    crumbs: Crumb[];
    eyebrow: string;
    heading: string;
    lead: string;
    buttons: Button[];
    ticks: { text: string }[];
    art: HeroArt;
    image: ImageValue | null;
  };
  HeroCarousel: {
    eyebrow: string;
    heading: string;
    lead: string;
    buttons: Button[];
    ticks: { text: string }[];
    slides: {
      theme: 'orange' | 'navy' | 'mint' | 'sky' | 'warm' | 'lilac';
      art: HeroArt;
      tag: string;
      title: string;
      text: string;
      href: string;
    }[];
  };
  PageHero: {
    crumbs: Crumb[];
    eyebrow: string;
    heading: string;
    lead: string;
    buttons: Button[];
  };
  Challenge: Headed & { items: IconItem[] };
  ProductShowcase: Headed & {
    operateTitle: string;
    operateText: string;
    panelTag: string;
    panelTitle: string;
    panelSubtitle: string;
    panelText: string;
    panelCta: string;
    panelHref: string;
    modules: {
      icon: IconName;
      title: string;
      text: string;
      href: string;
      badge: string;
    }[];
    sellTitle: string;
    sellText: string;
    products: {
      icon: IconName;
      tone: Tone;
      tag: string;
      title: string;
      badge: string;
      subtitle: string;
      text: string;
      points: { text: string }[];
      href: string;
    }[];
  };
  Ecosystem: Headed & {
    topLabel: string;
    channels: (IconItem & { badge: string })[];
    topFlow: string;
    coreTitle: string;
    coreText: string;
    modules: { text: string }[];
    bottomFlow: string;
    bottomLabel: string;
    users: { title: string; text: string }[];
    note: string;
  };
  IconCards: Headed & { columns: 'two' | 'three' | 'four'; items: IconItem[] };
  ModuleCards: Headed & {
    items: (IconItem & { href: string; badge: string })[];
  };
  SolutionCards: Headed & {
    columns: 'two' | 'three';
    items: (IconItem & {
      audience: string;
      products: { text: string }[];
      linkLabel: string;
      href: string;
      look: 'plain' | 'highlight' | 'wide';
    })[];
  };
  StatusCards: Headed & {
    items: (IconItem & { tag: string; status: 'ok' | 'soon' })[];
    dashed: boolean;
  };
  ListCards: Headed & {
    items: (IconItem & { points: { text: string }[]; dark: boolean })[];
  };
  AddonCards: Headed & {
    items: { icon: IconName; title: string; text: string; price: string }[];
  };
  LogoStrip: Headed & {
    label: string;
    items: { name: string; image: ImageValue | null }[];
  };
  RelatedLinks: SectionFields & { label: string; links: Crumb[] };
  Steps: Headed & { items: { title: string; text: string }[] };
  FeatureSplit: Headed & {
    art: MiniArt;
    items: { title: string; text: string; badge: string }[];
  };
  FeatureList: Headed & {
    items: { title: string; text: string; badge: string }[];
  };
  Mission: SectionFields & {
    missionLabel: string;
    mission: string;
    aboutLabel: string;
    aboutTitle: string;
    aboutText: string;
  };
  PricingPlans: SectionFields & {
    plans: {
      icon: IconName;
      tone: Tone;
      name: string;
      audience: string;
      priceLabel: string;
      price: string;
      period: string;
      text: string;
      ctaLabel: string;
      ctaHref: string;
      badge: string;
      points: { text: string }[];
    }[];
    customTag: string;
    customTitle: string;
    customText: string;
    customPriceLabel: string;
    customPrice: string;
    customCta: string;
    customHref: string;
    note: string;
  };
  CompareTable: Headed & {
    plans: { name: string; highlight: boolean }[];
    rows: {
      kind: 'row' | 'group';
      label: string;
      /** One value per plan: yes, no, addon, soon or free text */
      values: { value: string }[];
    }[];
  };
  Faq: Headed & {
    items: FaqItem[];
    firstOpen: boolean;
    structuredData: boolean;
  };
  DemoForm: Headed & {
    steps: { title: string; text: string }[];
    products: { text: string }[];
    submitLabel: string;
    successTitle: string;
    successText: string;
  };
  ContactSection: SectionFields & {
    hours: string;
    mapQuery: string;
    formHeading: string;
    submitLabel: string;
    successTitle: string;
    successText: string;
  };
  RichText: SectionFields & { content: string };
  ImageBlock: SectionFields & { image: ImageValue | null; caption: string };
  ClosingCta: {
    heading: string;
    text: string;
    ctaLabel: string;
    ctaHref: string;
  };
};

export type PageRootProps = {
  title: string;
  description: string;
  shareTitle: string;
  shareDescription: string;
  shareImage: ImageValue | null;
  noindex: boolean;
};
