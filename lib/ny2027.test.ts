import { describe, expect, it } from 'vitest';

import { getNy2027OgImageUrl, getNy2027PageUrl, ny2027Copy, ny2027Links } from './ny2027';

describe('Mahnaz 2027 campaign attribution', () => {
  it('builds the canonical campaign URL and approved OG image URL', () => {
    expect(getNy2027PageUrl()).toBe('https://mahnazalikhani.com/2027/');
    expect(getNy2027OgImageUrl()).toBe('https://mahnazalikhani.com/uploads/Mahnaz-2027-C-Signature-Celebration.png');
    expect(ny2027Copy.heading).toBe('Happy New Year');
    expect(ny2027Copy.headingFa).toBe('سال نو میلادی مبارک');
    expect(ny2027Copy.year).toBe('2027');
  });

  it('sends event inquiries through the existing Events start route with campaign UTMs', () => {
    const events = new URL(ny2027Links.events);
    expect(events.origin + events.pathname).toBe('https://proviaevents.com/start/');
    expect(events.searchParams.get('utm_source')).toBe('mahnazalikhani.com');
    expect(events.searchParams.get('utm_medium')).toBe('referral');
    expect(events.searchParams.get('utm_campaign')).toBe('founder-ny2027');
    expect(events.searchParams.get('utm_content')).toBe('mahnaz-2027-events');
  });

  it('preserves Hub referral attribution without personal data', () => {
    const referral = new URL(ny2027Links.digitalExperience);
    expect(referral.origin + referral.pathname).toBe('https://proviahub.com/r/mahnaz/');
    expect(referral.searchParams.get('utm_campaign')).toBe('founder-ny2027');
    expect(referral.searchParams.get('utm_content')).toBe('mahnaz-2027-website-os');
    expect(ny2027Links.hubReferral).not.toMatch(/@|phone|tel:/i);
    expect(ny2027Links.eventAgent).toContain('utm_content=mahnaz-2027-eventagent');
  });
});
