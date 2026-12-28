'use client';

import { useId } from 'react';

/** Text field with a live length check against what Google usually shows. */
export function SeoInput({
  label,
  value = '',
  onChange,
  min,
  max,
  multiline,
}: {
  label: string;
  value?: string;
  onChange: (value: string) => void;
  min: number;
  max: number;
  multiline?: boolean;
}) {
  const id = useId();
  const length = value.length;
  const hint =
    length === 0
      ? 'Missing'
      : length < min
        ? 'A bit short'
        : length > max
          ? 'May be cut off in search results'
          : 'Good length';
  const good = length >= min && length <= max;
  const Input = multiline ? 'textarea' : 'input';
  return (
    <div className="cms-field">
      <label htmlFor={id}>{label}</label>
      <Input
        id={id}
        value={value}
        aria-describedby={`${id}-hint`}
        onChange={(event) => onChange(event.target.value)}
      />
      <small id={`${id}-hint`} className={good ? 'cms-good' : 'cms-warn'}>
        {length}/{max} · {hint}
      </small>
    </div>
  );
}
