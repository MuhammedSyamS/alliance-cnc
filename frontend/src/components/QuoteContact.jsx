import React from 'react';

export default function QuoteContact({ onNavigateToContact }) {
  return (
    <section className="quote-summary-section" id="contact">
      <div className="container">
        <div className="quote-summary-card">
          <div className="quote-summary-copy">
            <div className="section-subtitle-red">
              <span>DIRECT FACTORY DESK · NEDUMANGAD, TRIVANDRUM</span>
            </div>
            <h2 className="quote-summary-heading">
              Ready to Start Your CNC or Fabrication Project?
            </h2>
            <p className="quote-summary-desc">
              Share your dimensions, DXF/DWG drawings, or material inquiry directly with our engineers for factory-direct estimates.
            </p>
            <div className="quote-summary-meta">
              <a href="tel:+918891790094" className="quote-meta-item">
                <i className="fa-solid fa-phone" aria-hidden="true"></i>
                <span>+91 88917 90094</span>
              </a>
              <a href="tel:+919746090044" className="quote-meta-item">
                <i className="fa-solid fa-phone" aria-hidden="true"></i>
                <span>+91 97460 90044</span>
              </a>
              <a href="mailto:alliancecncworks@gmail.com" className="quote-meta-item">
                <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                <span>alliancecncworks@gmail.com</span>
              </a>
            </div>
          </div>

          <div className="quote-summary-actions">
            {onNavigateToContact && (
              <button
                type="button"
                className="btn btn-pill-sage"
                onClick={onNavigateToContact}
              >
                <span>Open Contact Page &amp; Send Inquiry</span>
                <span className="arrow-icon" aria-hidden="true">➔</span>
              </button>
            )}
            <a
              href="https://wa.me/918891790094"
              target="_blank"
              rel="noreferrer"
              className="btn btn-pill-outline-dark"
            >
              <i className="fa-brands fa-whatsapp" style={{ color: '#1f8a4c' }} aria-hidden="true"></i>
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
