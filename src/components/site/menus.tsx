'use client';

import { usePathname } from 'next/navigation';
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { Icon } from '@/components/icon';

const clickedLink = (event: MouseEvent) =>
  event.target instanceof Element && event.target.closest('a') !== null;

/** Desktop "Products" menu: opens on hover, click or keyboard. */
export function DropdownMenu({
  label,
  paths,
  children,
}: {
  label: string;
  /** Pages inside the menu; the button is highlighted on them. */
  paths: string[];
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== 'Escape') return;
    setOpen(false);
    button.current?.focus();
  }

  return (
    <div
      ref={root}
      className={`dd ${paths.includes(pathname) ? 'active' : ''}`}
      data-open={open ? '' : undefined}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'mouse') return;
        clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'mouse') return;
        closeTimer.current = setTimeout(() => setOpen(false), 250);
      }}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={(event) => {
          // A mouse has already opened the menu by hovering; a click keeps it open.
          const byKeyboard = event.detail === 0;
          setOpen((value) => (byKeyboard ? !value : true));
        }}
      >
        {label} <Icon name="chevron-down" weight={2} />
      </button>
      <div
        className="dd-menu mega"
        onClick={(event) => clickedLink(event) && setOpen(false)}
      >
        {children}
      </div>
    </div>
  );
}

export function MobileMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="menu-btn"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen(!open)}
      >
        <Icon name="menu" weight={2} />
      </button>
      <nav
        id="mobile-nav"
        className="mobile-nav"
        aria-label="Mobile"
        data-open={open ? '' : undefined}
        onClick={(event) => clickedLink(event) && setOpen(false)}
        onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
      >
        {children}
      </nav>
    </>
  );
}
