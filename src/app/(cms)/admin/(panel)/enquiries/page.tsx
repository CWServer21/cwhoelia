import { requireSession } from '@/lib/cms/auth';
import { listLeads } from '@/lib/cms/store';

const date = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Dhaka',
});

export default async function EnquiriesPage() {
  await requireSession();
  const leads = await listLeads();
  return (
    <>
      <h1>Enquiries</h1>
      {leads.length === 0 && (
        <p className="cms-card">
          Nothing yet. Messages from the demo and contact forms appear here.
        </p>
      )}
      {leads.map((lead) => (
        <article className="cms-card cms-lead" key={lead.createdAt}>
          <h2>
            {lead.kind === 'demo' ? 'Demo request' : 'Message'} ·{' '}
            {date.format(new Date(lead.createdAt))}
          </h2>
          <dl>
            {Object.entries(lead.values)
              .filter(([, value]) => value)
              .map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
          </dl>
        </article>
      ))}
    </>
  );
}
