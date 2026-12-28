import type { ReactNode } from 'react';

/**
 * Product screens drawn in HTML/CSS: no image downloads and sharp at any size.
 * They are decorative, so assistive tech gets one label instead of the fake UI.
 */
export function Art({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className} role="img" aria-label={label}>
      <div aria-hidden="true" className="contents">
        {children}
      </div>
    </div>
  );
}

export function BrowserMock({
  label,
  url,
  children,
}: {
  label: string;
  url: string;
  children: ReactNode;
}) {
  return (
    <Art label={label} className="mock">
      <div className="mock-bar">
        <i />
        <i />
        <i />
        <span>{url}</span>
      </div>
      {children}
    </Art>
  );
}
