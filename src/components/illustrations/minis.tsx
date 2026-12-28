import type { ReactNode } from 'react';

type StatusTone = 'g' | 'o' | 'b';
type Status = [text: string, tone: StatusTone];
type Row = {
  label: string;
  sub?: string;
  value?: string;
  good?: boolean;
  status?: Status;
};

function MiniCard({
  title,
  status,
  rows = [],
  total,
  children,
}: {
  title: string;
  status: Status;
  rows?: Row[];
  total?: [label: string, value: string];
  children?: ReactNode;
}) {
  return (
    <div className="mini-mock" aria-hidden="true">
      <div className="mt">
        <b>{title}</b>
        <span className={`st ${status[1]}`}>{status[0]}</span>
      </div>
      {rows.map((row, i) => (
        <div className="row" key={i}>
          {row.sub ? (
            <span>
              <b>{row.label}</b>
              <br />
              <small>{row.sub}</small>
            </span>
          ) : (
            <span>{row.label}</span>
          )}
          {row.status && (
            <span className={`st ${row.status[1]}`}>{row.status[0]}</span>
          )}
          {row.value && (
            <b style={row.good ? { color: 'var(--success)' } : undefined}>
              {row.value}
            </b>
          )}
        </div>
      ))}
      {total && (
        <div className="tot">
          <span>{total[0]}</span>
          <span>{total[1]}</span>
        </div>
      )}
      {children}
    </div>
  );
}

export const BookingCard = () => (
  <MiniCard
    title="Booking confirmed"
    status={['Paid 50%', 'g']}
    rows={[
      { label: 'Booking no.', value: 'BK-2612-08841' },
      { label: 'Sea Pearl Resort · Deluxe × 2', value: '৳ 39,200' },
      { label: 'Coupon WINTER10', value: '− ৳ 3,920', good: true },
      { label: 'Taxes & service', value: '৳ 5,292' },
    ]}
    total={['Total', '৳ 40,572']}
  />
);

export const PartnerDashboard = () => (
  <MiniCard title="Partner dashboard" status={['Last 30 days', 'b']}>
    <div
      className="kpis"
      style={{ gridTemplateColumns: '1fr 1fr', gap: 10, margin: 0 }}
    >
      {[
        ['Bookings', '146', '▲ 18%'],
        ['Page score', '86%'],
        ['Review score', '8.7'],
        ['Next payout', '৳ 3.2L'],
      ].map(([label, value, change]) => (
        <div className="kpi" key={label}>
          <small>{label}</small>
          <b>{value}</b>
          {change && <em>{change}</em>}
        </div>
      ))}
    </div>
  </MiniCard>
);

export const WebsiteAdmin = () => (
  <MiniCard
    title="Website admin"
    status={['Published', 'g']}
    rows={[
      { label: 'Home · Image slider', status: ['5 slides', 'b'] },
      { label: 'Rooms & Suites', status: ['From PMS', 'g'] },
      { label: 'Special Offers', status: ['2 active', 'o'] },
      { label: 'Blog', status: ['12 posts', 'b'] },
    ]}
  />
);

export const Arrivals = () => (
  <MiniCard
    title="Arrivals · Today"
    status={['18', 'b']}
    rows={[
      {
        label: '[Guest name]',
        sub: 'Deluxe King · 3 nights · Direct',
        status: ['Checked in', 'g'],
      },
      {
        label: '[Guest name]',
        sub: 'Family Suite · 2 rooms · OTA',
        status: ['2:00 pm', 'b'],
      },
      {
        label: 'ACME Ltd',
        sub: '4 rooms · Company billing',
        status: ['Due out', 'o'],
      },
      {
        label: '[Guest name]',
        sub: 'Day use · 4 hours',
        status: ['11:00 am', 'b'],
      },
    ]}
  />
);

export const Folio = () => (
  <MiniCard
    title="Folio · Room 104"
    status={['2 folios', 'b']}
    rows={[
      { label: 'Room charge · 3 nights', value: '৳ 19,500' },
      { label: 'Minibar', value: '৳ 1,250' },
      { label: 'Restaurant · charged to room', value: '৳ 2,899' },
      { label: 'Advance · mobile wallet', value: '− ৳ 10,000', good: true },
      { label: 'Card payment', value: '− ৳ 8,000', good: true },
    ]}
    total={['Balance due', '৳ 5,649']}
  />
);

export const PosOrder = () => (
  <MiniCard
    title="Table T-07 · Order #2381"
    status={['Dine-in', 'o']}
    rows={[
      { label: '2 × Kacchi Biryani', value: '1,300' },
      { label: '1 × Fish Curry', value: '520' },
      { label: '3 × Mint Lemonade', value: '540' },
      { label: 'Service charge 10% · VAT', value: '389' },
    ]}
    total={['Charge to Room 104', '৳ 2,749']}
  />
);

