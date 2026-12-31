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
          <div className="ny-silk ny-silk-a" aria-hidden="true" />
          <div className="ny-silk ny-silk-b" aria-hidden="true" />
          <svg className="ny-silk-svg" viewBox="0 0 1200 620" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="ny-mahnaz-silk-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fffaf2" stopOpacity="0.85" />
                <stop offset="46%" stopColor="#e8c896" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#b8894a" stopOpacity="0.08" />
              </linearGradient>
              <linearGradient id="ny-mahnaz-silk-teal" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#245e5a" stopOpacity="0.16" />
                <stop offset="58%" stopColor="#d8b477" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#fffaf2" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M-40 470 C 180 320, 360 520, 610 360 C 820 225, 1020 300, 1240 110 L1240 230 C 1020 390, 820 330, 620 455 C 360 610, 170 420, -40 590 Z"
              fill="url(#ny-mahnaz-silk-gold)"
            />
            <path
              d="M-60 140 C 220 240, 400 40, 700 130 C 920 195, 1080 120, 1260 30 L1260 80 C 1080 180, 900 250, 680 185 C 400 100, 220 300, -60 195 Z"
              fill="url(#ny-mahnaz-silk-teal)"
            />
            <path
              d="M-40 520 C 240 380, 460 560, 760 410 C 980 300, 1090 330, 1240 240"
              fill="none"
              stroke="#b8894a"
              strokeOpacity="0.32"
              strokeWidth="2"
            />
            <path
              d="M-30 210 C 260 300, 460 110, 760 200 C 980 265, 1120 190, 1230 110"
              fill="none"
              stroke="#245e5a"
              strokeOpacity="0.16"
              strokeWidth="2"
            />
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
            Let&apos;s create beautiful memories in 2027.
          </h2>
          <p className="ny-section-lead">Discover how we can bring your ideas and special moments to life.</p>
          <div className="ny-business-grid">
            <a href={ny2027Links.events} className="ny-card" target="_blank" rel="noreferrer">
              <span className="ny-logo-chip">
                <Image
                  src={ny2027Business.events.logo}
                  alt=""
                  width={180}
                  height={72}
                  className="ny-logo ny-logo-events"
                />
              </span>
              <h3 className="ny-display">{ny2027Business.events.name}</h3>
              <p>{ny2027Business.events.description}</p>
              <span className="ny-card-link">
                Explore ProVia Events <span aria-hidden="true">→</span>
              </span>
            </a>
            <a href={ny2027Links.eventAgent} className="ny-card" target="_blank" rel="noreferrer">
              <span className="ny-logo-chip">
                <Image
                  src={ny2027Business.eventAgent.logo}
                  alt=""
                  width={180}
                  height={72}
                  className="ny-logo ny-logo-eventagent"
                />
              </span>
              <h3 className="ny-display">{ny2027Business.eventAgent.name}</h3>
              <p>{ny2027Business.eventAgent.description}</p>
              <span className="ny-card-link">
                Explore EventAgent <span aria-hidden="true">→</span>
              </span>
            </a>
            <a href={ny2027Links.hubReferral} className="ny-card" target="_blank" rel="noreferrer">
              <span className="ny-logo-chip">
                <Image
                  src={ny2027Business.hub.logo}
                  alt=""
                  width={180}
                  height={72}
                  className="ny-logo ny-logo-hub"
                />
              </span>
              <h3 className="ny-display">{ny2027Business.hub.name}</h3>
              <p>{ny2027Business.hub.description}</p>
              <span className="ny-card-link">
                Explore ProVia Hub <span aria-hidden="true">→</span>
              </span>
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
