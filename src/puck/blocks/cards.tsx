import Image from 'next/image';
import type { ReactNode } from 'react';
import { Icon } from '@/components/icon';
import { ButtonLink } from '@/components/ui/button-link';
import { IconBadge } from '@/components/ui/icon-badge';
import { Link } from '@/components/ui/link';
import { ItemTitle, Section, SectionHeading } from '@/components/ui/section';
import type { BlockProps } from '../types';

const COLUMNS = { two: 'cols-2', three: 'cols-3', four: 'cols-4' } as const;

export const Points = ({ items }: { items: { text: string }[] }) => (
  <ul className="tl">
    {items.map((item, i) => (
      <li key={i}>{item.text}</li>
    ))}
  </ul>
);

export function IconCards(props: BlockProps['IconCards']) {
  return (
    <Section {...props}>
      <SectionHeading {...props} />
      <div className={`grid ${COLUMNS[props.columns]}`}>
        {props.items.map((item, i) => (
          <div className="card" key={i}>
            <IconBadge {...item} />
            <ItemTitle section={props}>{item.title}</ItemTitle>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function ModuleCards(props: BlockProps['ModuleCards']) {
  return (
    <Section {...props}>
      <SectionHeading {...props} />
      <div className="grid cols-3">
        {props.items.map((item, i) => {
          const content = (
            <>
              <IconBadge {...item} />
              <ItemTitle section={props}>
                {item.title}{' '}
                {item.badge && <span className="badge-soon">{item.badge}</span>}
              </ItemTitle>
              <p>{item.text}</p>
            </>
          );
          return item.href ? (
            <Link key={i} className="card modcard" href={item.href}>
              {content}
              <span className="more">
                Learn more <Icon name="arrow-right" weight={2} />
              </span>
            </Link>
          ) : (
            <div key={i} className="card modcard is-soon">
              {content}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

type Solution = BlockProps['SolutionCards']['items'][number];

const Chips = ({ items }: { items: { text: string }[] }) => (
  <div className="chips">
    {items.map((item, i) => (
      <span className="chip" key={i}>
        {item.text}
      </span>
    ))}
  </div>
);

function SolutionCard({ item, title }: { item: Solution; title: ReactNode }) {
  if (item.look === 'wide') {
    return (
      <div className="card sol wide">
        <IconBadge {...item} />
        <div>
          <span className="who">{item.audience}</span>
          {title}
          <p>{item.text}</p>
          <Chips items={item.products} />
        </div>
        {item.href && <ButtonLink href={item.href} label={item.linkLabel} />}
      </div>
    );
  }
  const className = `card sol ${item.look === 'highlight' ? 'sol-highlight' : ''}`;
  const content = (
    <>
      <IconBadge {...item} />
      <span className="who">{item.audience}</span>
      {title}
      <p>{item.text}</p>
      {item.products.length > 0 && (
        <>
          <p className="sol-label">Key products</p>
          <Chips items={item.products} />
        </>
      )}
    </>
  );
  if (!item.href) return <div className={className}>{content}</div>;
  return (
    <Link className={className} href={item.href}>
      {content}
      <span className="more">
        {item.linkLabel} <Icon name="arrow-right" weight={2} />
      </span>
    </Link>
  );
}

export function SolutionCards(props: BlockProps['SolutionCards']) {
  return (
    <Section {...props}>
      <SectionHeading {...props} />
      <div
        className={`grid ${props.columns === 'two' ? 'two sol-large' : 'cols-3'}`}
      >
        {props.items.map((item, i) => (
          <SolutionCard
            key={i}
            item={item}
            title={<ItemTitle section={props}>{item.title}</ItemTitle>}
          />
        ))}
      </div>
    </Section>
  );
}

export function StatusCards(props: BlockProps['StatusCards']) {
  return (
    <Section {...props}>
      <SectionHeading {...props} />
      <div className="grid cols-2">
        {props.items.map((item, i) => (
          <div
            className={`card ${props.dashed ? 'soon-card' : 'channel'}`}
            key={i}
          >
            <IconBadge {...item} />
            <div>
              <span className={`tag ${item.status}`}>{item.tag}</span>
              <ItemTitle section={props}>{item.title}</ItemTitle>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function ListCards(props: BlockProps['ListCards']) {
  return (
    <Section {...props}>
      <SectionHeading {...props} />
      <div className="grid cols-2">
        {props.items.map((item, i) => (
          <div className={`card ${item.dark ? 'navy' : ''}`} key={i}>
            <IconBadge {...item} />
            <ItemTitle section={props}>{item.title}</ItemTitle>
            <p>{item.text}</p>
            <Points items={item.points} />
          </div>
        ))}
      </div>
    </Section>
  );
}

export function AddonCards(props: BlockProps['AddonCards']) {
  return (
    <Section {...props}>
      <SectionHeading {...props} />
      <div className="grid cols-3">
        {props.items.map((item, i) => (
          <div className="card addon-card" key={i}>
            <IconBadge icon={item.icon} />
            <div>
              <ItemTitle section={props}>{item.title}</ItemTitle>
              <p>{item.text}</p>
              <span className="ap">{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/** Text logos drawn in CSS for the launch customers; others use an uploaded image. */
function Wordmark({ name }: { name: string }) {
  switch (name) {
    case 'izimoove':
      return (
        <span className="wm">
          izi<span style={{ color: '#F98E22' }}>moove</span>
        </span>
      );
    case 'winrooms':
      return (
        <span className="wm wm-serif" style={{ color: '#2E3580' }}>
          win<i>rooms</i>
        </span>
      );
    case 'etripi.com':
      return (
        <span className="wm" style={{ color: '#0E7C86' }}>
          etripi<span style={{ color: '#F98E22' }}>.com</span>
        </span>
      );
    case 'Shada Pathor':
      return (
        <span className="wm wm-serif wm-stack" style={{ color: '#2E5B45' }}>
          Shada Pathor
          <small>HOTEL &amp; RESORT</small>
        </span>
      );
    default:
      return <span className="wm">{name}</span>;
  }
}

export function LogoStrip(props: BlockProps['LogoStrip']) {
  return (
    <Section {...props}>
      <SectionHeading {...props} />
      {props.label && <p className="logos-lbl">{props.label}</p>}
      <div className="logos">
        {props.items.map((item, i) => (
          <div key={i} role="img" aria-label={`${item.name} logo`}>
            {item.image?.src ? (
              <Image
                src={item.image.src}
                alt=""
                width={item.image.width}
                height={item.image.height}
                sizes="220px"
              />
            ) : (
              <Wordmark name={item.name} />
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

export function RelatedLinks(props: BlockProps['RelatedLinks']) {
  return (
    <Section {...props}>
      <div className="works">
        <span>{props.label}</span>
        {props.links.map((link, i) => (
          <Link key={i} href={link.href}>
            {link.label} <Icon name="arrow-right" weight={2} />
          </Link>
        ))}
      </div>
    </Section>
  );
}
