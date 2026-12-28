import type { Fields } from '@puckeditor/core';
import {
  heroArtNames,
  miniArtNames,
  type HeroArt,
  type MiniArt,
} from '@/components/illustrations';
import { blocks } from '../blocks';
import type { PageConfig } from '../render-config';
import type { BlockProps, IconItem } from '../types';
import * as f from './fields';

/** "hotelSiteWithPhone" -> "Hotel site with phone" */
const readable = (name: string) => {
  const words = name.replace(/([A-Z])/g, ' $1').toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};
const heroArt = f.select<HeroArt>(
  'Illustration',
  heroArtNames.map((name) => [readable(name), name] as const)
);
const miniArt = f.select<MiniArt>(
  'Illustration',
  miniArtNames.map((name) => [readable(name), name] as const)
);

const iconItem = {
  icon: f.icon,
  tone: f.tone,
  title: f.inline('Title'),
  text: f.inline('Text'),
};
const iconItemDefaults: IconItem = {
  icon: 'check',
  tone: 'orange',
  title: 'Title',
  text: 'A short, clear description.',
};
const titleText = { title: f.inline('Title'), text: f.inline('Text') };
const titleTextDefaults = { title: 'Title', text: 'Description' };
const featureItems = f.list<BlockProps['FeatureList']['items'][number]>(
  'Features',
  { ...titleText, badge: f.text('Badge (optional)') },
  { ...titleTextDefaults, badge: '' },
  'title'
);
const oneFeature = [{ ...titleTextDefaults, badge: '' }];

const section = { ...f.sectionFields, ...f.headingFields };
const sectionDefaults = { ...f.sectionDefaults, ...f.headingDefaults };

type Definition<Name extends keyof BlockProps> = {
  label: string;
  fields: Fields<BlockProps[Name]>;
  defaultProps: BlockProps[Name];
};

