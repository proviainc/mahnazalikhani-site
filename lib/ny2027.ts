import { siteConfig } from '../site.config';

export const NY2027_CAMPAIGN = 'founder-ny2027';
export const NY2027_MEDIUM = 'referral';
export const NY2027_SOURCE = 'mahnazalikhani.com';
export const NY2027_PATH = '/2027/';
export const NY2027_OG_IMAGE = '/uploads/Mahnaz-2027-C-Signature-Celebration.png';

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
  experienceBody:
    "From personalized greetings and interactive invitations to beautiful websites and business campaigns, let's create something uniquely yours.",
  experienceCta: 'Create my digital experience',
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
  hub: {
    name: 'ProVia Hub',
    description:
      'Helping businesses grow through technology, beautiful websites and smarter digital solutions.',
    logo: '/uploads/ny2027/provia-hub-logo.png',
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

export const ny2027Links = {
  events: campaignUrl('https://proviaevents.com/start/', 'mahnaz-2027-events'),
  eventAgent: campaignUrl('https://eventagent.io/start', 'mahnaz-2027-eventagent'),
  hubReferral: campaignUrl('https://proviahub.com/r/mahnaz/', 'mahnaz-2027-hub'),
  digitalExperience: campaignUrl('https://proviahub.com/r/mahnaz/', 'mahnaz-2027-website-os'),
} as const;
