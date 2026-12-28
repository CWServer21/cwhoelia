import { Icon, type IconName } from '@/components/icon';
import type { Tone } from '@/puck/types';

const TONE_CLASS: Record<Tone, string> = {
  orange: '',
  navy: 'nv',
  green: 'gr',
};

export const IconBadge = ({
  icon,
  tone = 'orange',
}: {
  icon: IconName;
  tone?: Tone;
}) => (
  <span className={`ico ${TONE_CLASS[tone]}`}>
    <Icon name={icon} />
  </span>
);

export const CheckMark = () => (
  <span className="tick">
    <Icon name="check" weight={3} />
  </span>
);
