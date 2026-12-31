'use client';

import { useEffect, useState } from 'react';

import {
  getNy2027OfferPhase,
  ny2027Links,
  ny2027Offer,
  ny2027OfferMessages,
  type Ny2027OfferPhase,
} from '../../lib/ny2027';

export function OfferSection() {
  const [phase, setPhase] = useState<Ny2027OfferPhase | null>(null);

  useEffect(() => {
    setPhase(getNy2027OfferPhase(new Date()));
  }, []);

  if (!phase || phase === 'expired') return null;

  const bookingOpen = phase === 'open';

  return (
    <section id="ny-offer" className="ny-section ny-offer-section" aria-labelledby="ny-offer-heading">
      <div className="ny-offer-card">
        <div className="ny-offer-main">
          <div className="ny-offer-primary">
            <p className="ny-offer-kicker">
              {ny2027Offer.kicker} · {ny2027Offer.code}
              {bookingOpen ? '' : ` · ${ny2027OfferMessages.bookingClosedLabel}`}
            </p>
            <h2 id="ny-offer-heading" className="ny-offer-headline ny-display">
              {ny2027Offer.headline}
            </h2>
            <div className="ny-offer-figure-group">
              <p className="ny-offer-figure ny-display">{ny2027Offer.offerFigure}</p>
              <p className="ny-offer-label ny-display">{ny2027Offer.offerLabel}</p>
            </div>
          </div>

          <div className="ny-offer-detail">
            <p className="ny-offer-support">{ny2027Offer.supportingCopy}</p>
            <p className="ny-offer-eligibility">{ny2027Offer.eligibilitySummary}</p>

            {bookingOpen ? (
              <>
                <div className="ny-offer-deadlines">
                  <p className="ny-offer-deadline">
                    <strong>Book by</strong> {ny2027Offer.bookingDeadline}
                  </p>
                  <p className="ny-offer-deadline">
                    <strong>Signed agreement &amp; deposit by</strong> {ny2027Offer.agreementDeadline}
                  </p>
                </div>
                <div className="ny-offer-ctas">
                  <a
                    href={ny2027Links.appointment}
                    className="ny-btn ny-btn-primary ny-offer-cta-primary"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Book My Complimentary Consultation
                  </a>
                  <a
                    href={ny2027Links.inquiry}
                    className="ny-btn ny-btn-secondary ny-offer-cta-secondary"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Prefer to send an inquiry?
                  </a>
                </div>
              </>
            ) : (
              <div className="ny-offer-ctas ny-offer-ctas-closed">
                <p className="ny-offer-closed-note">{ny2027OfferMessages.closedNotice}</p>
                <a
                  href={ny2027Links.inquiry}
                  className="ny-btn ny-btn-primary ny-offer-cta-primary"
                  target="_blank"
                  rel="noreferrer"
                >
                  {ny2027OfferMessages.closedInquiryLabel}
                </a>
                <p className="ny-offer-inquiry-note">{ny2027OfferMessages.closedInquiryNote}</p>
              </div>
            )}
          </div>
        </div>

        <details className="ny-offer-terms">
          <summary>
            <span>Offer terms &amp; eligibility</span>
            <span className="ny-offer-terms-indicator" aria-hidden="true" />
          </summary>
          <ul>
            {ny2027Offer.terms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
