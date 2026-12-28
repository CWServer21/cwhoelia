'use client';

import { useActionState } from 'react';
import { createPage } from '@/lib/cms/actions';

export function NewPageForm() {
  const [error, action, pending] = useActionState(createPage, null);
  return (
    <form action={action} className="cms-card cms-new">
      <label htmlFor="path">New page: www.cwhotelia.com/</label>
      <input
        id="path"
        name="path"
        placeholder="offers"
        required
        aria-describedby={error ? 'path-error' : undefined}
      />
      <button className="cms-primary" disabled={pending}>
        Create page
      </button>
      {error && (
        <p id="path-error" className="cms-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
