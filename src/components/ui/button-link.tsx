import { Icon } from '@/components/icon';
import type { Button } from '@/puck/types';
import { Link } from './link';

export function ButtonLink({
  label,
  href,
  variant = 'primary',
  arrow = variant === 'primary',
  className = '',
}: Partial<Button> & {
  label: string;
  href: string;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`}>
      {label} {arrow && <Icon name="arrow-right" weight={2} />}
    </Link>
  );
}

export const ButtonRow = ({ buttons }: { buttons: Button[] }) =>
  buttons.length > 0 && (
    <div className="btns">
      {buttons.map((button, i) => (
        <ButtonLink key={i} {...button} />
      ))}
    </div>
  );

/** "Learn more →" with hidden context, so the link makes sense on its own. */
export function MoreLink({
  href,
  label = 'Learn more',
  about,
}: {
  href: string;
  label?: string;
  about: string;
}) {
  return (
    <Link className="more" href={href}>
      {label} <Icon name="arrow-right" weight={2} />
      <span className="sr-only"> about {about}</span>
    </Link>
  );
}
