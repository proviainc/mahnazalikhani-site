import { siteConfig } from '../site.config';

export const NY2027_CAMPAIGN = 'founder-ny2027';
export const NY2027_MEDIUM = 'referral';
export const NY2027_SOURCE = 'mahnazalikhani.com';
export const NY2027_PATH = '/2027/';
export const NY2027_OG_IMAGE = '/uploads/Mahnaz-New-Year-2027-Preview.jpg';

export const NY2027_OFFER_CODE = 'NY2027';
export const NY2027_BOOKING_DEADLINE = '2027-01-15';
export const NY2027_AGREEMENT_DEADLINE = '2027-01-31';
export const NY2027_TIME_ZONE = 'America/Toronto';

export const ny2027Copy = {
  theme: 'A year of beautiful moments.',
  year: '2027',
  heading: 'Happy New Year',
  headingFa: 'سال نو میلادی مبارک',
  english: [
    'May 2027 fill your life with love, laughter, good health and unforgettable moments with the people who matter most.',
    "Here's to meaningful connections, beautiful celebrations and memories we will cherish for years to come.",
  ],
  persian: [
    'آرزو می‌کنم سال ۲۰۲۷ برای شما و عزیزانتان سرشار از عشق، شادی، سلامتی و لحظه‌های فراموش‌نشدنی باشد.',
    'به امید پیوندهای عمیق‌تر، جشن‌های زیباتر و خاطراتی که تا سال‌ها در قلبمان باقی بمانند.',
  ],
  closing: 'With love and warm wishes,',
  ogTitle: 'A little New Year magic from Mahnaz ✨',
  ogDescription: 'May 2027 bring you beautiful moments. Open my personal New Year greeting.',
  ogAlt: 'Happy New Year 2027 greeting from Mahnaz Alikhani, with a portrait and a personal message invitation.',
  experienceHeading: 'Want a digital experience like this?',
  experienceCta: 'Create yours.',
} as const;

export const ny2027Business = {
  events: {
    name: 'ProVia Events',
    description:
      'Creating meaningful celebrations and memorable experiences, from concept to execution.',
    logo: '/uploads/ny2027/provia-events-logo.png',
  },
  eventAgent: {
    name: 'EventAgent',
    description: 'A smarter way to plan, organize and manage events.',
    logo: '/uploads/ny2027/eventagent-logo.png',
  },
} as const;

export function campaignUrl(href: string, content: string): string {
  const url = new URL(href);
  url.searchParams.set('utm_source', NY2027_SOURCE);
  url.searchParams.set('utm_medium', NY2027_MEDIUM);
  url.searchParams.set('utm_campaign', NY2027_CAMPAIGN);
  url.searchParams.set('utm_content', content);
  return url.toString();
}

export function getNy2027PageUrl(): string {
  return new URL(NY2027_PATH, siteConfig.url).toString();
}

export function getNy2027OgImageUrl(): string {
  return new URL(NY2027_OG_IMAGE, siteConfig.url).toString();
}

export type Ny2027OfferPhase = 'open' | 'booking-closed' | 'expired';

const torontoDateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: NY2027_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function getTorontoDateKey(date: Date): string {
  const parts = torontoDateFormatter.formatToParts(date);
  const year = parts.find((part) => part.type === 'year')?.value ?? '';
  const month = parts.find((part) => part.type === 'month')?.value ?? '';
  const day = parts.find((part) => part.type === 'day')?.value ?? '';
  return `${year}-${month}-${day}`;
}

export function getNy2027OfferPhase(now: Date): Ny2027OfferPhase {
  const dateKey = getTorontoDateKey(now);
  if (dateKey > NY2027_AGREEMENT_DEADLINE) return 'expired';
  if (dateKey > NY2027_BOOKING_DEADLINE) return 'booking-closed';
  return 'open';
}

export const ny2027Offer = {
  code: NY2027_OFFER_CODE,
  kicker: 'Exclusive New Year offer',
  headline: "Let's celebrate beautifully in 2027.",
  offer: '15% OFF — Up to $750 in savings',
  offerFigure: '15% OFF',
  offerLabel: 'Up to $750 in savings',
  bookingDeadline: 'January 15, 2027 (Toronto time).',
  agreementDeadline: 'January 31, 2027 (Toronto time).',
  supportingCopy:
    "Enjoy an exclusive New Year benefit on selected event planning, design and coordination services. Let's explore how we can bring your celebration to life.",
  eligibilitySummary:
    'Complimentary 25-minute event consultation · New qualifying bookings only · Minimum service fee CAD $2,000 · Before applicable taxes',
  terms: [
    'Discount: 15% of eligible professional service fees, up to a maximum of CAD $750.',
    'Minimum eligible professional service fee: CAD $2,000.',
    'Complimentary 25-minute event consultation.',
    'Consultation booking deadline: January 15, 2027 (Toronto time).',
    'Signed service agreement and required deposit deadline: January 31, 2027 (Toronto time).',
    'Eligible service delivery during 2027.',
    'Excluded: venue, catering, rentals, entertainment, flowers, subcontractor expenses and other third-party costs.',
    'New qualifying bookings only. Cannot be combined with other promotions. Subject to availability, scope and commercial confirmation. Applies before applicable taxes. Requires a signed service agreement and the agreed deposit by the stated deadline. Not automatically earned by booking a consultation or submitting an inquiry. Must preserve project profitability and existing commercial approval requirements.',
    'Campaign code: NY2027.',
  ],
} as const;

export const ny2027OfferMessages = {
  bookingClosedLabel: 'Booking closed',
  closedNotice:
    'The January 15, 2027 consultation booking deadline has passed. New bookings are no longer eligible for the NY2027 offer. If you already booked a consultation or received written confirmation of NY2027 eligibility, your agreed opportunity remains open to complete any remaining booking, signed service agreement and required deposit requirements by January 31, 2027.',
  closedInquiryLabel: 'Send a general inquiry',
  closedInquiryNote:
    'General inquiries are separate from the NY2027 offer and do not reserve or guarantee promotional eligibility.',
} as const;

export const ny2027Links = {
  appointment: campaignUrl('https://cal.com/mahnazalikhani/proviaevents', 'mahnaz-2027-appointment'),
  inquiry: campaignUrl('https://proviaevents.com/contact/', 'mahnaz-2027-inquiry'),
  events: campaignUrl('https://proviaevents.com/start/', 'mahnaz-2027-business-events'),
  eventAgent: campaignUrl('https://eventagent.io/start', 'mahnaz-2027-business-eventagent'),
  digitalExperience: campaignUrl('https://proviahub.com/r/mahnaz/', 'mahnaz-2027-digital-experience'),
} as const;
