import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { CampaignShell } from '../../components/ny2027/campaign-shell';
import { SaveContactButton } from '../../components/ny2027/save-contact-button';
import { ShareActions } from '../../components/ny2027/share-actions';
import {
  getNy2027OgImageUrl,
  getNy2027PageUrl,
  ny2027Business,
  ny2027Copy,
  ny2027Links,
} from '../../lib/ny2027';
import { buildVcard, getVcardFilename } from '../../lib/vcard';
import { siteConfig } from '../../site.config';

import './ny2027.css';

const pageUrl = getNy2027PageUrl();
const imageUrl = getNy2027OgImageUrl();

export const metadata: Metadata = {
  title: ny2027Copy.ogTitle,
  description: ny2027Copy.ogDescription,
  alternates: {
    canonical: pageUrl,
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: ny2027Copy.ogTitle,
    description: ny2027Copy.ogDescription,
    url: pageUrl,
    type: 'website',
    siteName: siteConfig.name,
    images: [
      {
        url: imageUrl,
        width: 1200,
        height: 630,
        alt: ny2027Copy.ogAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: ny2027Copy.ogTitle,
    description: ny2027Copy.ogDescription,
    images: [
      {
        url: imageUrl,
        width: 1200,
        height: 630,
        alt: ny2027Copy.ogAlt,
      },
    ],
  },
};

export default function NewYear2027Page() {
  const vcard = buildVcard();

  return (
    <CampaignShell>
      <div className="ny-page">
        <section className="ny-hero" aria-labelledby="ny-heading">
          <svg className="ny-floral ny-floral-tr" viewBox="0 0 220 220" aria-hidden="true">
            <g fill="none" stroke="#d4b483" strokeWidth="1.4">
              <path d="M168 18c18 22 22 48 8 72" />
              <path d="M148 28c28 8 46 28 48 54" />
            </g>
            <g fill="#f7f1e4">
              <ellipse cx="168" cy="52" rx="22" ry="34" transform="rotate(18 168 52)" />
              <ellipse cx="142" cy="70" rx="18" ry="30" transform="rotate(-24 142 70)" />
              <ellipse cx="188" cy="78" rx="16" ry="28" transform="rotate(36 188 78)" />
            </g>
            <g fill="#d4b483" opacity="0.9">
              <ellipse cx="196" cy="36" rx="10" ry="28" transform="rotate(28 196 36)" />
              <ellipse cx="124" cy="42" rx="8" ry="24" transform="rotate(-32 124 42)" />
            </g>
            <circle cx="168" cy="68" r="7" fill="#e4c48a" />
          </svg>
          <svg className="ny-floral ny-floral-bl" viewBox="0 0 220 220" aria-hidden="true">
            <g fill="#f7f1e4">
              <ellipse cx="58" cy="150" rx="24" ry="36" transform="rotate(-16 58 150)" />
              <ellipse cx="86" cy="168" rx="18" ry="30" transform="rotate(22 86 168)" />
              <ellipse cx="40" cy="176" rx="16" ry="26" transform="rotate(-34 40 176)" />
            </g>
            <g fill="#d4b483">
              <ellipse cx="28" cy="138" rx="8" ry="26" transform="rotate(-28 28 138)" />
              <ellipse cx="102" cy="148" rx="7" ry="22" transform="rotate(30 102 148)" />
            </g>
            <circle cx="64" cy="164" r="6" fill="#e4c48a" />
          </svg>
          <div className="ny-hero-shimmer" aria-hidden="true" />
          <div className="ny-particles" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="ny-hero-inner">
            <div className="ny-enter ny-hero-copy">
              <p className="ny-kicker">{ny2027Copy.theme}</p>
              <p className="ny-year">{ny2027Copy.year}</p>
              <h1 id="ny-heading" className="ny-heading ny-display">
                {ny2027Copy.heading}
              </h1>
              <p className="ny-fa ny-heading-fa" lang="fa" dir="rtl">
                {ny2027Copy.headingFa}
              </p>
              <div className="ny-rule" aria-hidden="true">
                <span className="ny-rule-mark" />
              </div>
              <p className="ny-name ny-display">{siteConfig.name}</p>
              <a href="#ny-message" className="ny-btn ny-btn-primary ny-hero-cta">
                A special message for you
              </a>
            </div>

            <div className="ny-enter ny-portrait-wrap">
              <div className="ny-portrait-frame">
                <Image
                  src={siteConfig.portrait.src}
                  alt={siteConfig.portrait.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 42vw, 340px"
                  className="object-cover object-[center_18%]"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="ny-message" className="ny-section ny-message" aria-labelledby="ny-message-heading">
          <h2 id="ny-message-heading" className="sr-only">
            New Year message
          </h2>
          <div className="ny-panel">
            <div className="ny-message-en">
              {ny2027Copy.english.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="ny-fa ny-message-fa" lang="fa" dir="rtl">
              {ny2027Copy.persian.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="ny-closing">{ny2027Copy.closing}</p>
            <p className="ny-signature ny-display">{siteConfig.name}</p>

            <div className="ny-actions" aria-label="Relationship actions">
              <SaveContactButton vcard={vcard} filename={getVcardFilename()} />
              <Link href="/" className="ny-btn ny-btn-secondary">
                Visit My Website
              </Link>
              <a href={siteConfig.secondaryCta.href} className="ny-btn ny-btn-secondary" target="_blank" rel="noreferrer">
                Connect on LinkedIn
              </a>
              <ShareActions url={pageUrl} title={ny2027Copy.ogTitle} text={ny2027Copy.ogDescription} />
            </div>
          </div>
        </section>

        <section className="ny-section" aria-labelledby="ny-business-heading">
          <h2 id="ny-business-heading" className="ny-section-title ny-display">
            If a conversation would be useful
          </h2>
          <p className="ny-section-lead">These are the places my work currently lives.</p>
          <div className="ny-business-grid">
            <a href={ny2027Links.events} className="ny-card" target="_blank" rel="noreferrer">
              <span className="ny-logo-chip">
                <Image src={ny2027Business.events.logo} alt="" width={180} height={72} />
              </span>
              <h3 className="ny-display">{ny2027Business.events.name}</h3>
              <p>{ny2027Business.events.description}</p>
            </a>
            <a href={ny2027Links.eventAgent} className="ny-card" target="_blank" rel="noreferrer">
              <span className="ny-logo-chip">
                <Image src={ny2027Business.eventAgent.logo} alt="" width={180} height={72} />
              </span>
              <h3 className="ny-display">{ny2027Business.eventAgent.name}</h3>
              <p>{ny2027Business.eventAgent.description}</p>
            </a>
            <a href={ny2027Links.hubReferral} className="ny-card" target="_blank" rel="noreferrer">
              <span className="ny-logo-chip">
                <Image src={ny2027Business.hub.logo} alt="" width={180} height={72} />
              </span>
              <h3 className="ny-display">{ny2027Business.hub.name}</h3>
              <p>{ny2027Business.hub.description}</p>
            </a>
          </div>
        </section>

        <section className="ny-section ny-experience" aria-labelledby="ny-experience-heading">
          <div className="ny-panel">
            <h2 id="ny-experience-heading" className="ny-section-title ny-display">
              {ny2027Copy.experienceHeading}
            </h2>
            <p className="ny-section-lead">{ny2027Copy.experienceBody}</p>
            <a href={ny2027Links.digitalExperience} className="ny-btn ny-btn-primary ny-experience-cta" target="_blank" rel="noreferrer">
              {ny2027Copy.experienceCta}
            </a>
          </div>
        </section>
      </div>
    </CampaignShell>
  );
}
