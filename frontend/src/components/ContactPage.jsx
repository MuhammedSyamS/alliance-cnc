import React, { useState } from 'react';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage({ onBackToHome }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'CNC Cutting & 3D Routing',
    materialPreference: 'Wood',
    projectScope: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!EMAIL_RE.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    return nextErrors;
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

  const whatsappSummary = `Hello Alliance Team, Project Inquiry from ${formData.name} (${formData.phone}, ${formData.email}) | Service: ${formData.serviceType} | Material: ${formData.materialPreference}. Details: ${formData.projectScope || 'Requesting consultation'}`;
  const mailtoHref = `mailto:alliancecncworks@gmail.com?subject=${encodeURIComponent(`Project Inquiry: ${formData.serviceType} - ${formData.name}`)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.serviceType}\nSubstrate: ${formData.materialPreference}\n\nScope & Dimensions:\n${formData.projectScope || 'Please contact me to discuss requirements.'}`)}`;

  const handleWhatsAppSubmit = (e) => {
    if (e) e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setCopied(false);
    setSubmitted(true);
    window.open(
      `https://wa.me/918891790094?text=${encodeURIComponent(whatsappSummary)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleMailFallback = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setCopied(false);
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  const handleCopyBrief = async () => {
    const summaryText = `To: alliancecncworks@gmail.com\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.serviceType}\nSubstrate: ${formData.materialPreference}\n\nScope & Dimensions:\n${formData.projectScope || 'Requesting consultation'}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  return (
    <div className="dedicated-page-wrapper">
      {/* Minimal Header */}
      <section className="contact-minimal-hero">
        <div className="container">
          <div className="subpage-crumb-row">
            <button type="button" className="subpage-back-link" onClick={onBackToHome}>
              <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
              <span>Back to Home</span>
            </button>
            <div className="subpage-crumb-trail">
              <span onClick={onBackToHome} className="crumb-link">Home</span>
              <span className="crumb-sep">/</span>
              <span className="crumb-current">Contact</span>
            </div>
          </div>

          <div className="contact-minimal-head">
            <span className="about-eyebrow-plain">DIRECT ENGINEERING &amp; QUOTE DESK</span>
            <h1 className="subpage-hero-title-dark">
              Contact Alliance
            </h1>
            <p className="subpage-hero-sub-dark" style={{ marginBottom: 0 }}>
              Reach our engineering desk directly via WhatsApp, phone, or email for CNC cutting, laser work, and custom fabrication estimates.
            </p>
          </div>
        </div>
      </section>

      {/* Minimal 2-Column Inquiry Form + Contact Directory */}
      <section className="contact-minimal-main">
        <div className="container">
          <div className="contact-page-layout-grid">
            {/* Left / First Column: Clean WhatsApp & Inquiry Form */}
            <div className="contact-minimal-form-card">
              <div className="contact-minimal-form-head">
                <span className="contact-dir-label">WHATSAPP &amp; PROJECT INQUIRY FORM</span>
                <h2 className="contact-minimal-form-title">Send Your Project Details</h2>
                <p className="contact-minimal-form-sub">
                  Sends directly to our <strong>WhatsApp Desk (+91 88917 90094)</strong> or Email. Quick engineering responses during working hours.
                </p>
              </div>

              {submitted ? (
                <div className="contact-submitted-box" role="status" aria-live="polite">
                  <div className="contact-submitted-icon" aria-hidden="true">✓</div>
                  <h3 className="contact-submitted-title">WhatsApp Brief Ready</h3>
                  <p className="contact-submitted-desc">
                    Thank you, <strong>{formData.name}</strong>. Send your brief via WhatsApp or Email below.
                  </p>
                  <div className="contact-submitted-actions">
                    <a
                      href={`https://wa.me/918891790094?text=${encodeURIComponent(whatsappSummary)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-pill-sage"
                    >
                      <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
                      <span>Send via WhatsApp</span>
                    </a>
                    <a href={mailtoHref} className="btn btn-pill-dark">
                      <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                      <span>Send via Mail</span>
                    </a>
                    <button
                      type="button"
                      className="btn-pill-dark contact-copy-btn"
                      onClick={handleCopyBrief}
                    >
                      <i className="fa-regular fa-copy" aria-hidden="true"></i>
                      <span>{copied ? 'Copied!' : 'Copy Brief'}</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    className="form-reset-link dark-surface"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        serviceType: 'CNC Cutting & 3D Routing',
                        materialPreference: 'Wood',
                        projectScope: ''
                      });
                    }}
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleWhatsAppSubmit} className="contact-minimal-form" noValidate>
                  <div className="form-group">
                    <label htmlFor="contact-page-name" className="form-label">Full Name *</label>
                    <input
                      id="contact-page-name"
                      type="text"
                      required
                      placeholder="Enter your name"
                      aria-invalid={Boolean(errors.name)}
                      className={`craft-input ${errors.name ? 'is-invalid' : ''}`}
                      value={formData.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                    />
                    {errors.name && <span className="form-error-msg light-surface" role="alert">{errors.name}</span>}
                  </div>

                  <div className="contact-form-row-2col">
                    <div className="form-group">
                      <label htmlFor="contact-page-email" className="form-label">Email Address *</label>
                      <input
                        id="contact-page-email"
                        type="email"
                        required
                        placeholder="mail@gmail.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`craft-input ${errors.email ? 'is-invalid' : ''}`}
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                      />
                      {errors.email && <span className="form-error-msg light-surface" role="alert">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-page-phone" className="form-label">Phone / WhatsApp *</label>
                      <input
                        id="contact-page-phone"
                        type="tel"
                        required
                        placeholder="+91 00000 00000"
                        aria-invalid={Boolean(errors.phone)}
                        className={`craft-input ${errors.phone ? 'is-invalid' : ''}`}
                        value={formData.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                      />
                      {errors.phone && <span className="form-error-msg light-surface" role="alert">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className="contact-form-row-2col">
                    <div className="form-group">
                      <label htmlFor="contact-page-service" className="form-label">Service Required</label>
                      <select
                        id="contact-page-service"
                        className="craft-input"
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      >
                        <option value="CNC Cutting & 3D Routing">CNC Cutting &amp; 3D Routing</option>
                        <option value="Cutting & Engraving">Cutting &amp; Engraving</option>
                        <option value="Fiber Laser Metal Cutting">Fiber Laser Metal Cutting</option>
                        <option value="Engraving Only (Glass, No Cutting)">Engraving Only (Glass, No Cutting)</option>
                        <option value="Turnkey Interior & Exterior Execution">Turnkey Interior &amp; Exterior</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-page-substrate" className="form-label">Primary Substrate</label>
                      <select
                        id="contact-page-substrate"
                        className="craft-input"
                        value={formData.materialPreference}
                        onChange={(e) => setFormData({ ...formData, materialPreference: e.target.value })}
                      >
                        <option value="Wood">Wood</option>
                        <option value="Acrylic">Acrylic</option>
                        <option value="ACP">ACP</option>
                        <option value="MDF">MDF</option>
                        <option value="Plywood">Plywood</option>
                        <option value="WPC">WPC</option>
                        <option value="PVC">PVC</option>
                        <option value="Gypsum board">Gypsum board</option>
                        <option value="Stainless Steel">Stainless Steel</option>
                        <option value="Metal">Metal</option>
                        <option value="GI sheet">GI sheet</option>
                        <option value="Foam board">Foam board</option>
                        <option value="Forex sheet">Forex sheet</option>
                        <option value="Mirror (Cutting & Engraving)">Mirror (Cutting &amp; Engraving)</option>
                        <option value="Glass (Engraving Only, No Cutting)">Glass (Engraving Only, No Cutting)</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-page-scope" className="form-label">Project Details</label>
                    <textarea
                      id="contact-page-scope"
                      rows={4}
                      placeholder="Dimensions, thickness, material, or CAD notes..."
                      className="craft-input"
                      value={formData.projectScope}
                      onChange={(e) => setFormData({ ...formData, projectScope: e.target.value })}
                      style={{ resize: 'vertical' }}
                    ></textarea>
                  </div>

                  <div className="contact-form-submit-row">
                    <button type="submit" className="btn btn-pill-sage" style={{ width: '100%', justifyContent: 'center', minHeight: '48px' }}>
                      <i className="fa-brands fa-whatsapp" style={{ color: '#1b6e3c' }} aria-hidden="true"></i>
                      <span>Send via WhatsApp</span>
                      <span className="arrow-icon" aria-hidden="true">➔</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-pill-dark"
                      onClick={handleMailFallback}
                      style={{ width: '100%', justifyContent: 'center', minHeight: '48px' }}
                    >
                      <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                      <span>Send via Mail</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right / Second Column: Clean Direct Contact Directory */}
            <div className="contact-minimal-directory">
              <div className="contact-dir-item">
                <span className="contact-dir-label">Phone Numbers</span>
                <div className="contact-dir-phones">
                  <a href="tel:+918891790094" className="contact-dir-value">+91 88917 90094</a>
                  <a href="tel:+919746090044" className="contact-dir-value">+91 97460 90044</a>
                </div>
              </div>

              <div className="contact-dir-item">
                <span className="contact-dir-label">WhatsApp</span>
                <a href="https://wa.me/918891790094" target="_blank" rel="noreferrer" className="contact-dir-value is-inline-icon">
                  <i className="fa-brands fa-whatsapp" style={{ color: '#1f8a4c' }} aria-hidden="true"></i>
                  <span>+91 88917 90094 · Chat Now ➔</span>
                </a>
              </div>

              <div className="contact-dir-item">
                <span className="contact-dir-label">Mail Desk</span>
                <a href="mailto:alliancecncworks@gmail.com" className="contact-dir-value" style={{ wordBreak: 'break-word' }}>
                  alliancecncworks@gmail.com
                </a>
              </div>

              <div className="contact-dir-item">
                <span className="contact-dir-label">Workshop Hours</span>
                <span className="contact-dir-text">Mon to Sat, 9:00 AM to 6:00 PM IST</span>
              </div>

              <div className="contact-dir-item">
                <span className="contact-dir-label">Factory Location</span>
                <span className="contact-dir-text">Nedumangad, Trivandrum, Kerala 695541</span>
                <a
                  href="https://maps.google.com/?q=Nedumangad,Trivandrum,Kerala"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-dir-sublink"
                >
                  Open in Google Maps ➔
                </a>
              </div>

              <div className="contact-dir-item">
                <span className="contact-dir-label">Social Profiles</span>
                <div className="contact-social-grid">
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-social-card"
                  >
                    <div className="contact-social-icon instagram" aria-hidden="true">
                      <i className="fa-brands fa-instagram"></i>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <span className="contact-social-label">Instagram</span>
                      <span className="contact-social-val">Follow Projects ➔</span>
                    </div>
                  </a>

                  <a
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-social-card"
                  >
                    <div className="contact-social-icon linkedin" aria-hidden="true">
                      <i className="fa-brands fa-linkedin-in"></i>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <span className="contact-social-label">LinkedIn</span>
                      <span className="contact-social-val">Company Profile ➔</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

