'use client';

import { useState } from 'react';
import { Icon } from '@/components/icon';

/** Google Maps loads over 500 KB of scripts, so it only starts when asked for. */
export function MapEmbed({ query }: { query: string }) {
  const [open, setOpen] = useState(false);
  const url = `https://www.google.com/maps?q=${encodeURIComponent(query)}`;

  if (open) {
    return (
      <iframe
        className="map"
        title={`Map of ${query}`}
        src={`${url}&output=embed`}
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }
  return (
    <div className="map">
      <button
        type="button"
        className="btn btn-outline"
        onClick={() => setOpen(true)}
      >
        <Icon name="pin" weight={2} /> Show map
      </button>
      <a href={url} target="_blank" rel="noopener">
        Open in Google Maps
      </a>
    </div>
  );
}
