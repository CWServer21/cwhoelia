'use client';

import { useEffect } from 'react';

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => console.error(error), [error]);
  return (
    <section className="chero status-page">
      <div className="wrap-c">
        <h1>Something went wrong</h1>
        <p className="lead">
          Please try again. If it keeps happening, call us.
        </p>
        <div className="btns">
          <button type="button" className="btn btn-primary" onClick={reset}>
            Try again
          </button>
        </div>
      </div>
    </section>
  );
}
