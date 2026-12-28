import type { ReactNode } from 'react';
import type { HeadingFields, SectionFields } from '@/puck/types';

type Props = Partial<SectionFields> & {
  children: ReactNode;
  /** "wide" (1180px) for tables and plans, "normal" (1116px) for everything else */
  width?: 'normal' | 'wide';
  innerClass?: string;
};

export function Section({
  anchor,
  background = 'white',
  spacing = 'default',
  width = 'normal',
  innerClass = '',
  children,
}: Props) {
  const classes = [
    'section',
    background === 'paper' && 'bg-paper',
    spacing !== 'default' && `section-${spacing}`,
  ];
  return (
    <section
      className={classes.filter(Boolean).join(' ')}
      id={anchor || undefined}
    >
      <div
        className={`${width === 'wide' ? 'wrap' : 'wrap-c'} reveal ${innerClass}`}
      >
        {children}
      </div>
    </section>
  );
}

/** Item title: <h3> below a section heading, <h2> when the section has none. */
export function ItemTitle({
  section,
  children,
}: {
  section: Pick<HeadingFields, 'heading'>;
  children: ReactNode;
}) {
  return section.heading ? <h3>{children}</h3> : <h2>{children}</h2>;
}

export function SectionHeading({ eyebrow, heading, lead }: HeadingFields) {
  if (!eyebrow && !heading && !lead) return null;
  return (
    <div className="sh">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      {heading && <h2>{heading}</h2>}
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
