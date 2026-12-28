import type { ComponentType } from 'react';
import type { BlockProps } from '../types';
import * as cards from './cards';
import * as content from './content';
import * as features from './features';
import * as forms from './forms';
import * as heroes from './heroes';
import * as home from './home';
import * as pricing from './pricing';

/** Every block that can be placed on a page, by its name in the page JSON. */
export const blocks: {
  [Name in keyof BlockProps]: ComponentType<BlockProps[Name]>;
} = {
  Hero: heroes.Hero,
  HeroCarousel: heroes.HeroCarousel,
  PageHero: heroes.PageHero,
  Challenge: features.Challenge,
  ProductShowcase: home.ProductShowcase,
  Ecosystem: home.Ecosystem,
  IconCards: cards.IconCards,
  ModuleCards: cards.ModuleCards,
  SolutionCards: cards.SolutionCards,
  StatusCards: cards.StatusCards,
  ListCards: cards.ListCards,
  AddonCards: cards.AddonCards,
  LogoStrip: cards.LogoStrip,
  RelatedLinks: cards.RelatedLinks,
  Steps: features.Steps,
  FeatureSplit: features.FeatureSplit,
  FeatureList: features.FeatureList,
  Mission: features.Mission,
  PricingPlans: pricing.PricingPlans,
  CompareTable: pricing.CompareTable,
  Faq: content.Faq,
  DemoForm: forms.DemoForm,
  ContactSection: forms.ContactSection,
  RichText: content.RichText,
  ImageBlock: content.ImageBlock,
  ClosingCta: features.ClosingCta,
};
