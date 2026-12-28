import type { ComponentType } from 'react';
import { Icon } from '@/components/icon';
import * as Mini from './minis';
import * as Screen from './screens';

/** Illustrations for heroes and carousel slides, selectable in the CMS. */
const HERO_ART = {
  hotelSite: Screen.HotelSite,
  marketplace: Screen.MarketplaceSite,
  pos: Screen.PosScreen,
  stayView: Screen.StayView,
  payroll: Screen.PayrollScreen,
  syncHub: Screen.SyncHub,
  building: Screen.HotelBuilding,
  phones: Screen.TwoPhones,
  hotelSiteWithBooking: () => (
    <div className="combo">
      <Screen.HotelSite />
      <div className="be-float">
        <Mini.BookingCard />
      </div>
    </div>
  ),
  hotelSiteWithPhone: () => (
    <div className="combo">
      <Screen.HotelSite />
      <Screen.HotelPhone />
    </div>
  ),
  marketplaceWithPhone: () => (
    <div className="combo">
      <Screen.MarketplaceSite />
      <Screen.BookingPhone />
    </div>
  ),
  phonesPanel: () => (
    <div className="phones-hero">
      <Screen.TwoPhones />
    </div>
  ),
} satisfies Record<string, ComponentType>;

/** Small cards shown beside feature lists, selectable in the CMS. */
const MINI_ART = {
  booking: Mini.BookingCard,
  partnerDashboard: Mini.PartnerDashboard,
  websiteAdmin: Mini.WebsiteAdmin,
  arrivals: Mini.Arrivals,
  folio: Mini.Folio,
  rateCalendar: Mini.RateCalendar,
  housekeeping: Mini.HousekeepingBoard,
  posOrder: Mini.PosOrder,
  stock: Mini.StockMovement,
  revenue: Mini.RevenueChart,
  floorPlan: Mini.FloorPlan,
  approvals: Mini.Approvals,
  commission: Mini.Commission,
  none: () => null,
} satisfies Record<string, ComponentType>;

export type HeroArt = keyof typeof HERO_ART;
export type MiniArt = keyof typeof MINI_ART;
export const heroArtNames = Object.keys(HERO_ART) as HeroArt[];
export const miniArtNames = Object.keys(MINI_ART) as MiniArt[];

export function HeroIllustration({ name }: { name: HeroArt }) {
  const Component = HERO_ART[name];
  return <Component />;
}

export function MiniIllustration({ name }: { name: MiniArt }) {
  const Component = MINI_ART[name];
  return <Component />;
}

/** The same screens, framed for the home page carousel. */
export function SlideIllustration({ name }: { name: HeroArt }) {
  const art = <HeroIllustration name={name} />;
  if (name === 'hotelSite') {
    return (
      <div className="art-combo">
        <div className="sc-site">{art}</div>
        <div className="fchip" style={{ left: '7%', top: '28%' }}>
          <span className="tick">
            <Icon name="check" weight={3} />
          </span>{' '}
          Booked direct · no commission
        </div>
      </div>
    );
  }
  if (name === 'syncHub') return <div className="sc-hub">{art}</div>;
  if (name === 'building' || name === 'phones') return art;
  return <div className="sc-site">{art}</div>;
}
