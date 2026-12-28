import Image from 'next/image';
import { Icon } from '@/components/icon';
import { Link } from '@/components/ui/link';
import type { SiteSettings } from '@/lib/cms/types';
import { telHref } from './header';

export const whatsappHref = (number: string) =>
  `https://wa.me/${number.replace(/\D/g, '')}`;

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const social = (['facebook', 'linkedin', 'instagram'] as const).filter(
    (network) => settings[network]
  );
  return (
    <footer className="site-footer">
      <div className="wrap-c">
        <div className="fcols">
          <div>
            <Image
              src="/assets/img/logo-light.png"
              alt="CWHotelia"
              width={211}
              height={28}
            />
            <p style={{ maxWidth: 280 }}>{settings.footerText}</p>
            <div className="social">
              {social.map((network) => (
                <Link
                  key={network}
                  href={settings[network]}
                  aria-label={network[0]?.toUpperCase() + network.slice(1)}
                >
                  <Icon name={network} />
                </Link>
              ))}
            </div>
          </div>
          {settings.footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={telHref(settings.phone)}>{settings.phone}</a>
              </li>
              <li>
                <Link href={whatsappHref(settings.whatsapp)}>
                  WhatsApp: {settings.whatsapp}
                </Link>
              </li>
              {settings.email && (
                <li>
                  <a href={`mailto:${settings.email}`}>{settings.email}</a>
                </li>
              )}
              <li>{settings.address}</li>
            </ul>
          </div>
        </div>
        <div className="fbottom">
          <span>
            © {new Date().getFullYear()} {settings.copyright}
          </span>
          <span>
            {settings.legalLinks.map((link, i) => (
              <span key={link.label}>
                {i > 0 && ' · '}
                <Link href={link.href}>{link.label}</Link>
              </span>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
