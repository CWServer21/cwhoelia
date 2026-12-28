import Link from 'next/link';
import { requireSession } from '@/lib/cms/auth';
import { listPages } from '@/lib/cms/store';
import type { PageSummary } from '@/lib/cms/types';
import { NewPageForm } from './new-page-form';
import { RemoveButton } from './remove-button';

const STATE: Record<PageSummary['state'], string> = {
  original: 'Original',
  edited: 'Edited',
  new: 'Added in CMS',
};
const date = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Dhaka',
});

export default async function PagesPage() {
  await requireSession();
  const pages = await listPages();
  return (
    <>
      <h1>Pages</h1>
      <NewPageForm />
      <div className="cms-card cms-scroll">
        <table>
          <thead>
            <tr>
              <th>Page</th>
              <th>SEO title</th>
              <th>Status</th>
              <th>
                <span className="cms-hidden">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {pages.map((page) => (
              <tr key={page.path}>
                <td>
                  <code>{page.path}</code>
                </td>
                <td>{page.title}</td>
                <td>
                  <span className={`cms-tag cms-tag-${page.state}`}>
                    {STATE[page.state]}
                  </span>
                  {page.noindex && <span className="cms-tag">Hidden</span>}
                  {page.updatedAt && (
                    <small>{date.format(new Date(page.updatedAt))}</small>
                  )}
                </td>
                <td>
                  <div className="cms-actions">
                    <Link
                      href={`/editor${page.path === '/' ? '' : page.path}`}
                      prefetch={false}
                    >
                      Edit
                    </Link>
                    <a href={page.path} target="_blank">
                      View
                    </a>
                    {page.state !== 'original' && (
                      <RemoveButton path={page.path} state={page.state} />
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
