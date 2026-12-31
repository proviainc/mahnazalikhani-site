import { describe, expect, it } from 'vitest';

import {
  getNy2027OgImageUrl,
  getNy2027OfferPhase,
  getNy2027PageUrl,
  getTorontoDateKey,
  ny2027Copy,
  ny2027Links,
  ny2027Offer,
  ny2027OfferMessages,
} from './ny2027';

describe('Mahnaz 2027 campaign attribution', () => {
  it('builds the canonical campaign URL and approved OG image URL', () => {
    expect(getNy2027PageUrl()).toBe('https://mahnazalikhani.com/2027/');
    expect(getNy2027OgImageUrl()).toBe('https://mahnazalikhani.com/uploads/Mahnaz-New-Year-2027-Preview.jpg');
    expect(ny2027Copy.heading).toBe('Happy New Year');
    expect(ny2027Copy.headingFa).toBe('سال نو میلادی مبارک');
    expect(ny2027Copy.year).toBe('2027');
  });

  it('uses distinct campaign attribution for appointment, inquiry, business discovery and digital experience actions', () => {
    const contents = new Set<string>();
    for (const href of [
      ny2027Links.appointment,
      ny2027Links.inquiry,
      ny2027Links.events,
      ny2027Links.eventAgent,
      ny2027Links.digitalExperience,
    ]) {
      const url = new URL(href);
      expect(url.searchParams.get('utm_source')).toBe('mahnazalikhani.com');
      expect(url.searchParams.get('utm_medium')).toBe('referral');
      expect(url.searchParams.get('utm_campaign')).toBe('founder-ny2027');
      const content = url.searchParams.get('utm_content') ?? '';
      expect(content).not.toBe('');
      contents.add(content);
      expect(href).not.toMatch(/@|phone|tel:/i);
    }
    expect(contents.size).toBe(5);
  });

  it('routes booking to the verified Mahnaz Cal.com event and inquiry to ProVia Events contact', () => {
    const booking = new URL(ny2027Links.appointment);
    expect(booking.origin + booking.pathname).toBe('https://cal.com/mahnazalikhani/proviaevents');
    expect(booking.searchParams.get('utm_content')).toBe('mahnaz-2027-appointment');

    const inquiry = new URL(ny2027Links.inquiry);
    expect(inquiry.origin + inquiry.pathname).toBe('https://proviaevents.com/contact/');
    expect(inquiry.searchParams.get('utm_content')).toBe('mahnaz-2027-inquiry');
  });

  it('preserves Events, EventAgent and Hub referral destinations without claiming a website-os preset', () => {
    const events = new URL(ny2027Links.events);
    expect(events.origin + events.pathname).toBe('https://proviaevents.com/start/');
    expect(events.searchParams.get('utm_content')).toBe('mahnaz-2027-business-events');

    const eventAgent = new URL(ny2027Links.eventAgent);
    expect(eventAgent.origin + eventAgent.pathname).toBe('https://eventagent.io/start');
    expect(eventAgent.searchParams.get('utm_content')).toBe('mahnaz-2027-business-eventagent');

    const digital = new URL(ny2027Links.digitalExperience);
    expect(digital.origin + digital.pathname).toBe('https://proviahub.com/r/mahnaz/');
    expect(digital.searchParams.get('utm_content')).toBe('mahnaz-2027-digital-experience');
    expect(ny2027Links.digitalExperience).not.toContain('website-os');
  });

  it('keeps the approved offer copy and terms', () => {
    expect(ny2027Offer.headline).toBe("Let's celebrate beautifully in 2027.");
    expect(ny2027Offer.offer).toBe('15% OFF — Up to $750 in savings');
    expect(ny2027Offer.terms.join(' ')).toContain('CAD $750');
    expect(ny2027Offer.terms.join(' ')).toContain('CAD $2,000');
    expect(ny2027Offer.terms.join(' ')).toContain('January 15, 2027');
    expect(ny2027Offer.terms.join(' ')).toContain('January 31, 2027');
    expect(ny2027Offer.terms.join(' ')).toContain('NY2027');
    expect(ny2027Offer.terms.join(' ')).toContain('Complimentary 25-minute event consultation');
    expect(ny2027Offer.eligibilitySummary).toContain('Complimentary 25-minute event consultation');
    expect(ny2027Offer.terms.join(' ')).not.toMatch(/30 minutes|25-minute intro call|discrepancy/i);
    expect(ny2027Offer.offerFigure).toBe('15% OFF');
    expect(ny2027Offer.offerLabel).toBe('Up to $750 in savings');
    expect(ny2027Offer.bookingDeadline).toBe('January 15, 2027 (Toronto time).');
    expect(ny2027Offer.agreementDeadline).toBe('January 31, 2027 (Toronto time).');
  });

  it('clearly distinguishes general inquiries after booking closes and preserves existing agreed opportunities', () => {
    expect(ny2027OfferMessages.bookingClosedLabel).toBe('Booking closed');
    expect(ny2027OfferMessages.closedInquiryLabel).toBe('Send a general inquiry');
    expect(ny2027OfferMessages.closedNotice).toContain('January 15, 2027');
    expect(ny2027OfferMessages.closedNotice).toContain('January 31, 2027');
    expect(ny2027OfferMessages.closedNotice).toContain('already booked');
    expect(ny2027OfferMessages.closedNotice).toContain('agreed opportunity remains open');
    expect(ny2027OfferMessages.closedInquiryNote).toContain('separate from the NY2027 offer');
  });
});

describe('Mahnaz 2027 Toronto-time promotional deadlines', () => {
  it('uses Toronto local dates', () => {
    expect(getTorontoDateKey(new Date('2027-01-16T04:59:59.999Z'))).toBe('2027-01-15');
    expect(getTorontoDateKey(new Date('2027-01-16T05:00:00.000Z'))).toBe('2027-01-16');
  });

  it('keeps booking open through January 15 Toronto time', () => {
    expect(getNy2027OfferPhase(new Date('2026-12-31T19:00:00.000Z'))).toBe('open');
    expect(getNy2027OfferPhase(new Date('2027-01-16T04:59:59.999Z'))).toBe('open');
  });

  it('stops inviting booking after January 15 Toronto time', () => {
    expect(getNy2027OfferPhase(new Date('2027-01-16T05:00:00.000Z'))).toBe('booking-closed');
    expect(getNy2027OfferPhase(new Date('2027-02-01T04:59:59.999Z'))).toBe('booking-closed');
  });

  it('expires the offer after January 31 Toronto time', () => {
    expect(getNy2027OfferPhase(new Date('2027-02-01T05:00:00.000Z'))).toBe('expired');
  });
});
