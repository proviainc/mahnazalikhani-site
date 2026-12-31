import type { ReactNode } from 'react';
import Link from 'next/link';

import { siteConfig } from '../../site.config';

export function CampaignShell({ children }: { children: ReactNode }) {
  return (
    <div className="ny-campaign">
      <a className="ny-skip" href="#ny-greeting">
        Skip to greeting
      </a>
      <header className="ny-campaign-header">
        <Link href="/" className="ny-campaign-brand">
          {siteConfig.name}
        </Link>
        <Link href="/" className="ny-campaign-home">
          Visit My Website
        </Link>
      </header>
      <main id="ny-greeting">{children}</main>
      <footer className="ny-campaign-footer">
        <p className="ny-display">{siteConfig.name}</p>
        <nav aria-label="Website links">
          <Link href="/">Home</Link>
          <Link href="/card">Card</Link>
          <a href={siteConfig.secondaryCta.href} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </nav>
        <div className="ny-campaign-contact">
          <a href={`mailto:${siteConfig.contact.eventAgent.email}`}>{siteConfig.contact.eventAgent.label}</a>
          <a href={`mailto:${siteConfig.contact.work.email}`}>{siteConfig.contact.work.label}</a>
          <a href={`mailto:${siteConfig.contact.personal.email}`}>{siteConfig.contact.personal.label}</a>
        </div>
        {siteConfig.engineeringAttribution ? (
          <a
            href={siteConfig.engineeringAttribution.href}
            className="ny-campaign-attribution"
            target="_blank"
            rel="noreferrer"
          >
            {siteConfig.engineeringAttribution.label}
          </a>
        ) : null}
      </footer>
    </div>
  );
}
