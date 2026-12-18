import React, { useState } from 'react';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function QuoteContact({ onNavigateToContact }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (minimum 2 characters).';
    }
    if (!EMAIL_RE.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.phone.trim()) {
      const digits = formData.phone.replace(/\D/g, '');
      if (digits.length < 7) {
        nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
      }
    }
    if (!formData.message.trim() || formData.message.trim().length < 8) {
      nextErrors.message = 'Please describe your project, material, or dimensions.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const whatsappSummary = `Hello Alliance Team, Quote Inquiry from ${formData.name || 'Website'} (${formData.email}${formData.phone ? `, ${formData.phone}` : ''}): ${formData.message}`;
  const mailtoHref = `mailto:alliancecncworks@gmail.com?subject=${encodeURIComponent(`CNC Quote Request - ${formData.name}`)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'Not provided'}\n\nRequirements:\n${formData.message}`)}`;

  return (
    <section className="contact-great-section" id="contact">
      <div className="container">
        <div className="contact-great-grid">
          {/* Left Column: Info & Dark Map */}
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
                <i className="fa-brands fa-whatsapp" style={{ color: '#25D366' }} aria-hidden="true"></i>
                <span>WhatsApp</span>
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="quote-social-pill"
              >
                <i className="fa-brands fa-instagram" style={{ color: '#E1306C' }} aria-hidden="true"></i>
                <span>Instagram</span>
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="quote-social-pill"
              >
                <i className="fa-brands fa-linkedin-in" style={{ color: '#70B5F9' }} aria-hidden="true"></i>
                <span>LinkedIn</span>
              </a>
            </div>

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
              <div style={{ marginTop: '1.4rem' }}>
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

          {/* Right Column: Dark Form Card */}
          <div className="contact-form-col">
            <div className="contact-form-card">
              <h3 className="form-card-title">Send Us a Message</h3>

              {submitted ? (
                <div className="form-success-box" role="status" aria-live="polite">
                  <i className="fa-solid fa-circle-check text-crimson" style={{ fontSize: '2.5rem' }} aria-hidden="true"></i>
                  <h4 style={{ color: '#f2f7f0', marginTop: '1rem' }}>Inquiry Ready to Send</h4>
                  <p style={{ color: '#d1ded0', fontSize: '0.9rem', marginTop: '0.5rem', lineHeight: 1.55 }}>
                    Thank you, {formData.name}. Send your quote summary directly to our engineering desk via WhatsApp or Email for immediate response.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', marginTop: '1.35rem' }}>
                    <a
                      href={`https://wa.me/918891790094?text=${encodeURIComponent(whatsappSummary)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-pill-sage"
                    >
                      <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={mailtoHref}
                      className="btn btn-pill-glass"
                    >
                      <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                      <span>Send via Email</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    className="form-reset-link"
                    onClick={() => setSubmitted(false)}
                  >
                    Edit message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="craft-contact-form" noValidate>
                  <div className="form-group">
                    <label htmlFor="craft-name" className="form-label">Your Name *</label>
                    <input
                      id="craft-name"
                      type="text"
                      placeholder="Enter your name"
                      required
                      aria-invalid={Boolean(errors.name)}
                      value={formData.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      className={`craft-input ${errors.name ? 'is-invalid' : ''}`}
                    />
                    {errors.name && <span className="form-error-msg" role="alert">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="craft-email" className="form-label">Your Email *</label>
                    <input
                      id="craft-email"
                      type="email"
                      placeholder="mail@gmail.com"
                      required
                      aria-invalid={Boolean(errors.email)}
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      className={`craft-input ${errors.email ? 'is-invalid' : ''}`}
                    />
                    {errors.email && <span className="form-error-msg" role="alert">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="craft-phone" className="form-label">Phone Number</label>
                    <input
                      id="craft-phone"
                      type="tel"
                      placeholder="+91 00000 00000"
                      aria-invalid={Boolean(errors.phone)}
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      className={`craft-input ${errors.phone ? 'is-invalid' : ''}`}
                    />
                    {errors.phone && <span className="form-error-msg" role="alert">{errors.phone}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="craft-message" className="form-label">Your Message *</label>
                    <textarea
                      id="craft-message"
                      rows="4"
                      placeholder="Describe your design, material, or dimensions..."
                      required
                      aria-invalid={Boolean(errors.message)}
                      value={formData.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      className={`craft-input ${errors.message ? 'is-invalid' : ''}`}
                    ></textarea>
                    {errors.message && <span className="form-error-msg" role="alert">{errors.message}</span>}
                  </div>

                  <button type="submit" className="btn btn-pill-sage btn-submit-full">
                    <span>Send Message</span>
                    <span className="arrow-icon" aria-hidden="true">➔</span>
                  </button>

                  <div className="form-whatsapp-alternative">
                    <span>Or direct WhatsApp inquiry:</span>
                    <a
                      href="https://wa.me/918891790094?text=Hi%20Alliance%20Team%2C%20I%20would%20like%20to%20get%20a%20direct%20factory%20quote%20for%20CNC%20cutting%20%2F%20laser%20engraving."
                      target="_blank"
                      rel="noreferrer"
                      className="direct-wa-link"
                    >
                      <i className="fa-brands fa-whatsapp" style={{ color: '#25D366' }} aria-hidden="true"></i>
                      <span>+91 88917 90094</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
