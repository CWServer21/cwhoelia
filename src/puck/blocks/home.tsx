import { ButtonLink, MoreLink } from '@/components/ui/button-link';
import { IconBadge } from '@/components/ui/icon-badge';
import { Link } from '@/components/ui/link';
import { Section, SectionHeading } from '@/components/ui/section';
import type { IconName } from '@/components/icon';
import type { BlockProps } from '../types';
import { Points } from './cards';

const GroupTitle = ({
  icon,
  title,
  text,
}: {
  icon: IconName;
  title: string;
  text: string;
}) => (
  <div className="pgroup">
    <IconBadge icon={icon} />
    <div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  </div>
);

export function ProductShowcase(props: BlockProps['ProductShowcase']) {
  return (
    <Section {...props}>
      <SectionHeading {...props} />
      <GroupTitle
        icon="front-desk"
        title={props.operateTitle}
        text={props.operateText}
      />
      <div className="pms-show">
        <div className="pms-l">
          <span className="tag">{props.panelTag}</span>
          <h3>{props.panelTitle}</h3>
          <p className="psub">{props.panelSubtitle}</p>
          <p>{props.panelText}</p>
          <ButtonLink href={props.panelHref} label={props.panelCta} />
        </div>
        <div className="pms-r">
          {props.modules.map((item, i) => (
            <Link
              key={i}
              className={`pmod ${item.badge ? 'is-soon' : ''}`}
              href={item.href}
            >
              <IconBadge icon={item.icon} />
              <b>{item.title}</b>
              <small>{item.text}</small>{' '}
              {item.badge && <span className="badge-soon">{item.badge}</span>}
            </Link>
          ))}
        </div>
      </div>
      <GroupTitle icon="coin" title={props.sellTitle} text={props.sellText} />
      <div className="grid cols-4 sell">
        {props.products.map((item, i) => (
          <article className="card pcard" key={i}>
            <div className="top">
              <IconBadge {...item} />
              <span className="tag">{item.tag}</span>
            </div>
            <h3>
              {item.title} {item.badge && <em className="new">{item.badge}</em>}
            </h3>
            <p className="psub">{item.subtitle}</p>
            <p>{item.text}</p>
            <Points items={item.points} />
            <MoreLink href={item.href} about={item.title} />
          </article>
        ))}
      </div>
    </Section>
  );
}

const Flow = ({ text }: { text: string }) => (
  <div className="flowline">
    <span>{text}</span>
  </div>
);

export function Ecosystem(props: BlockProps['Ecosystem']) {
  return (
    <Section {...props}>
      <SectionHeading {...props} />
      <div className="arch">
        <div className="arch-lbl">{props.topLabel}</div>
        <div className="arch-row arch-auto">
          {props.channels.map((item, i) => (
            <div className="node" key={i}>
              <IconBadge {...item} />
              <b>{item.title}</b>
              <small>
                {item.text}{' '}
                {item.badge && <span className="badge-soon">{item.badge}</span>}
              </small>
            </div>
          ))}
        </div>
        <Flow text={props.topFlow} />
        <div className="node core">
          <b>{props.coreTitle}</b>
          <small>{props.coreText}</small>
          <div className="modules">
            {props.modules.map((item, i) => (
              <span key={i}>{item.text}</span>
            ))}
          </div>
        </div>
        <Flow text={props.bottomFlow} />
        <div className="arch-lbl">{props.bottomLabel}</div>
        <div className="arch-row arch-auto">
          {props.users.map((item, i) => (
            <div className="node" key={i}>
              <b>{item.title}</b>
              <small>{item.text}</small>
            </div>
          ))}
        </div>
        {props.note && <p className="note">{props.note}</p>}
      </div>
    </Section>
  );
}