const definitions: { [Name in keyof BlockProps]: Definition<Name> } = {
  Hero: {
    label: 'Hero with illustration',
    fields: {
      eyebrow: f.inline('Small label'),
      heading: f.inline('Main heading (H1)'),
      lead: f.inline('Intro text'),
      buttons: f.buttons,
      ticks: f.lines('Check marks'),
      art: heroArt,
      image: f.image('Own image (replaces the illustration)'),
      crumbs: f.crumbs,
    },
    defaultProps: {
      crumbs: [
        { label: 'Home', href: '/' },
        { label: 'Page', href: '' },
      ],
      eyebrow: 'Label',
      heading: 'Main heading of the page',
      lead: 'One or two sentences that explain the value.',
      buttons: [{ label: 'Book a Demo', href: '/demo', variant: 'primary' }],
      ticks: [],
      art: 'hotelSite',
      image: null,
    },
  },
  HeroCarousel: {
    label: 'Hero with product slides',
    fields: {
      eyebrow: f.inline('Small label'),
      heading: f.inline('Main heading (H1)'),
      lead: f.inline('Intro text'),
      buttons: f.buttons,
      ticks: f.lines('Check marks'),
      slides: f.list<BlockProps['HeroCarousel']['slides'][number]>(
        'Slides',
        {
          tag: f.text('Label'),
          title: f.text('Title'),
          text: f.text('Text'),
          href: f.link(),
          art: heroArt,
          theme: f.select('Background', [
            ['Orange', 'orange'],
            ['Navy', 'navy'],
            ['Mint', 'mint'],
            ['Sky', 'sky'],
            ['Warm', 'warm'],
            ['Lilac', 'lilac'],
          ]),
        },
        {
          tag: 'Product',
          title: 'Slide title',
          text: 'Short text',
          href: '/pms',
          art: 'hotelSite',
          theme: 'orange',
        },
        'tag'
      ),
    },
    defaultProps: {
      eyebrow: 'Label',
      heading: 'Main heading of the page',
      lead: 'One or two sentences that explain the value.',
      buttons: [{ label: 'Book a Demo', href: '/demo', variant: 'primary' }],
      ticks: [],
      slides: [
        {
          tag: 'Product',
          title: 'Slide title',
          text: 'Short text',
          href: '/pms',
          art: 'hotelSite',
          theme: 'orange',
        },
      ],
    },
  },
  PageHero: {
    label: 'Centred page title',
    fields: {
      eyebrow: f.inline('Small label'),
      heading: f.inline('Main heading (H1)'),
      lead: f.inline('Intro text'),
      buttons: f.buttons,
      crumbs: f.crumbs,
    },
    defaultProps: {
      crumbs: [
        { label: 'Home', href: '/' },
        { label: 'Page', href: '' },
      ],
      eyebrow: '',
      heading: 'Page title',
      lead: 'One or two sentences about this page.',
      buttons: [],
    },
  },
  Challenge: {
    label: 'Problem statement',
    fields: {
      ...section,
      items: f.list('Problems', iconItem, iconItemDefaults, 'title'),
    },
    defaultProps: { ...sectionDefaults, items: [iconItemDefaults] },
  },
  ProductShowcase: {
    label: 'Product overview',
    fields: {
      ...section,
      operateTitle: f.inline('Group 1 title'),
      operateText: f.inline('Group 1 text'),
      panelTag: f.inline('Panel label'),
      panelTitle: f.inline('Panel title'),
      panelSubtitle: f.inline('Panel subtitle'),
      panelText: f.inline('Panel text'),
      panelCta: f.text('Panel button'),
      panelHref: f.link(),
      modules: f.list<BlockProps['ProductShowcase']['modules'][number]>(
        'Modules',
        {
          icon: f.icon,
          ...titleText,
          href: f.link(),
          badge: f.text('Badge (optional)'),
        },
        { icon: 'check', ...titleTextDefaults, href: '/pms', badge: '' },
        'title'
      ),
      sellTitle: f.inline('Group 2 title'),
      sellText: f.inline('Group 2 text'),
      products: f.list<BlockProps['ProductShowcase']['products'][number]>(
        'Products',
        {
          icon: f.icon,
          tone: f.tone,
          tag: f.text('Label'),
          title: f.text('Title'),
          badge: f.text('Badge (optional)'),
          subtitle: f.text('Subtitle'),
          text: f.text('Text'),
          points: f.lines('Points'),
          href: f.link(),
        },
        {
          ...iconItemDefaults,
          tag: 'Label',
          badge: '',
          subtitle: 'Subtitle',
          points: [],
          href: '/',
        },
        'title'
      ),
    },
    defaultProps: {
      ...sectionDefaults,
      operateTitle: 'Group title',
      operateText: 'Group text',
      panelTag: 'Label',
      panelTitle: 'Product',
      panelSubtitle: 'Subtitle',
      panelText: 'Description',
      panelCta: 'Explore',
      panelHref: '/pms',
      modules: [],
      sellTitle: 'Group title',
      sellText: 'Group text',
      products: [],
    },
  },
  Ecosystem: {
    label: 'How it connects (diagram)',
    fields: {
      ...section,
      topLabel: f.inline('Top label'),
      channels: f.list<BlockProps['Ecosystem']['channels'][number]>(
        'Top boxes',
        { ...iconItem, badge: f.text('Badge (optional)') },
        { ...iconItemDefaults, badge: '' },
        'title'
      ),
      topFlow: f.inline('Upper connector text'),
      coreTitle: f.inline('Centre title'),
      coreText: f.inline('Centre text'),
      modules: f.lines('Centre modules'),
      bottomFlow: f.inline('Lower connector text'),
      bottomLabel: f.inline('Bottom label'),
      users: f.list('Bottom boxes', titleText, titleTextDefaults, 'title'),
      note: f.text('Note'),
    },
    defaultProps: {
      ...sectionDefaults,
      topLabel: 'Top',
      channels: [{ ...iconItemDefaults, badge: '' }],
      topFlow: 'Connected',
      coreTitle: 'Centre',
      coreText: 'Description',
      modules: [],
      bottomFlow: 'Connected',
      bottomLabel: 'Bottom',
      users: [titleTextDefaults],
      note: '',
    },
  },
  IconCards: {
    label: 'Cards with icons',
    fields: {
      ...section,
      columns: f.select('Cards per row', [
        ['2', 'two'],
        ['3', 'three'],
        ['4', 'four'],
      ]),
      items: f.list('Cards', iconItem, iconItemDefaults, 'title'),
    },
    defaultProps: {
      ...sectionDefaults,
      columns: 'three',
      items: [iconItemDefaults, iconItemDefaults, iconItemDefaults],
    },
  },
  ModuleCards: {
    label: 'Cards with links',
    fields: {
      ...section,
      items: f.list<BlockProps['ModuleCards']['items'][number]>(
        'Cards',
        {
          ...iconItem,
          href: f.text('Link (empty = coming soon)'),
          badge: f.text('Badge (optional)'),
        },
        { ...iconItemDefaults, href: '/', badge: '' },
        'title'
      ),
    },
    defaultProps: {
      ...sectionDefaults,
      items: [{ ...iconItemDefaults, href: '/', badge: '' }],
    },
  },
  SolutionCards: {
    label: 'Solution cards',
    fields: {
      ...section,
      columns: f.select('Cards per row', [
        ['2', 'two'],
        ['3', 'three'],
      ]),
      items: f.list<BlockProps['SolutionCards']['items'][number]>(
        'Cards',
        {
          audience: f.inline('Who it is for'),
          ...iconItem,
          products: f.lines('Key products'),
          linkLabel: f.text('Link label'),
          href: f.text('Link (optional)'),
          look: f.select('Look', [
            ['Normal', 'plain'],
            ['Highlighted', 'highlight'],
            ['Full width, dark', 'wide'],
          ]),
        },
        {
          ...iconItemDefaults,
          audience: 'Audience',
          products: [],
          linkLabel: 'Learn more',
          href: '/solutions',
          look: 'plain',
        },
        'title'
      ),
    },
    defaultProps: { ...sectionDefaults, columns: 'three', items: [] },
  },
  StatusCards: {
    label: 'Cards with status',
    fields: {
      ...section,
      dashed: f.toggle('Dashed "coming soon" look'),
      items: f.list<BlockProps['StatusCards']['items'][number]>(
        'Cards',
        {
          ...iconItem,
          tag: f.inline('Status text'),
          status: f.select('Status colour', [
            ['Green', 'ok'],
            ['Grey', 'soon'],
          ]),
        },
        { ...iconItemDefaults, tag: 'Coming soon', status: 'soon' },
        'title'
      ),
    },
    defaultProps: {
      ...sectionDefaults,
      dashed: false,
      items: [{ ...iconItemDefaults, tag: 'Coming soon', status: 'soon' }],
    },
  },
  ListCards: {
    label: 'Cards with check lists',
    fields: {
      ...section,
      items: f.list<BlockProps['ListCards']['items'][number]>(
        'Cards',
        { ...iconItem, points: f.lines('Points'), dark: f.toggle('Dark card') },
        { ...iconItemDefaults, points: [], dark: false },
        'title'
      ),
    },
    defaultProps: {
      ...sectionDefaults,
      items: [{ ...iconItemDefaults, points: [], dark: false }],
    },
  },
  AddonCards: {
    label: 'Cards with prices',
    fields: {
      ...section,
      items: f.list<BlockProps['AddonCards']['items'][number]>(
        'Cards',
        { icon: f.icon, ...titleText, price: f.inline('Price') },
        { icon: 'check', ...titleTextDefaults, price: '৳ 0 / month' },
        'title'
      ),
    },
    defaultProps: { ...sectionDefaults, items: [] },
  },
  LogoStrip: {
    label: 'Customer logos',
    fields: {
      ...section,
      label: f.inline('Line above the logos'),
      items: f.list<BlockProps['LogoStrip']['items'][number]>(
        'Logos',
        { name: f.text('Company name'), image: f.image('Logo') },
        { name: 'Company', image: null },
        'name'
      ),
    },
    defaultProps: {
      ...sectionDefaults,
      eyebrow: '',
      heading: '',
      label: 'Trusted by',
      items: [{ name: 'Company', image: null }],
    },
  },
  RelatedLinks: {
    label: 'Row of links',
    fields: {
      ...f.sectionFields,
      label: f.inline('Label'),
      links: f.list(
        'Links',
        { label: f.text('Label'), href: f.link() },
        { label: 'PMS', href: '/pms' },
        'label'
      ),
    },
    defaultProps: {
      ...f.sectionDefaults,
      label: 'Works with',
      links: [{ label: 'PMS', href: '/pms' }],
    },
  },
  Steps: {
    label: 'Numbered steps',
    fields: {
      ...section,
      items: f.list('Steps', titleText, titleTextDefaults, 'title'),
    },
    defaultProps: {
      ...sectionDefaults,
      items: [titleTextDefaults, titleTextDefaults, titleTextDefaults],
    },
  },
  FeatureSplit: {
    label: 'Features with illustration',
    fields: { ...section, art: miniArt, items: featureItems },
    defaultProps: { ...sectionDefaults, art: 'booking', items: oneFeature },
  },
  FeatureList: {
    label: 'Feature list',
    fields: { ...section, items: featureItems },
    defaultProps: { ...sectionDefaults, items: oneFeature },
  },
  Mission: {
    label: 'Mission panel',
    fields: {
      ...f.sectionFields,
      missionLabel: f.inline('Left label'),
      mission: f.inline('Mission'),
      aboutLabel: f.inline('Right label'),
      aboutTitle: f.inline('Right title'),
      aboutText: f.inline('Right text'),
    },
    defaultProps: {
      ...f.sectionDefaults,
      missionLabel: 'Our mission',
      mission: 'Mission statement',
      aboutLabel: 'Who we are',
      aboutTitle: 'Title',
      aboutText: 'Text',
    },
  },
  PricingPlans: {
    label: 'Pricing plans',
    fields: {
      ...f.sectionFields,
      plans: f.list<BlockProps['PricingPlans']['plans'][number]>(
        'Plans',
        {
          name: f.inline('Name'),
          audience: f.inline('Who it is for'),
          priceLabel: f.text('Text above the price'),
          price: f.inline('Price'),
          period: f.text('Text after the price'),
          text: f.inline('Description'),
          ctaLabel: f.text('Button'),
          ctaHref: f.link(),
          badge: f.text('Badge (highlights the plan)'),
          points: f.lines('Included'),
          icon: f.icon,
          tone: f.tone,
        },
        {
          icon: 'building',
          tone: 'orange',
          name: 'Plan',
          audience: 'For …',
          priceLabel: 'Starting from',
          price: '৳ 0',
          period: '/ month',
          text: 'Description',
          ctaLabel: 'Book a Demo',
          ctaHref: '#demo-form',
          badge: '',
          points: [],
        },
        'name'
      ),
      customTag: f.inline('Wide card: label'),
      customTitle: f.text('Wide card: title (empty hides it)'),
      customText: f.inline('Wide card: text'),
      customPriceLabel: f.text('Wide card: text above the price'),
      customPrice: f.inline('Wide card: price'),
      customCta: f.text('Wide card: button'),
      customHref: f.link(),
      note: f.text('Note'),
    },
    defaultProps: {
      ...f.sectionDefaults,
      plans: [],
      customTag: '',
      customTitle: '',
      customText: '',
      customPriceLabel: '',
      customPrice: '',
      customCta: '',
      customHref: '',
      note: '',
    },
  },
  CompareTable: {
    label: 'Plan comparison table',
    fields: {
      ...section,
      plans: f.list<BlockProps['CompareTable']['plans'][number]>(
        'Plans',
        { name: f.text('Name'), highlight: f.toggle('Highlight') },
        { name: 'Plan', highlight: false },
        'name'
      ),
      rows: f.list<BlockProps['CompareTable']['rows'][number]>(
        'Rows',
        {
          kind: f.select('Type', [
            ['Feature', 'row'],
            ['Group title', 'group'],
          ]),
          label: f.text('Name'),
          values: f.list(
            'Value per plan',
            { value: f.text('yes, no, addon, soon or any text') },
            { value: 'yes' },
            'value'
          ),
        },
        { kind: 'row', label: 'Feature', values: [] },
        'label'
      ),
    },
    defaultProps: {
      ...sectionDefaults,
      plans: [{ name: 'Plan', highlight: false }],
      rows: [{ kind: 'row', label: 'Feature', values: [{ value: 'yes' }] }],
    },
  },
  Faq: {
    label: 'Questions and answers',
    fields: {
      ...section,
      items: f.list(
        'Questions',
        { question: f.text('Question'), answer: f.area('Answer') },
        { question: 'Question?', answer: 'Answer.' },
        'question'
      ),
      firstOpen: f.toggle('Open the first question'),
      structuredData: f.toggle('Tell Google these are FAQs'),
    },
    defaultProps: {
      ...sectionDefaults,
      items: [{ question: 'Question?', answer: 'Answer.' }],
      firstOpen: false,
      structuredData: false,
    },
  },
  DemoForm: {
    label: 'Demo request form',
    fields: {
      ...section,
      steps: f.list('Steps', titleText, titleTextDefaults, 'title'),
      products: f.lines('Product options'),
      submitLabel: f.text('Button'),
      successTitle: f.text('Thank-you title'),
      successText: f.area('Thank-you text'),
    },
    defaultProps: {
      ...sectionDefaults,
      steps: [],
      products: [],
      submitLabel: 'Request a Demo',
      successTitle: 'Thank you',
      successText: 'Our team will contact you soon.',
    },
  },
  ContactSection: {
    label: 'Contact details and form',
    fields: {
      ...f.sectionFields,
      hours: f.text('Business hours'),
      mapQuery: f.text('Map address (empty hides the map)'),
      formHeading: f.inline('Form heading'),
      submitLabel: f.text('Button'),
      successTitle: f.text('Thank-you title'),
      successText: f.area('Thank-you text'),
    },
    defaultProps: {
      ...f.sectionDefaults,
      hours: '',
      mapQuery: '',
      formHeading: 'Send us a message',
      submitLabel: 'Send Message',
      successTitle: 'Thank you',
      successText: 'Our team will get back to you soon.',
    },
  },
  RichText: {
    label: 'Text',
    fields: {
      ...f.sectionFields,
      content: { type: 'richtext', label: 'Text', contentEditable: true },
    },
    defaultProps: { ...f.sectionDefaults, content: '<p>Start writing…</p>' },
  },
  ImageBlock: {
    label: 'Image',
    fields: {
      ...f.sectionFields,
      image: f.image('Image'),
      caption: f.inline('Caption'),
    },
    defaultProps: { ...f.sectionDefaults, image: null, caption: '' },
  },
  ClosingCta: {
    label: 'Closing banner',
    fields: {
      heading: f.inline('Heading'),
      text: f.inline('Text'),
      ctaLabel: f.text('Button'),
      ctaHref: f.link(),
    },
    defaultProps: {
      heading: 'See CWHotelia in action',
      text: 'Book a live demo and see the platform set up with your own room types, rates and outlets.',
      ctaLabel: 'Book a Demo',
      ctaHref: '/demo',
    },
  },
};

