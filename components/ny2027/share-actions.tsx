'use client';

import { useState } from 'react';

type ShareActionsProps = {
  url: string;
  title: string;
  text: string;
};

export function ShareActions({ url, title, text }: ShareActionsProps) {
  const [status, setStatus] = useState('');

  async function shareGreeting() {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url });
        setStatus('Greeting shared.');
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
      }
    }

    await copyLink();
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus('Greeting link copied.');
    } catch {
      setStatus('Copy is unavailable in this browser.');
    }
  }

  return (
    <div className="ny-share">
      <button type="button" className="ny-btn ny-btn-secondary" onClick={() => void shareGreeting()}>
        Share This Greeting
      </button>
      <div className="ny-share-fallback">
        <button type="button" className="ny-copy-link" onClick={() => void copyLink()}>
          Copy Link
        </button>
        <p className="ny-share-status" aria-live="polite">
          {status}
        </p>
      </div>
    </div>
  );
}
