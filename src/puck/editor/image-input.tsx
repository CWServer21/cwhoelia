'use client';

import { useId, useState, type ChangeEvent } from 'react';
import type { ImageValue } from '../types';

export function ImageInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: ImageValue | null | undefined;
  onChange: (value: ImageValue | null) => void;
}) {
  const id = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const body = new FormData();
      body.append('file', file);
      const response = await fetch('/api/upload', { method: 'POST', body });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      onChange({ ...result, alt: value?.alt ?? '' });
    } catch (cause) {
      setError(
        cause instanceof Error && cause.message
          ? cause.message
          : 'Upload failed. Please try again.'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="cms-field">
      <label htmlFor={id}>{label}</label>
      {value?.src && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element -- small CMS preview */}
          <img src={value.src} alt="" />
          <input
            type="text"
            aria-label="Image description"
            placeholder="Describe the image (alt text)"
            value={value.alt}
            onChange={(event) =>
              onChange({ ...value, alt: event.target.value })
            }
          />
          <button type="button" onClick={() => onChange(null)}>
            Remove image
          </button>
        </>
      )}
      <input
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        disabled={busy}
        onChange={upload}
      />
      {busy && <small>Uploading and optimising…</small>}
      {error && (
        <small className="cms-error" role="alert">
          {error}
        </small>
      )}
    </div>
  );
}
