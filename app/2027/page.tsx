import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { PageShell } from '../../components/page-shell';
import { SaveContactButton } from '../../components/ny2027/save-contact-button';
import { ShareActions } from '../../components/ny2027/share-actions';
import {
  getNy2027OgImageUrl,
  getNy2027PageUrl,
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
    <PageShell>
      <div className="ny-page">
        <section className="ny-hero" aria-labelledby="ny-heading">
          <div className="ny-hero-shimmer" aria-hidden="true" />
          <div className="ny-hero-silk" aria-hidden="true" />
          <div className="ny-hero-inner mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-20">
            <div className="ny-enter">
              <p className="ny-kicker">{ny2027Copy.theme}</p>
              <p className="ny-year mt-5" aria-hidden="true">
                2027
              </p>
              <h1 id="ny-heading" className="ny-display mt-3 max-w-full text-[2rem] font-semibold leading-tight tracking-[-0.03em] text-[var(--ny-teal)] sm:text-5xl">
                {ny2027Copy.heading}
              </h1>
              <p className="ny-fa mt-4 max-w-full text-xl font-semibold text-[var(--ny-teal)] sm:text-3xl" lang="fa" dir="rtl">
                {ny2027Copy.headingFa}
              </p>
              <div className="ny-rule mt-6" aria-hidden="true">
                <span className="ny-rule-mark" />
              </div>
              <p className="ny-display mt-6 text-3xl italic text-[var(--ny-espresso)]">{siteConfig.name}</p>
              <a href="#ny-message" className="ny-btn ny-btn-primary mt-6 max-w-xs">
                A special message for you
              </a>
            </div>

            <div className="ny-enter ny-portrait-frame relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[1.75rem]">
              <Image
                src={siteConfig.portrait.src}
                alt={siteConfig.portrait.alt}
                fill
                priority
                sizes="(max-width: 768px) 80vw, 360px"
                className="object-cover object-[center_18%]"
              />
            </div>
          </div>
        </section>

        <section id="ny-message" className="ny-section mx-auto max-w-3xl px-5 py-6 sm:px-6 lg:px-8" aria-labelledby="ny-message-heading">
          <h2 id="ny-message-heading" className="sr-only">
            New Year message
          </h2>
          <div className="space-y-5 text-lg leading-8 text-[var(--ny-muted)]">
            {ny2027Copy.english.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="ny-fa mt-8 space-y-5 text-lg text-[var(--ny-espresso)]" lang="fa" dir="rtl">
            {ny2027Copy.persian.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-10 text-base text-[var(--ny-muted)]">{ny2027Copy.closing}</p>
          <p className="ny-display mt-1 text-3xl italic text-[var(--ny-espresso)]">{siteConfig.name}</p>
        </section>

        <section className="ny-section mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8" aria-labelledby="ny-connect-heading">
          <h2 id="ny-connect-heading" className="ny-display text-3xl font-semibold tracking-[-0.02em]">
            Stay connected
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--ny-muted)]">
            Save my contact, visit the website, or share this greeting with someone who would welcome it.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <SaveContactButton vcard={vcard} filename={getVcardFilename()} />
            <Link href="/" className="ny-btn ny-btn-secondary">
              Visit My Website
            </Link>
            <a href={siteConfig.secondaryCta.href} className="ny-btn ny-btn-secondary" target="_blank" rel="noreferrer">
              Connect on LinkedIn
            </a>
            <a href="#share-greeting" className="ny-btn ny-btn-secondary">
              Share This Greeting
            </a>
          </div>
          <div id="share-greeting" className="mt-6 max-w-xl">
            <ShareActions url={pageUrl} title={ny2027Copy.ogTitle} text={ny2027Copy.ogDescription} />
          </div>
        </section>

        <section className="ny-section mx-auto max-w-6xl px-5 py-8 sm:px-6 lg:px-8" aria-labelledby="ny-business-heading">
          <h2 id="ny-business-heading" className="ny-display text-4xl font-semibold tracking-[-0.02em]">
            Let&apos;s create beautiful memories in 2027.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--ny-muted)]">
            If a conversation would be useful, these are the places my work currently lives.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <a href={ny2027Links.events} className="ny-card block transition hover:border-[var(--ny-copper)]" target="_blank" rel="noreferrer">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--ny-copper-dark)]">Primary</p>
              <h3 className="ny-display mt-2 text-2xl font-semibold">ProVia Events</h3>
              <p className="mt-2 text-sm leading-7 text-[var(--ny-muted)]">
                Visit ProVia Events for event planning, execution, guest operations, and company-service context.
              </p>
            </a>
            <a href={ny2027Links.eventAgent} className="ny-card block transition hover:border-[var(--ny-teal)]" target="_blank" rel="noreferrer">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--ny-teal)]">Secondary</p>
              <h3 className="ny-display mt-2 text-2xl font-semibold">EventAgent</h3>
              <p className="mt-2 text-sm leading-7 text-[var(--ny-muted)]">
                Answer a short start form and get routed to the right organizer, vendor, venue, event draft, or demo path.
              </p>
            </a>
            <a href={ny2027Links.hubReferral} className="ny-card block transition hover:border-[var(--ny-copper)]" target="_blank" rel="noreferrer">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--ny-copper-dark)]">Digital experience</p>
              <h3 className="ny-display mt-2 text-2xl font-semibold">ProVia Hub</h3>
              <p className="mt-2 text-sm leading-7 text-[var(--ny-muted)]">
                See Website OS by ProVia Hub for source-of-truth websites and QR-ready digital presence.
              </p>
            </a>
          </div>
        </section>

        <section className="ny-section mx-auto max-w-6xl px-5 pb-20 pt-6 sm:px-6 lg:px-8" aria-labelledby="ny-experience-heading">
          <div className="ny-card p-6 sm:p-8">
            <h2 id="ny-experience-heading" className="ny-display text-3xl font-semibold tracking-[-0.02em]">
              Want a digital experience like this?
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--ny-muted)]">
              From personalized greetings and interactive invitations to professional websites and business campaigns, discover what we can create for you.
            </p>
            <a href={ny2027Links.digitalExperience} className="ny-btn ny-btn-primary mt-6 max-w-sm" target="_blank" rel="noreferrer">
              Create something like this for me
            </a>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
