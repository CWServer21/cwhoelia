'use client';

import { useRef } from 'react';
import { deletePage } from '@/lib/cms/actions';

/** Shipped pages go back to their original content; CMS pages are deleted. */
export function RemoveButton({
  path,
  state,
}: {
  path: string;
  state: 'edited' | 'new';
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const isNew = state === 'new';
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()}>
        {isNew ? 'Delete' : 'Reset'}
      </button>
      <dialog ref={dialog} className="cms-card">
        <h2>{isNew ? `Delete ${path}?` : `Reset ${path}?`}</h2>
        <p>
          {isNew
            ? 'The page will be removed from the website.'
            : 'All CMS changes to this page will be lost and the original content comes back.'}{' '}
          This can’t be undone.
        </p>
        <form action={deletePage} className="cms-actions">
          <input type="hidden" name="path" value={path} />
          <button type="button" onClick={() => dialog.current?.close()}>
            Cancel
          </button>
          <button className="cms-danger">{isNew ? 'Delete' : 'Reset'}</button>
        </form>
      </dialog>
    </>
  );
}
