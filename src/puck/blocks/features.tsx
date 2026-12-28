import { MiniIllustration } from '@/components/illustrations';
import { ButtonLink } from '@/components/ui/button-link';
import { IconBadge } from '@/components/ui/icon-badge';
import { Section, SectionHeading } from '@/components/ui/section';
import type { BlockProps } from '../types';

const FeatureItems = ({
  items,
  wide,
}: {
  items: BlockProps['FeatureList']['items'];
  wide?: boolean;
}) => (
  <div className={`flist ${wide ? 'flist-wide' : ''}`}>
    {items.map((item, i) => (
      <div className="fitem" key={i}>
        <b>{item.title}</b>
        <span>
          {item.text}{' '}
          {item.badge && <span className="badge-soon">{item.badge}</span>}
        </span>
      </div>
    ))}
  </div>
);

export function FeatureList(props: BlockProps['FeatureList']) {
  return (
    <Section {...props}>
      <SectionHeading {...props} />
      <FeatureItems items={props.items} wide />
    </Section>
  );
}

export function FeatureSplit(props: BlockProps['FeatureSplit']) {
  return (
    <Section {...props} innerClass="split">
      <div className="intro">
        {props.eyebrow && <span className="eyebrow">{props.eyebrow}</span>}
        <h2>{props.heading}</h2>
        <p className="lead">{props.lead}</p>
        <MiniIllustration name={props.art} />
      </div>
      <FeatureItems items={props.items} />
    </Section>
  );
}

export const StepList = ({
  items,
  stacked,
}: {
  items: { title: string; text: string }[];
  stacked?: boolean;
}) => (
  <ol className={`steps ${stacked ? 'steps-stacked' : ''}`}>
    {items.map((item, i) => (
      <li className="step" key={i}>
        <span className="n" aria-hidden="true">
          {i + 1}
        </span>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </li>
    ))}
  </ol>
);

export function Steps(props: BlockProps['Steps']) {
  return (
    <Section {...props}>
      <SectionHeading {...props} />
      <StepList items={props.items} />
    </Section>
  );
}

export function Challenge(props: BlockProps['Challenge']) {
  return (
    <Section {...props} innerClass="challenge">
      <div>
        {props.eyebrow && <span className="eyebrow">{props.eyebrow}</span>}
        <h2>{props.heading}</h2>
        <p className="lead">{props.lead}</p>
      </div>
      <div className="scatter">
        {props.items.map((item, i) => (
          <div key={i}>
            <IconBadge {...item} />
            <span>
              <b>{item.title}</b>
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Mission(props: BlockProps['Mission']) {
  return (
    <Section {...props}>
      <div className="mission on-navy">
        <div>
          <span className="eyebrow">{props.missionLabel}</span>
          <p className="quote">{props.mission}</p>
        </div>
        <div>
          <span className="eyebrow">{props.aboutLabel}</span>
          <h2>{props.aboutTitle}</h2>
          <p>{props.aboutText}</p>
        </div>
      </div>
    </Section>
  );
}

export function ClosingCta(props: BlockProps['ClosingCta']) {
  return (
    <section className="closing">
      <div className="wrap-c reveal">
        <div className="box on-navy">
          <div>
            <h2>{props.heading}</h2>
            <p>{props.text}</p>
          </div>
          <ButtonLink href={props.ctaHref} label={props.ctaLabel} />
        </div>
      </div>
    </section>
  );
}
