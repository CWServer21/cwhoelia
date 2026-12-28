import type { CSSProperties } from 'react';
import { Icon, type IconName } from '@/components/icon';
import { Art, BrowserMock } from './mock';

export function HotelSite() {
  const rooms = [
    ['ph2', 'Deluxe Garden', '6,500'],
    ['ph3', 'Family Cottage', '9,200'],
    ['ph4', 'Hill Suite', '12,800'],
  ];
  return (
    <BrowserMock label="Hotel website home page" url="www.yourhotel.com">
      <div className="hs-nav">
        <b>Green Hill Resort</b>
        <span>Rooms · Dining · Events · Offers · Gallery · Contact</span>
        <em>Book Now</em>
      </div>
      <div className="hs-hero">
        <span className="slot">Hotel hero photo</span>
        <small style={{ opacity: 0.85 }}>Sreemangal · Tea gardens</small>
        <b>Wake up among the tea hills</b>
      </div>
      <div className="hs-bar">
        <div>
          <small>Check-in</small>20 Dec
        </div>
        <div>
          <small>Check-out</small>22 Dec
        </div>
        <div>
          <small>Guests</small>2 adults
        </div>
        <div className="go">Check rates</div>
      </div>
      <div className="hs-rooms">
        {rooms.map(([photo, name, price]) => (
          <div key={name}>
            <div className={`im ${photo}`} />
            <p>
              {name}
              <small>from ৳ {price}</small>
            </p>
          </div>
        ))}
      </div>
    </BrowserMock>
  );
}

