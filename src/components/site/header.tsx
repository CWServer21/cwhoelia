import Image from 'next/image';
import { Icon } from '@/components/icon';
import { IconBadge } from '@/components/ui/icon-badge';
import { Link } from '@/components/ui/link';
import type { SiteSettings } from '@/lib/cms/types';
import { DropdownMenu, MobileMenu } from './menus';
import { NavLink } from './nav-link';

const pathOf = (href: string) => href.split('#')[0] ?? href;

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  const { menuGroups, navLinks } = settings;
  const menuPaths = menuGroups.flatMap((group) =>
    [...group.items, ...group.modules].map((item) => pathOf(item.href))
  );

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span className="tagline">{settings.tagline}</span>
          <span className="contact">
            <a href={telHref(settings.phone)}>{settings.phone}</a>
            {settings.email && (
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            )}
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap">
          <Link className="brand" href="/" aria-label="CWHotelia home">
            <Image
              src="/assets/img/logo.png"
              alt="CWHotelia"
              width={226}
              height={30}
              loading="eager"
            />
          </Link>
          <nav className="nav" aria-label="Main">
            <DropdownMenu label={settings.menuLabel} paths={menuPaths}>
              {menuGroups.map((group) => (
                <div key={group.title}>
                  <p className="dd-h">{group.title}</p>
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={
                        group.modules.length > 0 ? 'pms-main' : undefined
                      }
                    >
                      <IconBadge icon={item.icon} tone={item.tone} />
                      <span>
                        <b>
                          {item.label}{' '}
                          {item.badge && <em className="new">{item.badge}</em>}
                        </b>
                        <small>{item.description}</small>
                      </span>
                    </Link>
                  ))}
                  {group.modules.length > 0 && (
                    <div className="dd-mods">
                      {group.modules.map((item) => (
                        <Link key={item.label} href={item.href}>
                          <span className="mi">
                            <Icon name={item.icon} />
                          </span>
                          {item.label}{' '}
                          {item.badge && (
                            <span className="badge-soon">{item.badge}</span>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </DropdownMenu>
            {navLinks.map((link) => (
              <NavLink key={link.label} {...link} />
            ))}
          </nav>
          <Link className="btn btn-primary header-cta" href={settings.ctaHref}>
            {settings.ctaLabel}
          </Link>
          <MobileMenu>
            <Link href="/">Home</Link>
            {menuGroups.map((group) => (
              <div key={group.title}>
                <span className="mh-lbl">{group.title}</span>
                {group.items.map((item) => (
                  <Link key={item.href} className="sub" href={item.href}>
                    {item.label}
                  </Link>
                ))}
                {group.modules.map((item) => (
                  <Link key={item.label} className="sub sub2" href={item.href}>
                    {item.label}{' '}
                    {item.badge && (
                      <span className="badge-soon">{item.badge}</span>
                    )}
                  </Link>
                ))}
              </div>
            ))}
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            ))}
            <Link className="btn btn-primary" href={settings.ctaHref}>
              {settings.ctaLabel}
            </Link>
          </MobileMenu>
        </div>
      </header>
    </>
  );
}
