import React from 'react';

export default function QuoteContact({ onNavigateToContact }) {
  return (
    <section className="contact-great-section" id="contact">
      <div className="container">
        <div className="contact-great-grid">
          {/* Left Column: Direct Contact Channels */}
          <div className="contact-info-col">
            <div className="section-subtitle-red">
              <span>CNC MACHINING &amp; PROJECT INQUIRIES</span>
            </div>

            <h2 className="contact-main-heading">
              Request a CNC<br />
              <span className="text-crimson">&amp; Design Quote</span>
            </h2>

            <p className="contact-main-desc">
              Get in touch with our factory engineering desk for CNC cutting, fiber laser metal slicing, precision engraving, and custom interior design solutions.
            </p>

            <div className="contact-channels-list">
              <div className="contact-channel-item">
                <div className="channel-icon-box" aria-hidden="true">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div className="channel-text" style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem 1rem', alignItems: 'center' }}>
                    <a href="tel:+918891790094" className="channel-primary-val" style={{ whiteSpace: 'nowrap' }}>
                      +91 88917 90094
                    </a>
                    <a href="tel:+919746090044" className="channel-primary-val" style={{ whiteSpace: 'nowrap' }}>
                      +91 97460 90044
                    </a>
                  </div>
                  <span className="channel-secondary-note">Mon - Sat, 9:00 AM - 6:00 PM</span>
                </div>
              </div>

              <div className="contact-channel-item">
                <div className="channel-icon-box" aria-hidden="true">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div className="channel-text">
                  <a href="mailto:alliancecncworks@gmail.com" className="channel-primary-val">
                    alliancecncworks@gmail.com
                  </a>
                  <span className="channel-secondary-note">We reply within 24 hours</span>
                </div>
              </div>

              <div className="contact-channel-item">
                <div className="channel-icon-box" aria-hidden="true">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div className="channel-text">
                  <span className="channel-primary-val">
                    Nedumangad, Trivandrum, Kerala
                  </span>
                  <span className="channel-secondary-note">Visit us for an engineering consultation</span>
                </div>
              </div>
            </div>

            <div className="quote-social-strip" aria-label="Direct Social and Messaging Channels">
              <a
                href="https://wa.me/918891790094"
                target="_blank"
                rel="noreferrer"
                className="quote-social-pill"
              >
                <i className="fa-brands fa-whatsapp" style={{ color: '#1f8a4c' }} aria-hidden="true"></i>
                <span>WhatsApp</span>
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="quote-social-pill"
              >
                <i className="fa-brands fa-instagram" style={{ color: '#c13584' }} aria-hidden="true"></i>
                <span>Instagram</span>
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="quote-social-pill"
              >
                <i className="fa-brands fa-linkedin-in" style={{ color: '#0a66c2' }} aria-hidden="true"></i>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Facility Map & Full Contact Page CTA */}
          <div className="contact-summary-media-col">
            <div className="contact-map-card">
              <div className="map-inner-canvas">
                <div className="map-grid-lines"></div>
                <div className="map-roads-vector"></div>
                <div className="map-pin-pulse">
                  <div className="pin-circle">
                    <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                  </div>
                  <div className="pin-ripple"></div>
                </div>
                <div className="map-label-chip">
                  <span>Alliance Fabrication Facility, Nedumangad</span>
                </div>
              </div>
              <div className="map-card-bar">
                <span>Nedumangad, Trivandrum Workshop</span>
                <a
                  href="https://maps.google.com/?q=Nedumangad,Trivandrum,Kerala"
                  target="_blank"
                  rel="noreferrer"
                  className="map-directions-btn"
                >
                  Get Directions <span className="arrow-icon" aria-hidden="true">➔</span>
                </a>
              </div>
            </div>

            {onNavigateToContact && (
              <div className="quote-contact-cta">
                <button
                  type="button"
                  className="btn btn-pill-sage"
                  onClick={onNavigateToContact}
                >
                  <span>Explore More Contact &amp; CAD Guidelines</span>
                  <span className="arrow-icon" aria-hidden="true">➔</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
