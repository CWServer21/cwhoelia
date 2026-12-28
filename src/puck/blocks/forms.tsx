import type { ReactNode } from 'react';
import type { IconName } from '@/components/icon';
import { LeadForm } from '@/components/forms/lead-form';
import { whatsappHref } from '@/components/site/footer';
import { telHref } from '@/components/site/header';
import { MapEmbed } from '@/components/site/map-embed';
import { IconBadge } from '@/components/ui/icon-badge';
import { Link } from '@/components/ui/link';
import { Section } from '@/components/ui/section';
import type { SiteSettings } from '@/lib/cms/types';
import type { BlockProps, Tone } from '../types';
import { StepList } from './features';

export function DemoForm(props: BlockProps['DemoForm']) {
  return (
    <Section {...props} innerClass="demo-grid">
      <div>
        {props.eyebrow && <span className="eyebrow">{props.eyebrow}</span>}
        <h2>{props.heading}</h2>
        <p className="lead">{props.lead}</p>
        <StepList items={props.steps} stacked />
      </div>
      <div className="form-card">
        <LeadForm
          kind="demo"
          products={props.products.map((product) => product.text)}
          submitLabel={props.submitLabel}
          successTitle={props.successTitle}
          successText={props.successText}
        />
      </div>
    </Section>
  );
}

/** Address, phone, WhatsApp and email come from the site settings. */
export function ContactSection({
  puck,
  ...props
}: BlockProps['ContactSection'] & {
  puck?: { metadata?: { settings?: SiteSettings } };
}) {
  const settings = puck?.metadata?.settings;
  const details: [IconName, Tone, string, ReactNode][] = settings
    ? [
        [
          'pin',
          'orange',
          'Address',
          `Codeware Limited, ${settings.address}, Bangladesh`,
        ],
        [
          'whatsapp',
          'green',
          'Phone / WhatsApp',
          <>
            <a href={telHref(settings.phone)}>{settings.phone}</a> · WhatsApp{' '}
            <Link href={whatsappHref(settings.whatsapp)}>
              {settings.whatsapp}
            </Link>
          </>,
        ],
        [
          'mail',
          'navy',
          'Email',
          settings.email && (
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
          ),
        ],
        ['clock', 'orange', 'Business hours', props.hours],
      ]
    : [];
  return (
    <Section {...props} innerClass="demo-grid">
      <div>
        <ul className="contact-list">
          {details
            .filter(([, , , value]) => value)
            .map(([icon, tone, label, value]) => (
              <li key={label}>
                <IconBadge icon={icon} tone={tone} />
                <div>
                  <b>{label}</b>
                  <span>{value}</span>
                </div>
              </li>
            ))}
        </ul>
        {props.mapQuery && <MapEmbed query={props.mapQuery} />}
      </div>
      <div className="form-card">
        <h2>{props.formHeading}</h2>
        <LeadForm
          kind="contact"
          submitLabel={props.submitLabel}
          successTitle={props.successTitle}
          successText={props.successText}
        />
      </div>
    </Section>
  );
}