export const StockMovement = () => (
  <MiniCard
    title="Stock movement · Rice (kg)"
    status={['Weighted avg', 'g']}
    rows={[
      { label: 'Purchase · Main store', value: '+ 200', good: true },
      { label: 'Delivery note · Restaurant', value: '− 60' },
      { label: 'Sales · 48 × Biryani', value: '− 14.4' },
      { label: 'Delivery note · Staff canteen', value: '− 20' },
    ]}
    total={['On hand', '105.6 kg']}
  />
);

export const Approvals = () => (
  <MiniCard
    title="Awaiting approval"
    status={['9 new', 'o']}
    rows={[
      {
        label: 'Hill View Inn',
        sub: 'Hotel · Sylhet',
        status: ['Review', 'o'],
      },
      {
        label: 'Sea Breeze Hotel',
        sub: 'Hotel · Cox’s Bazar',
        status: ['Review', 'o'],
      },
      {
        label: 'Sundarban Explorer',
        sub: 'Tour · 3 days',
        status: ['Review', 'o'],
      },
      {
        label: 'Lake Resort',
        sub: 'Resort · Rangamati',
        status: ['Approved', 'g'],
      },
    ]}
  />
);

export const Commission = () => (
  <MiniCard
    title="Commission · November"
    status={['Settled', 'g']}
    rows={[
      { label: 'Bookings', value: '2,418' },
      { label: 'Gross booking value', value: '৳ 3.4 Cr' },
      { label: 'Commission earned', value: '৳ 34.2L' },
      { label: 'Paid to partners', value: '৳ 2.9 Cr' },
    ]}
  />
);

export function RateCalendar() {
  const rows = [
    ['Deluxe · RO', '5,500', '6,000', '7,200', '7,200', '5,500'],
    ['Deluxe · BB', '6,300', '6,800', '8,000', '8,000', '6,300'],
    ['To sell', '8', '4', '2', 'Stop', '7'],
    ['Min stay', '1', '1', '2', '2', '1'],
  ];
  const cellClass = (row: number, col: number, value: string) =>
    col === 0
      ? 'l'
      : value === 'Stop'
        ? 'x'
        : row < 2 && (col === 3 || col === 4)
          ? 'hi'
          : undefined;
  return (
    <MiniCard title="Rate calendar" status={['Dec 2026', 'b']}>
      <div className="ratecal">
        <div className="h l">Plan</div>
        {['Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
          <div className="h" key={day}>
            {day}
          </div>
        ))}
        {rows.map((cells, row) =>
          cells.map((value, col) => (
            <div key={`${row}-${col}`} className={cellClass(row, col, value)}>
              {value}
            </div>
          ))
        )}
      </div>
    </MiniCard>
  );
}

export const HousekeepingBoard = () => (
  <MiniCard title="Housekeeping board" status={['Floor 1–2', 'g']}>
    <div className="tiles">
      {[
        ['101', 'Clean', '#DDEFE4', '#1D7145'],
        ['102', 'Occupied', '#E3E5F4', '#1E2468'],
        ['103', 'Dirty', '#FDE4E1', '#B42318'],
        ['104', 'Due out', '#FDE8D2', '#A34F08'],
        ['201', 'Inspected', '#DDEFE4', '#1D7145'],
        ['202', 'Dirty', '#FDE4E1', '#B42318'],
        ['203', 'Occupied', '#E3E5F4', '#1E2468'],
        ['204', 'Out of order', '#EEE8DE', '#6B6252'],
      ].map(([room, status, background, color]) => (
        <div key={room} style={{ background }}>
          <b>{room}</b>
          <small style={{ color }}>{status}</small>
        </div>
      ))}
    </div>
  </MiniCard>
);

export const FloorPlan = () => (
  <MiniCard title="Terrace · Floor plan" status={['5 busy', 'o']}>
    <div className="tiles">
      {[
        ['T-01', 'Free', 'g'],
        ['T-02', '4 guests', 'o'],
        ['T-03', 'Free', 'g'],
        ['T-04', 'Bill', 'b'],
        ['T-05', '2 guests', 'o'],
        ['T-06', 'Reserved', 's'],
        ['T-07', '3 guests', 'o'],
        ['T-08', 'Free', 'g'],
      ].map(([table, status, tone]) => (
        <div className={`tt ${tone}`} key={table}>
          <b>{table}</b>
          <small>{status}</small>
        </div>
      ))}
    </div>
  </MiniCard>
);

export function RevenueChart() {
  const bars = [
    ['Deluxe', 88, 'n'],
    ['Twin', 64, ''],
    ['Suite', 72, 'o'],
    ['Family', 42, ''],
    ['Cottage', 55, 'n'],
    ['Day use', 30, ''],
  ] as const;
  return (
    <MiniCard title="Revenue by room type" status={['Nov 2026', 'b']}>
      <div className="chart">
        {bars.map(([name, value, tone]) => (
          <span key={name} className={tone} style={{ height: `${value}%` }} />
        ))}
      </div>
      <div className="chart-l">
        {bars.map(([name]) => (
          <span key={name}>{name}</span>
        ))}
      </div>
    </MiniCard>
  );
}