export function MarketplaceSite() {
  const hotels = [
    ['ph1', '−25%', 'Sea Pearl Resort', '★★★★★ · Free cancellation', '9,800'],
    ['ph2', 'Late escape', 'Tea Valley Lodge', '★★★★ · Pay at hotel', '6,200'],
    ['ph3', '', 'Ocean Grand', '★★★★ · Taxes included', '7,500'],
  ];
  return (
    <BrowserMock
      label="Booking marketplace search results"
      url="yourtravelbrand.com"
    >
      <div className="be-top">
        <b>Find your next stay</b>
        <small>Hotels, resorts and tours from partners across Bangladesh</small>
        <div className="be-tabs">
          <span className="on">Hotels</span>
          <span>Tours</span>
          <span>Bus</span>
          <span>Flights · soon</span>
        </div>
        <div className="be-search">
          <div>
            <small>Destination</small>Cox’s Bazar
          </div>
          <div>
            <small>Dates</small>12–14 Dec
          </div>
          <div>
            <small>Guests</small>2 adults · 1 room
          </div>
          <div className="go">Search</div>
        </div>
      </div>
      <div className="be-body">
        <div className="t">
          148 properties found <span>Sort: Recommended ▾</span>
        </div>
        <div className="hcs">
          {hotels.map(([photo, deal, name, terms, price]) => (
            <div className="hc" key={name}>
              <div className={`im ${photo}`}>{deal && <em>{deal}</em>}</div>
              <div className="tx">
                <b>{name}</b>
                <span>{terms}</span>
                <i>
                  ৳ {price} <span>/night</span>
                </i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BrowserMock>
  );
}

export function PosScreen() {
  const menu = [
    ['ph4', 'Kacchi Biryani', '650'],
    ['ph3', 'Beef Tehari', '420'],
    ['ph2', 'Garden Salad', '280'],
    ['ph1', 'Fish Curry', '520'],
    ['ph2', 'Mint Lemonade', '180'],
    ['ph4', 'Chicken Grill', '590'],
    ['ph3', 'Café Latte', '220'],
    ['ph1', 'Firni', '150'],
  ];
  const order = [
    ['2 × Kacchi Biryani', '1,300'],
    ['1 × Fish Curry', '520'],
    ['3 × Mint Lemonade', '540'],
    ['1 × Firni', '150'],
  ];
  return (
    <BrowserMock
      label="Restaurant POS order screen"
      url="app.cwhotelia.com/pos/terrace"
    >
      <div className="posm">
        <div className="posl">
          <div className="ptabs">
            <span className="on">Dine-in</span>
            <span>Takeaway</span>
            <span>Room service</span>
          </div>
          <div className="pcats">
            <span className="on">All</span>
            <span>Breakfast</span>
            <span>Mains</span>
            <span>Drinks</span>
            <span>Desserts</span>
          </div>
          <div className="pitems">
            {menu.map(([photo, name, price]) => (
              <div key={name}>
                <div className={`im ${photo}`} />
                <b>{name}</b>
                <span>৳ {price}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="posr">
          <div className="pt">
            <b>Table T-07</b>
            <small>Order #2381 · 3 guests</small>
          </div>
          <div className="pol">
            {order.map(([item, price]) => (
              <div key={item}>
                <span>{item}</span>
                <b>{price}</b>
              </div>
            ))}
          </div>
          <div className="ptot">
            <div>
              <span>Subtotal</span>
              <span>2,510</span>
            </div>
            <div>
              <span>Service 10% · VAT 5%</span>
              <span>389</span>
            </div>
            <div className="g">
              <span>Total</span>
              <span>৳ 2,899</span>
            </div>
          </div>
          <div className="pbtn">
            <span>Charge to room</span>
            <span>Split</span>
            <span>Kitchen</span>
            <span className="p">Quick pay</span>
          </div>
        </div>
      </div>
    </BrowserMock>
  );
}

const APP_SIDEBAR = (active: number, count: number) => (
  <div className="side">
    <i className="lg" />
    {Array.from({ length: count }, (_, i) => (
      <i key={i} className={i === active ? 'on' : undefined} />
    ))}
  </div>
);

/** Bar position in the 9-day timeline (first column is 54px wide). */
const stay = (start: number, days: number): CSSProperties => ({
  left: `calc(54px + (100% - 54px) * ${start}/9 + 3px)`,
  width: `calc((100% - 54px) * ${days}/9 - 6px)`,
});

export function StayView() {
  const days = [
    'Thu 10',
    'Fri 11',
    'Sat 12',
    'Sun 13',
    'Mon 14',
    'Tue 15',
    'Wed 16',
    'Thu 17',
    'Fri 18',
  ];
  const rooms: [string, [string, number, number, string][]][] = [
    ['101', [['a', 0, 3, '[Guest] · 3N']]],
    ['102', [['b', 1, 4, 'Family · 2 rooms']]],
    [
      '103',
      [
        ['c', 0, 2, 'Walk-in'],
        ['a', 4, 3, 'OTA · 3N'],
      ],
    ],
    ['104', [['d', 2, 5, 'Company · ACME Ltd']]],
    [
      '201',
      [
        ['a', 0, 1, 'Day use'],
        ['b', 3, 3, '[Guest]'],
      ],
    ],
    ['202', [['c', 5, 4, 'Group · Tour 12']]],
    ['203', [['b', 0, 6, '[Guest] · 6N']]],
  ];
  const occupancy = [71, 78, 86, 92, 88, 74, 69, 72, 81];
  return (
    <BrowserMock
      label="Stay View: rooms by date"
      url="app.cwhotelia.com/stay-view"
    >
      <div className="app">
        {APP_SIDEBAR(1, 5)}
        <div className="main">
          <div className="mh">
            <b>Stay View</b>
            <span>December 2026 ▾ · Assign room</span>
          </div>
          <div className="stay">
            <div className="sr h">
              <div>Room</div>
              {days.map((day) => (
                <div key={day}>{day}</div>
              ))}
            </div>
            {rooms.map(([room, bookings]) => (
              <div className="sr" key={room}>
                <div>{room}</div>
                {days.map((day) => (
                  <div key={day} />
                ))}
                {bookings.map(([tone, start, length, name]) => (
                  <span
                    key={name}
                    className={`bk ${tone}`}
                    style={stay(start, length)}
                  >
                    {name}
                  </span>
                ))}
              </div>
            ))}
            <div className="occ">
              <div>Occupancy</div>
              {occupancy.map((value, i) => (
                <div key={i}>{value}%</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </BrowserMock>
  );
}

export function PayrollScreen() {
  const kpis = [
    ['Employees', '86'],
    ['Present days', '96%'],
    ['Overtime', '142 h'],
    ['Net payable', '৳ 18.6L'],
  ];
  const staff = [
    ['Front Office', '24,000', '3,450', '26,950', 'g', 'Paid'],
    ['Housekeeping', '14,500', '2,100', '16,100', 'g', 'Paid'],
    ['Kitchen', '18,000', '4,280', '21,780', 'o', 'Review'],
    ['F&B Service', '15,500', '3,900', '19,400', 'b', 'Bank'],
    ['Maintenance', '16,000', '1,200', '17,200', 'b', 'bKash'],
  ];
  return (
    <BrowserMock
      label="Monthly payroll summary"
      url="app.cwhotelia.com/hr/payroll"
    >
      <div className="app">
        {APP_SIDEBAR(2, 4)}
        <div className="main">
          <div className="mh">
            <b>Payroll · November 2026</b>
            <span>Status: Ready to review</span>
          </div>
          <div className="kpis">
            {kpis.map(([label, value]) => (
              <div className="kpi" key={label}>
                <small>{label}</small>
                <b>{value}</b>
              </div>
            ))}
          </div>
          <table className="ptable">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th className="r">Basic</th>
                <th className="r">OT + SC</th>
                <th className="r">Net pay</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {staff.map(([team, basic, extra, net, tone, status], i) => (
                <tr key={team}>
                  <td>[Employee {i + 1}]</td>
                  <td>{team}</td>
                  <td className="r">{basic}</td>
                  <td className="r">{extra}</td>
                  <td className="r">
                    <b>{net}</b>
                  </td>
                  <td>
                    <span className={`st ${tone}`}>{status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </BrowserMock>
  );
}

function Phone({
  title,
  subtitle,
  cards,
  footer,
}: {
  title: string;
  subtitle: string;
  cards: string[][];
  footer: 'actions' | 'tabs';
}) {
  return (
    <div className="phone" aria-hidden="true">
      <div className="scr">
        <div className="pt">
          <b>{title}</b>
          <span>{subtitle}</span>
        </div>
        <div className="ps">Search dates and guests</div>
        {cards.map(([photo, name, detail]) => (
          <div className="pc" key={name}>
            <div className={`im ${photo}`} />
            <div className="t">
              <b>{name}</b>
              <small>{detail}</small>
            </div>
          </div>
        ))}
        {footer === 'actions' ? (
          <div className="mbar">
            <span>Call</span>
            <span className="w">WhatsApp</span>
            <span className="b">Book</span>
          </div>
        ) : (
          <div className="pnav">
            <i className="on" />
            <i />
            <i />
            <i />
          </div>
        )}
      </div>
    </div>
  );
}

export const HotelPhone = () => (
  <Phone
    title="Green Hill Resort"
    subtitle="Sreemangal"
    footer="actions"
    cards={[
      ['ph2', 'Deluxe Garden', 'from ৳ 6,500'],
      ['ph3', 'Family Cottage', 'from ৳ 9,200'],
      ['ph4', 'Hill Suite', 'from ৳ 12,800'],
    ]}
  />
);

export const BookingPhone = () => (
  <Phone
    title="Hi, [Guest name]"
    subtitle="Where to next?"
    footer="tabs"
    cards={[
      ['ph2', 'Hillside Retreat', 'Sylhet · ৳ 5,400'],
      ['ph1', 'Saint Martin Bay', 'Saint Martin · ৳ 4,900'],
      ['ph4', 'Bandarban Hills Tour', '3 days · ৳ 12,000'],
    ]}
  />
);

export const TwoPhones = () => (
  <Art label="Hotel app and booking app on two phones" className="phones2">
    <div>
      <span className="plabel">Hotel app</span>
      <HotelPhone />
    </div>
    <div>
      <span className="plabel">Booking app</span>
      <BookingPhone />
    </div>
  </Art>
);

export function SyncHub() {
  const nodes: [IconName, string, string, string, CSSProperties][] = [
    [
      'building',
      '',
      'CWHotelia PMS',
      'Rates · rooms · bookings',
      { left: '6%', top: '8%' },
    ],
    ['globe', 'gr', 'Booking Engine', 'Connected', { left: '60%', top: '4%' }],
    [
      'browser',
      '',
      'Hotel Website',
      'Direct bookings',
      { left: '2%', top: '74%' },
    ],
    [
      'sync',
      'nv',
      'Online travel agencies',
      'Coming soon',
      { left: '56%', top: '78%' },
    ],
  ];
  return (
    <Art
      label="Channel Manager keeps PMS, Booking Engine and channels in sync"
      className="hub"
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <g
          stroke="#C9BCA9"
          strokeWidth=".4"
          strokeDasharray="1.4 1.2"
          fill="none"
        >
          <path d="M50 50L22 15M50 50L76 12M50 50L18 82M50 50L78 86" />
        </g>
      </svg>
      <div className="core">
        <b>
          Channel
          <br />
          Manager
        </b>
        <small>One inventory</small>
      </div>
      {nodes.map(([icon, tone, name, note, position]) => (
        <div className="sat" style={position} key={name}>
          <span className={`ico ${tone}`}>
            <Icon name={icon} />
          </span>
          <span>
            {name}
            <small>{note}</small>
          </span>
        </div>
      ))}
      <span className="pill" style={{ left: '34%', top: '30%' }}>
        Rates ✓
      </span>
      <span className="pill" style={{ left: '58%', top: '62%' }}>
        Booking ✓
      </span>
    </Art>
  );
}

const CLEAN = '#2FA36B';
const OCCUPIED = '#1E2468';
const DUE_OUT = '#F98E22';
const DIRTY = '#E25C4B';
const OUT_OF_ORDER = '#B8BDD0';

export function HotelBuilding() {
  const floors = [
    [CLEAN, OCCUPIED, OCCUPIED, DIRTY, CLEAN, DUE_OUT],
    [OCCUPIED, CLEAN, OCCUPIED, OUT_OF_ORDER, OCCUPIED, CLEAN],
    [DUE_OUT, OCCUPIED, CLEAN, OCCUPIED, DIRTY, OCCUPIED],
    [CLEAN, OCCUPIED, OCCUPIED, CLEAN, DUE_OUT, OCCUPIED],
  ];
  const legend = [
    [CLEAN, 'Clean'],
    [OCCUPIED, 'Occupied'],
    [DUE_OUT, 'Due out'],
    [DIRTY, 'Dirty'],
  ];
  return (
    <>
      <svg
        viewBox="0 0 460 380"
        className="hotel-svg"
        role="img"
        aria-label="Every room of the hotel with its live status"
      >
        <ellipse
          cx="230"
          cy="352"
          rx="210"
          ry="14"
          fill={OCCUPIED}
          opacity=".08"
        />
        <rect
          x="70"
          y="60"
          width="320"
          height="292"
          rx="10"
          fill="#fff"
          stroke="#E3E6F0"
          strokeWidth="2"
        />
        <rect x="70" y="60" width="320" height="22" rx="10" fill={OCCUPIED} />
        <rect x="70" y="72" width="320" height="10" fill={OCCUPIED} />
        <rect x="170" y="22" width="120" height="40" rx="8" fill={DUE_OUT} />
        <text
          x="230"
          y="48"
          textAnchor="middle"
          fontWeight="700"
          fontSize="16"
          fill={OCCUPIED}
          letterSpacing="3"
        >
          HOTEL
        </text>
        {floors.map((rooms, floor) =>
          rooms.map((fill, room) => (
            <rect
              key={`${floor}-${room}`}
              x={92 + room * 44}
              y={96 + floor * 52}
              width="30"
              height="34"
              rx="4"
              fill={fill}
            />
          ))
        )}
        <rect x="206" y="306" width="48" height="46" rx="6" fill={OCCUPIED} />
        <rect x="190" y="298" width="80" height="8" rx="3" fill={DUE_OUT} />
        <circle cx="38" cy="300" r="26" fill={CLEAN} opacity=".85" />
        <rect x="35" y="320" width="6" height="32" fill="#7A5A3A" />
        <circle cx="424" cy="296" r="30" fill={CLEAN} opacity=".85" />
        <rect x="421" y="320" width="6" height="32" fill="#7A5A3A" />
      </svg>
      <div className="legend" aria-hidden="true">
        {legend.map(([color, label]) => (
          <span key={label}>
            <i style={{ background: color }} />
            {label}
          </span>
        ))}
      </div>
    </>
  );
}