const components = Object.fromEntries(
  Object.entries(definitions).map(([name, definition]) => [
    name,
    { ...definition, render: blocks[name as keyof BlockProps] },
  ])
) as unknown as PageConfig['components'];

export const pageConfig: PageConfig = {
  root: {
    label: 'Page & SEO',
    fields: {
      title: f.seoText('SEO title', { min: 30, max: 60 }),
      description: f.seoText('Meta description', { min: 70, max: 160 }, true),
      shareTitle: f.text('Share title (empty = SEO title)'),
      shareDescription: f.area('Share text (empty = meta description)'),
      shareImage: f.image('Share image, 1200 × 630 (empty = default)'),
      noindex: f.toggle('Hide this page from Google'),
    },
    defaultProps: {
      title: '',
      description: '',
      shareTitle: '',
      shareDescription: '',
      shareImage: null,
      noindex: false,
    },
  },
  categories: {
    top: {
      title: 'Top of page',
      components: ['Hero', 'HeroCarousel', 'PageHero'],
    },
    features: {
      title: 'Features',
      components: [
        'FeatureSplit',
        'FeatureList',
        'Steps',
        'Challenge',
        'ProductShowcase',
        'Ecosystem',
        'Mission',
      ],
    },
    cards: {
      title: 'Cards',
      components: [
        'IconCards',
        'ModuleCards',
        'SolutionCards',
        'StatusCards',
        'ListCards',
      ],
    },
    pricing: {
      title: 'Pricing',
      components: ['PricingPlans', 'CompareTable', 'AddonCards'],
    },
    content: {
      title: 'Text and media',
      components: [
        'RichText',
        'ImageBlock',
        'Faq',
        'LogoStrip',
        'RelatedLinks',
      ],
    },
    conversion: {
      title: 'Forms and banners',
      components: ['DemoForm', 'ContactSection', 'ClosingCta'],
    },
  },
  components,
};
