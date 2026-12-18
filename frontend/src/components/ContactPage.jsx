import React, { useState } from 'react';
import { getResponsiveSrcSet } from '../utils/responsiveImage';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage({ onBackToHome }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'CNC Cutting (Priority #1)',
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

  const handleSubmit = (e) => {
    e.preventDefault();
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

  const handleWhatsAppSubmit = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    window.open(
      `https://wa.me/918891790094?text=${encodeURIComponent(whatsappSummary)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCopyBrief = async () => {
    const summaryText = `To: alliancecncworks@gmail.com\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.serviceType}\nSubstrate: ${formData.materialPreference}\n\nScope & Dimensions:\n${formData.projectScope || 'Requesting consultation'}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  const whatsappSummary = `Hello Alliance Team, Project Inquiry from ${formData.name} (${formData.phone}, ${formData.email}) — Service: ${formData.serviceType} | Material: ${formData.materialPreference}. Details: ${formData.projectScope || 'Requesting consultation'}`;
  const mailtoHref = `mailto:alliancecncworks@gmail.com?subject=${encodeURIComponent(`Project Inquiry: ${formData.serviceType} - ${formData.name}`)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.serviceType}\nSubstrate: ${formData.materialPreference}\n\nScope & Dimensions:\n${formData.projectScope || 'Please contact me to discuss requirements.'}`)}`;

  return (
    <div className="dedicated-page-wrapper">
      
      {/* Direct Engineering Desk Dark Top Banner */}
      <section className="subpage-hero-dark">
        <div className="container">
          <div className="subpage-crumb-row">
            <button type="button" className="subpage-back-link" onClick={onBackToHome}>
              <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
              <span>Back to Home</span>
            </button>
            <div className="subpage-crumb-trail">
              <span onClick={onBackToHome} className="crumb-link">Home</span>
              <span className="crumb-sep">/</span>
              <span className="crumb-current">Contact &amp; Inquiries</span>
            </div>
          </div>

          <div className="subpage-hero-split">
            <div className="subpage-hero-split-copy">
              <div className="section-subtitle-red">
                <span>DIRECT CNC MACHINING &amp; DESIGN INQUIRIES</span>
              </div>
              <h1 className="subpage-hero-title-light">
                Request CNC Machining &amp; <span className="text-crimson">Custom Design Estimates</span>
              </h1>
              <p className="subpage-hero-sub-light">
                Connect directly with our Nedumangad factory engineering desk for industrial CNC routing, fiber laser metal cutting, DWG reviews, and factory-direct interior fitout quotes.
              </p>
            </div>

            <div className="subpage-dark-metrics">
              <div className="subpage-dark-metric-box">
                <span className="subpage-dark-metric-val">2–4 Hrs</span>
                <span className="subpage-dark-metric-lbl">Initial CAD Review</span>
              </div>
              <div className="subpage-dark-metric-box">
                <span className="subpage-dark-metric-val">100%</span>
                <span className="subpage-dark-metric-lbl">Factory Direct</span>
              </div>
              <div className="subpage-dark-metric-box">
                <span className="subpage-dark-metric-val">Trivandrum</span>
                <span className="subpage-dark-metric-lbl">Nedumangad Hub</span>
              </div>
              <div className="subpage-dark-metric-box">
                <span className="subpage-dark-metric-val">Mon – Sat</span>
                <span className="subpage-dark-metric-lbl">9 AM – 6 PM IST</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section style={{ padding: '5.5rem 0', background: '#FFFFFF', color: '#1d1f1d' }}>
        <div className="container">
          
          <div className="contact-page-layout-grid">
            
            {/* Left Column: Direct Channels & Map */}
            <div style={{ minWidth: 0 }}>
              <div className="section-subtitle-red">
                <span>DIRECT COMMUNICATION</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, color: '#1d1f1d', margin: '0.75rem 0 1.25rem' }}>
                Factory Desk & Workshop Location
              </h2>
              <p style={{ color: '#353834', lineHeight: 1.7, marginBottom: '2.5rem', fontSize: '1.02rem' }}>
                Visit our Nedumangad fabrication studio or reach our design engineers directly. We provide rapid feasibility assessments, material samples, and transparent itemized estimates.
              </p>

              {/* Contact Channels Grid */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
                
                {/* Phone */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.2rem', background: '#f7faf5', border: '1px solid #dbe5d8', borderRadius: '14px', padding: '1.2rem 1.4rem' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#cfe3c8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1d1f1d', fontSize: '1.15rem', flexShrink: 0 }}>
                    <i className="fa-solid fa-phone"></i>
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#60685f', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>
                      KERALA FACTORY DIRECT HOTLINE
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem 1rem', alignItems: 'center' }}>
                      <a href="tel:+918891790094" style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1d1f1d', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                        +91 88917 90094
                      </a>
                      <a href="tel:+919746090044" style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1d1f1d', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                        +91 97460 90044
                      </a>
                    </div>
                    <span style={{ display: 'block', fontSize: '0.82rem', color: '#60685f', marginTop: '2px' }}>Mon - Sat, 9:00 AM - 6:00 PM (IST)</span>
                  </div>
                </div>

                {/* WhatsApp */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.2rem', background: '#f7faf5', border: '1px solid #dbe5d8', borderRadius: '14px', padding: '1.2rem 1.4rem' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#cfe3c8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#25D366', fontSize: '1.35rem', flexShrink: 0 }}>
                    <i className="fa-brands fa-whatsapp"></i>
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#60685f', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>
                      WHATSAPP ENGINEERING CHAT
                    </span>
                    <a href="https://wa.me/918891790094" target="_blank" rel="noreferrer" style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1d1f1d', textDecoration: 'none' }}>
                      +91 88917 90094 — Chat on WhatsApp ➔
                    </a>
                    <span style={{ display: 'block', fontSize: '0.82rem', color: '#60685f', marginTop: '2px' }}>Send photos, drawings, and dimension requests</span>
                  </div>
                </div>

                {/* Email */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.2rem', background: '#f7faf5', border: '1px solid #dbe5d8', borderRadius: '14px', padding: '1.2rem 1.4rem' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#cfe3c8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1d1f1d', fontSize: '1.15rem', flexShrink: 0 }}>
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#60685f', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>
                      OFFICIAL MAIL DESK
                    </span>
                    <a href="mailto:alliancecncworks@gmail.com" style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1d1f1d', textDecoration: 'none', wordBreak: 'break-word' }}>
                      alliancecncworks@gmail.com
                    </a>
                    <span style={{ display: 'block', fontSize: '0.82rem', color: '#60685f', marginTop: '2px' }}>Send CAD DXF / DWG / PDF files</span>
                  </div>
                </div>

                {/* Social Channels: Instagram & LinkedIn */}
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
                      <span className="contact-social-label">INSTAGRAM</span>
                      <span className="contact-social-val">Recent CNC &amp; Laser Work ➔</span>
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
                      <span className="contact-social-label">LINKEDIN</span>
                      <span className="contact-social-val">Alliance Company Profile ➔</span>
                    </div>
                  </a>
                </div>

              </div>

              {/* Styled Kerala Vector Map Container */}
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid #dbe5d8', background: '#1d1f1d' }}>
                <div style={{ height: '220px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div className="map-grid-mesh"></div>
                  <div className="map-roads-vector"></div>
                  <div className="map-pin-pulse">
                    <div className="pin-circle">
                      <i className="fa-solid fa-location-dot"></i>
                    </div>
                  </div>
                  <div className="map-label-chip">
                    <span>📍 Nedumangad, Trivandrum, Kerala</span>
                  </div>
                </div>
                <div style={{ padding: '0.9rem 1.25rem', background: '#f7faf5', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #dbe5d8' }}>
                  <span style={{ fontSize: '0.85rem', color: '#1d1f1d', fontWeight: 600 }}>Alliance Production Studio</span>
                  <a 
                    href="https://maps.google.com/?q=Nedumangad,Trivandrum,Kerala" 
                    target="_blank" 
                    rel="noreferrer"
                    style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1d1f1d', textDecoration: 'none' }}
                  >
                    Open in Google Maps ➔
                  </a>
                </div>
              </div>

              {/* Facility & Office Visual Guide */}
              <div className="contact-facility-preview-grid">
                <div className="workshop-img-frame contact-facility-card">
                  <img
                    src="/images/facility/alliance-building.webp"
                    srcSet={getResponsiveSrcSet('/images/facility/alliance-building.webp')}
                    sizes="(max-width: 640px) 100vw, 280px"
                    width="1280"
                    height="720"
                    loading="lazy"
                    decoding="async"
                    alt="Full Alliance CNC Manufacturing Complex in Nedumangad"
                    className="workshop-main-img"
                  />
                  <div className="workshop-caption-overlay">
                    <span>Full Alliance Facility</span>
                  </div>
                </div>
                <div className="workshop-img-frame contact-facility-card">
                  <img
                    src="/images/facility/alliance-office.webp"
                    srcSet={getResponsiveSrcSet('/images/facility/alliance-office.webp')}
                    sizes="(max-width: 640px) 100vw, 280px"
                    width="1280"
                    height="853"
                    loading="lazy"
                    decoding="async"
                    alt="Alliance Front Office Entrance in Nedumangad"
                    className="workshop-main-img"
                  />
                  <div className="workshop-caption-overlay">
                    <span>Alliance Front Office</span>
                  </div>
                </div>
              </div>

              {/* CAD Submission & Quotation Guidelines */}
              <div style={{ marginTop: '1.5rem', background: '#edf1ea', border: '1px solid #dbe5d8', borderRadius: '16px', padding: '1.35rem 1.5rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#1d1f1d', margin: '0 0 0.75rem', fontFamily: 'var(--font-heading)' }}>
                  CAD File &amp; Quote Submission Guide
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.84rem', color: '#353834', lineHeight: 1.5 }}>
                  <li><strong>Supported CAD Formats:</strong> DWG, DXF, STEP, STL, AI, CDR, and vector PDF drawings.</li>
                  <li><strong>Include for Instant Estimate:</strong> Substrate type, sheet thickness (mm), dimensions, and finish preference.</li>
                  <li><strong>Turnaround SLA:</strong> Technical feasibility check &amp; factory-direct quotation within 2–4 business hours.</li>
                  <li><strong>Service Reach:</strong> On-site measurement across Nedumangad &amp; Trivandrum, pan-Kerala dispatch, and GCC coordination.</li>
                </ul>
              </div>

            </div>

            {/* Right Column: Detailed Project Inquiry Form */}
            <div style={{ background: '#f7faf5', border: '1px solid #dbe5d8', borderRadius: '20px', padding: 'clamp(1.5rem, 4vw, 2.8rem)', boxShadow: '0 10px 30px rgba(29,31,29,0.05)' }}>
              
              <div style={{ marginBottom: '1.75rem' }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#60685f', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  MAIL &amp; PROJECT INQUIRY FORM
                </span>
                <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#1d1f1d', marginTop: '0.25rem' }}>
                  Send Your Project Details
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#60685f', marginTop: '0.35rem' }}>
                  Dispatches directly to <strong>alliancecncworks@gmail.com</strong> or WhatsApp — replies within 2–4 business hours.
                </p>
              </div>

              {submitted ? (
                <div style={{ background: '#e6f4ea', border: '1px solid #34a853', borderRadius: '12px', padding: '2rem', textAlign: 'center' }} role="status" aria-live="polite">
                  <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#34a853', color: '#fff', fontSize: '1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }} aria-hidden="true">
                    ✓
                  </div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e4620', marginBottom: '0.5rem' }}>
                    Mail Inquiry Ready to Send
                  </h4>
                  <p style={{ color: '#2d6a30', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    Thank you, <strong>{formData.name}</strong>. Use your preferred channel below to dispatch your inquiry to <strong>alliancecncworks@gmail.com</strong> or WhatsApp.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', marginBottom: '1.25rem' }}>
                    <a
                      href={mailtoHref}
                      className="btn btn-pill-dark"
                      style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                      <span>Open Mail App</span>
                    </a>
                    <a
                      href={`https://wa.me/918891790094?text=${encodeURIComponent(whatsappSummary)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-pill-sage"
                    >
                      <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      className="btn-pill-dark"
                      onClick={handleCopyBrief}
                      style={{ background: '#FFFFFF', color: '#1d1f1d', border: '1px solid #cbd9c7' }}
                    >
                      <i className="fa-regular fa-copy" aria-hidden="true"></i>
                      <span>{copied ? 'Copied!' : 'Copy Brief'}</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    className="form-reset-link dark-surface"
                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', serviceType: 'CNC Cutting (Priority #1)', materialPreference: 'Wood', projectScope: '' }); }}
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} noValidate>
                  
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
                      <label htmlFor="contact-page-phone" className="form-label">Phone / WhatsApp Number *</label>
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
                      <label className="form-label">Service Required</label>
                      <select 
                        className="craft-input"
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        style={{ cursor: 'pointer' }}
                      >
                        <option value="CNC Cutting (Priority #1)">CNC Cutting (Priority #1)</option>
                        <option value="Cutting & Engraving">Cutting & Engraving (Wood, Acrylic, ACP, Metal, etc.)</option>
                        <option value="Fiber Laser Metal Cutting">Fiber Laser Metal Cutting (SS & GI Sheet)</option>
                        <option value="Engraving Only (Mirror & Glass, No Cutting)">Engraving Only (Mirror &amp; Glass, No Cutting)</option>
                        <option value="Turnkey Interior & Exterior Execution">Turnkey Interior & Exterior Execution</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Primary Substrate</label>
                      <select 
                        className="craft-input"
                        value={formData.materialPreference}
                        onChange={(e) => setFormData({ ...formData, materialPreference: e.target.value })}
                        style={{ cursor: 'pointer' }}
                      >
                        <option value="Wood">Wood</option>
                        <option value="Acrylic">Acrylic</option>
                        <option value="ACP">ACP (Aluminium Composite Panel)</option>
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
                        <option value="Mirror (Engraving Only, No Cutting)">Mirror (Engraving Only, No Cutting)</option>
                        <option value="Glass (Engraving Only, No Cutting)">Glass (Engraving Only, No Cutting)</option>
                        <option value="Other / Need Recommendation">Other / Need Recommendation</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Project Scope & Dimensions</label>
                    <textarea 
                      rows={4}
                      placeholder="Tell us about your project dimensions, timeline, site location, or attach CAD requirements..." 
                      className="craft-input"
                      value={formData.projectScope}
                      onChange={(e) => setFormData({ ...formData, projectScope: e.target.value })}
                      style={{ resize: 'vertical' }}
                    ></textarea>
                  </div>

                  <div className="contact-form-submit-row">
                    <button type="submit" className="btn btn-pill-sage" style={{ width: '100%', justifyContent: 'center', minHeight: '48px' }}>
                      <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                      <span>Send Mail Inquiry</span>
                      <span className="arrow-icon">➔</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-pill-dark"
                      onClick={handleWhatsAppSubmit}
                      style={{ width: '100%', justifyContent: 'center', minHeight: '48px' }}
                    >
                      <i className="fa-brands fa-whatsapp" style={{ color: '#25D366' }} aria-hidden="true"></i>
                      <span>Send via WhatsApp</span>
                    </button>
                  </div>

                  <p style={{ fontSize: '0.78rem', color: '#60685f', textAlign: 'center', margin: 0 }}>
                    🔒 Direct factory engineering confidentiality. Your drawings are protected by NDA.
                  </p>
                </form>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section style={{ padding: '4.5rem 0', background: '#1d1f1d', color: '#f2f7f0', borderTop: '1px solid rgba(207,227,200,0.15)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, marginBottom: '1.25rem', fontFamily: 'var(--font-heading)' }}>
            Need Immediate Factory Assistance?
          </h2>
          <p style={{ color: '#c8d8c6', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
            Call or WhatsApp our managing desk directly for urgent architectural site cutovers.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:+918891790094" className="btn btn-pill-sage" style={{ textDecoration: 'none' }}>
              <span>Call +91 88917 90094</span>
              <span className="arrow-icon">➔</span>
            </a>
            <a href="tel:+919746090044" className="btn btn-pill-sage" style={{ textDecoration: 'none' }}>
              <span>Call +91 97460 90044</span>
              <span className="arrow-icon">➔</span>
            </a>
            <button className="btn-pill-dark" onClick={onBackToHome}>
              <span>Return to Home Overview</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

