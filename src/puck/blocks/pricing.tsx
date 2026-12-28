import { Icon } from '@/components/icon';
import { ButtonLink } from '@/components/ui/button-link';
import { IconBadge } from '@/components/ui/icon-badge';
import { Section, SectionHeading } from '@/components/ui/section';
import type { BlockProps } from '../types';
import { Points } from './cards';

export function PricingPlans(props: BlockProps['PricingPlans']) {
  return (
    <Section {...props} width="wide">
      <h2 className="sr-only">Plans</h2>
      <div className="plans">
        {props.plans.map((plan, i) => (
          <article className={`plan ${plan.badge ? 'hl' : ''}`} key={i}>
            {plan.badge && <span className="tag pop">{plan.badge}</span>}
            <IconBadge {...plan} />
            <h3>{plan.name}</h3>
            <p className="who">{plan.audience}</p>
            <div className="price">
              <small>{plan.priceLabel}</small>
              <b>{plan.price}</b>
              <span>{plan.period}</span>
            </div>
            <p className="ptext">{plan.text}</p>
            <ButtonLink
              href={plan.ctaHref}
              label={plan.ctaLabel}
              variant={plan.badge ? 'primary' : 'outline'}
              arrow
            />
            <Points items={plan.points} />
          </article>
        ))}
      </div>
      {props.customTitle && (
        <div className="plan-wide">
          <IconBadge icon="plane" tone="navy" />
          <div>
            <span className="tag">{props.customTag}</span>
            <h3>{props.customTitle}</h3>
            <p>{props.customText}</p>
          </div>
          <div className="pw-price">
            <small>{props.customPriceLabel}</small>
            <b>{props.customPrice}</b>
            <ButtonLink href={props.customHref} label={props.customCta} />
          </div>
        </div>
      )}
      {props.note && <p className="note">{props.note}</p>}
    </Section>
  );
}

function CompareValue({ value }: { value: string }) {
  switch (value.trim().toLowerCase()) {
    case 'yes':
      return (
        <span className="yes" role="img" aria-label="Included">
          <Icon name="check" weight={3} />
        </span>
      );
    case 'no':
      return (
        <span className="no" role="img" aria-label="Not included">
          —
        </span>
      );
    case 'addon':
      return <span className="addon">Add-on</span>;
    case 'soon':
      return <span className="addon addon-soon">Soon</span>;
    default:
      return value;
  }
}

export function CompareTable(props: BlockProps['CompareTable']) {
  const { plans, rows } = props;
  return (
    <Section {...props} width="wide">
      <SectionHeading {...props} />
      <div
        className="cmp-wrap"
        role="region"
        aria-label="Plan comparison"
        tabIndex={0}
      >
        <table className="cmp">
          <thead>
            <tr>
              <th scope="col">Features</th>
              {plans.map((plan, i) => (
                <th
                  scope="col"
                  key={i}
                  className={plan.highlight ? 'hl' : undefined}
                >
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) =>
              row.kind === 'group' ? (
                <tr className="grp" key={r}>
                  <th colSpan={plans.length + 1} scope="colgroup">
                    {row.label}
                  </th>
                </tr>
              ) : (
                <tr key={r}>
                  <th scope="row">{row.label}</th>
                  {plans.map((plan, i) => (
                    <td key={i} className={plan.highlight ? 'hl' : undefined}>
                      <CompareValue value={row.values[i]?.value ?? 'no'} />
                    </td>
                  ))}
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
