import React from 'react';
import AutoCarousel from './AutoCarousel';
import { getResponsiveSrcSet } from '../utils/responsiveImage';
import { MACHINERY_FLEET } from '../data/machineryData';

export default function AboutPage({ onBackToHome, onNavigateToContact }) {

  const workflowSteps = [
    {
      step: '01',
      title: 'CAD & 3D Vector Drafting',
      desc: 'Our in-house engineers review architectural DWG, DXF, and 3D Rhino/SketchUp models, translating concepts into toolpaths.'
    },
    {
      step: '02',
      title: 'Material Nesting & Sample Proof',
      desc: 'We optimize sheet layouts to reduce waste and produce physical cut samples in specified substrates for architect sign-off.'
    },
    {
      step: '03',
      title: 'Multi-Axis CNC & Laser Machining',
      desc: 'High-precision machining runs in our Nedumangad facility with real-time spindle monitoring and continuous dimension checks.'
    },
    {
      step: '04',
      title: 'Craft Joinery & Surface Finishing',
      desc: 'Experienced Kerala craftsmen hand-sand, assemble interlocking joints, and apply multi-coat polyurethane polishes.'
    },
    {
      step: '05',
      title: 'Turnkey Handover & Site Assembly',
      desc: 'Finished spatial components are protective-wrapped and delivered directly to the site for seamless installation.'
    }
  ];

  return (
    <div className="dedicated-page-wrapper">
      
      {/* Editorial Workshop Split Top Section */}
      <section className="subpage-hero-about subpage-hero-light">
        <div className="container">
          <div className="subpage-crumb-row">
            <button type="button" className="subpage-back-link" onClick={onBackToHome}>
              <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
              <span>Back to Home</span>
            </button>
            <div className="subpage-crumb-trail">
              <span onClick={onBackToHome} className="crumb-link">Home</span>
              <span className="crumb-sep">/</span>
              <span className="crumb-current">About Us</span>
            </div>
          </div>

          <div className="subpage-about-grid">
            <div>
              <div className="section-subtitle-red">
                <span>ABOUT ALLIANCE CNC &amp; LASER SOLUTIONS</span>
              </div>
              <h1 className="subpage-hero-title-dark">
                Industrial CNC Machining &amp; <span className="text-crimson">Architectural Fabrication</span>
              </h1>
              <p className="subpage-hero-sub-dark">
                Heavy-duty CNC routing, multi-axis milling, and industrial fiber laser cutting facility in Nedumangad, Trivandrum delivering factory-direct spatial components and turnkey interiors.
              </p>

              <div className="subpage-inline-kpis">
                <div className="subpage-kpi-tile">
                  <span className="subpage-kpi-val">5-Axis</span>
                  <span className="subpage-kpi-lbl">Industrial CNC</span>
                </div>
                <div className="subpage-kpi-tile">
                  <span className="subpage-kpi-val">12mm</span>
                  <span className="subpage-kpi-lbl">Fiber Laser</span>
                </div>
                <div className="subpage-kpi-tile">
                  <span className="subpage-kpi-val">15+</span>
                  <span className="subpage-kpi-lbl">Years Precision</span>
                </div>
                <div className="subpage-kpi-tile">
                  <span className="subpage-kpi-val">100%</span>
                  <span className="subpage-kpi-lbl">Factory Direct</span>
                </div>
              </div>
            </div>

            <div className="subpage-about-media">
              <img
                src="/images/machines/wood-rotary-v2.webp"
                srcSet={getResponsiveSrcSet('/images/machines/wood-rotary-v2.webp')}
                sizes="(max-width: 992px) 94vw, 520px"
                width="640"
                height="400"
                alt="Alliance CNC Machining Facility in Nedumangad, Trivandrum"
                className="subpage-about-img"
              />
              <span className="subpage-about-tag">Nedumangad Factory Floor</span>
            </div>
          </div>
        </div>
      </section>

      {/* Story & Facility Overview Section */}
      <section className="about-deepdive-section" style={{ padding: '5.5rem 0', background: '#FFFFFF', color: '#1d1f1d' }}>
        <div className="container">
          <div className="about-story-grid">
            <div>
              <div className="section-subtitle-red">
                <span>OUR MANUFACTURING PHILOSOPHY</span>
              </div>
              <h2 className="heading-md" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)', fontWeight: 800, margin: '0.75rem 0 1.5rem', lineHeight: 1.2 }}>
                High-Tolerance CNC & Laser Machining Powerhouse in Kerala
              </h2>
              <p style={{ color: '#353834', lineHeight: 1.7, marginBottom: '1.25rem', fontSize: '1.02rem' }}>
                Alliance is built from the ground up as a precision manufacturing powerhouse. Our facility is equipped with industrial 5-axis CNC routers, high-power fiber laser metal cutters, and automated nesting systems to handle the most demanding architectural challenges.
              </p>
              <p style={{ color: '#353834', lineHeight: 1.7, marginBottom: '1.25rem', fontSize: '1.02rem' }}>
                While traditional carpentry cannot achieve the sub-millimeter tolerances required for modern parametric architecture, and generic interior designers must outsource their machining to third parties, Alliance executes all cutting, routing, and fabrication in-house. In addition, our integrated design and joinery studio assists architects, builders, and brands with complete turnkey interior and exterior spatial execution.
              </p>
              <p style={{ color: '#353834', lineHeight: 1.7, marginBottom: '2rem', fontSize: '1.02rem' }}>
                We operate on a <strong>100% factory-direct model</strong>. Whether you require standalone CNC routing components or a complete turnkey interior fitout, you work directly with our engineering machinists.
              </p>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button 
                  className="btn btn-pill-sage"
                  onClick={onNavigateToContact}
                >
                  <span>Consult Our Factory Team</span>
                  <span className="arrow-icon">➔</span>
                </button>
                <a 
                  href="https://wa.me/918891790094" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="btn-pill-dark"
                  style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <i className="fa-brands fa-whatsapp" style={{ color: '#25D366' }}></i>
                  <span>Direct WhatsApp Desk</span>
                </a>
              </div>
            </div>

            <div className="about-story-media">
              <div className="about-story-photo-stack">
                <div className="workshop-img-frame about-story-frame">
                  <img
                    src="/images/facility/alliance-building.webp"
                    srcSet={getResponsiveSrcSet('/images/facility/alliance-building.webp')}
                    sizes="(max-width: 992px) 100vw, 560px"
                    width="1280"
                    height="720"
                    loading="lazy"
                    decoding="async"
                    alt="Full Alliance CNC Manufacturing Building and Machining Bay in Nedumangad"
                    className="workshop-main-img"
                  />
                  <div className="workshop-caption-overlay">
                    <span>Full Alliance Building — CNC Workshop Bay &amp; Office</span>
                  </div>
                </div>
                <div className="workshop-img-frame about-story-frame">
                  <img
                    src="/images/facility/alliance-office.webp"
                    srcSet={getResponsiveSrcSet('/images/facility/alliance-office.webp')}
                    sizes="(max-width: 992px) 100vw, 560px"
                    width="1280"
                    height="853"
                    loading="lazy"
                    decoding="async"
                    alt="Alliance Front Office and Architectural Consultation Studio"
                    className="workshop-main-img"
                  />
                  <div className="workshop-caption-overlay">
                    <span>Alliance Office &amp; Design Consultation Studio</span>
                  </div>
                </div>
              </div>
              <div style={{ background: '#edf1ea', padding: '1.25rem 1.5rem', borderRadius: '12px', marginTop: '1.25rem', border: '1px solid #dbe5d8', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: '#cfe3c8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <i className="fa-solid fa-location-dot" style={{ color: '#1d1f1d' }}></i>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.92rem', fontWeight: 700, color: '#1d1f1d', margin: 0 }}>Alliance Production & Engineering Hub</h4>
                  <p style={{ fontSize: '0.82rem', color: '#60685f', margin: '2px 0 0 0' }}>Nedumangad, Trivandrum, Kerala 695541</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Machinery & Technology Deep Dive */}
      <section className="about-machinery-section" style={{ padding: '5.5rem 0', background: '#edf1ea', color: '#1d1f1d', borderTop: '1px solid #dbe5d8', borderBottom: '1px solid #dbe5d8' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem auto' }}>
            <div className="section-subtitle-red" style={{ justifyContent: 'center' }}>
              <span>IN-HOUSE INFRASTRUCTURE</span>
            </div>
            <h2 className="heading-md" style={{ fontSize: 'clamp(2rem, 3.6vw, 2.8rem)', fontWeight: 800, margin: '0.5rem 0 1rem' }}>
              Industrial Machinery & Machining Capabilities
            </h2>
            <p style={{ color: '#353834', fontSize: '1.05rem', lineHeight: 1.6 }}>
              Every cut, contour, and joinery component is produced on our own factory floor using state-of-the-art multi-axis CNC routers and high-output fiber lasers.
            </p>
          </div>

          <AutoCarousel
            items={MACHINERY_FLEET}
            speed={30}
            ariaLabel="Industrial CNC and Laser Machinery Fleet"
            itemClassName="carousel-slide-machinery"
            renderItem={(m) => (
              <article className="machinery-carousel-card carousel-card-fill">
                <div className="machinery-card-media">
                  <img
                    src={m.img}
                    srcSet={getResponsiveSrcSet(m.img)}
                    sizes="(max-width: 680px) 84vw, (max-width: 1080px) 46vw, 440px"
                    width="640"
                    height="400"
                    alt={m.title}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                    className="machinery-card-img"
                  />
                </div>
                <div className="machinery-card-body">
                  <h3 className="machinery-card-title">{m.title}</h3>
                  <p className="machinery-card-desc">{m.desc}</p>
                  <div className="machinery-specs-box">
                    <span className="machinery-specs-heading">KEY SPECIFICATIONS</span>
                    <ul className="machinery-specs-list">
                      {m.specs.map((spec, sIdx) => (
                        <li key={sIdx}>
                          <span className="spec-check" aria-hidden="true">✓</span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            )}
          />
        </div>
      </section>

      {/* 5-Stage Execution Workflow + Technical Quality Standards */}
      <section style={{ padding: '5.5rem 0', background: '#FFFFFF', color: '#1d1f1d' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem auto' }}>
            <div className="section-subtitle-red" style={{ justifyContent: 'center' }}>
              <span>FACTORY WORKFLOW</span>
            </div>
            <h2 className="heading-md" style={{ fontSize: 'clamp(2rem, 3.6vw, 2.8rem)', fontWeight: 800, margin: '0.5rem 0 1rem' }}>
              From Digital Concept to On-Site Reality
            </h2>
            <p style={{ color: '#353834', fontSize: '1.05rem', lineHeight: 1.6 }}>
              Our 5-stage turnkey workflow guarantees architectural fidelity, tight tolerances, and predictable handover schedules.
            </p>
          </div>

          <div className="about-workflow-grid">
            {workflowSteps.map((wf, idx) => (
              <div 
                key={idx} 
                style={{ 
                  background: '#f7faf5', 
                  borderRadius: '14px', 
                  padding: '1.75rem 1.4rem', 
                  border: '1px solid #dbe5d8',
                  position: 'relative'
                }}
              >
                <span style={{ fontSize: '2rem', fontWeight: 900, color: '#b9d6b1', display: 'block', marginBottom: '0.5rem', lineHeight: 1 }}>
                  {wf.step}
                </span>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1d1f1d', marginBottom: '0.75rem' }}>
                  {wf.title}
                </h4>
                <p style={{ fontSize: '0.86rem', color: '#353834', lineHeight: 1.55 }}>
                  {wf.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Engineering Quality & Tolerance Standards */}
          <div style={{ marginTop: '3.5rem', paddingTop: '3rem', borderTop: '1px solid #dbe5d8' }}>
            <div style={{ marginBottom: '1.75rem' }}>
              <span className="section-eyebrow-dark">QUALITY BENCHMARKS</span>
              <h3 style={{ fontSize: 'clamp(1.45rem, 2.6vw, 2rem)', fontWeight: 800, color: '#1d1f1d', fontFamily: 'var(--font-heading)', margin: '0.25rem 0 0' }}>
                Engineering Tolerances &amp; Facility Standards
              </h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1.15rem' }}>
              {[
                { label: '±0.05mm CNC Repeatability', text: 'Liquid-cooled high-RPM ceramic spindles maintain crisp interlocking joinery across 2500×1300mm beds.' },
                { label: '±0.03mm Fiber Laser Kerf', text: 'High-pressure nitrogen assist gas produces burr-free Stainless Steel, GI sheet & brass cut faces.' },
                { label: 'Kerala Coastal Moisture Seal', text: 'Multi-stage polyurethane & marine epoxy coatings protect timber slabs and interior millwork.' },
                { label: 'Direct Factory Economics', text: 'Zero outsourcing middlemen — direct engineering coordination in Nedumangad & GCC dispatch.' }
              ].map((std, i) => (
                <div key={i} style={{ background: '#edf1ea', border: '1px solid #dbe5d8', borderRadius: '14px', padding: '1.25rem' }}>
                  <h4 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#1d1f1d', marginBottom: '0.45rem', fontFamily: 'var(--font-heading)' }}>
                    {std.label}
                  </h4>
                  <p style={{ fontSize: '0.84rem', color: '#353834', lineHeight: 1.55, margin: 0 }}>
                    {std.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section style={{ padding: '4.5rem 0', background: '#1d1f1d', color: '#f2f7f0', borderTop: '1px solid rgba(207,227,200,0.15)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, marginBottom: '1.25rem', fontFamily: 'var(--font-heading)' }}>
            Start Your Custom Architectural Project with Alliance
          </h2>
          <p style={{ color: '#c8d8c6', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
            Send us your CAD drawings or concept sketches for instant engineer review and factory-direct pricing.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-pill-sage" onClick={onNavigateToContact}>
              <span>Get in Touch with Our Team</span>
              <span className="arrow-icon">➔</span>
            </button>
            <button className="btn-pill-dark" onClick={onBackToHome}>
              <span>Return to Home Overview</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

