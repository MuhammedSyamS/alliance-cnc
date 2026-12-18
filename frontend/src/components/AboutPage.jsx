import React from 'react';
import AutoCarousel from './AutoCarousel';
import { getResponsiveSrcSet } from '../utils/responsiveImage';

export default function AboutPage({ onBackToHome, onNavigateToContact }) {
  const machinerySpecs = [
    {
      id: 'cnc-router-5axis',
      title: '5-Axis Multi-Head Industrial CNC Router',
      category: 'CNC Cutting Priority • Wood, Acrylic, ACP, MDF, WPC',
      img: '/assets/images/cnc_machinery.webp',
      specs: [
        'High-torque 24,000 RPM liquid-cooled ceramic spindle',
        '2500mm × 1300mm vacuum hold-down bed',
        'Multi-axis simultaneous 3D contouring & sheet nesting',
        'Automated 12-tool carousel for complex spatial cuts'
      ],
      desc: 'Engineered for high-speed CNC cutting, 3D relief carving, deep architectural fluting, and precision sizing across Wood, Acrylic, ACP, MDF, Plywood, WPC, PVC, Gypsum board, Foam board, and Forex sheet.'
    },
    {
      id: 'fiber-laser-metal',
      title: 'High-Power Fiber Laser Metal Cutting System',
      category: 'Stainless Steel • GI Sheet • Metal',
      img: '/images/craft/hero_laser_sparks.webp',
      specs: [
        'Ultra-narrow beam kerf with burr-free polished edge cut',
        'Precision slicing in Stainless Steel, GI sheet, Brass & Metal',
        'High-pressure nitrogen assist gas for zero-oxide cut faces',
        'Computer-guided optical registration for intricate jali'
      ],
      desc: 'Delivers laser-clean cuts for luxury entrance doors, custom metal signage, GI sheet fabrication, and architectural facade panels.'
    },
    {
      id: 'precision-engraving',
      title: 'Precision Surface Engraving Systems',
      category: 'Mirror & Glass (Engraving Only, No Cutting)',
      img: '/images/craft/laser_metal_ornate.webp',
      specs: [
        'Surface engraving only on Mirror and Glass (no glass cutting)',
        'Deep surface engraving on Wood, Acrylic, and Metals',
        'Optical positioning for crisp monograms & architectural branding',
        'Permanent, scratch-resistant frosted etching finish'
      ],
      desc: 'Produces intricate custom engraving, luxury mirror motifs, and frosted glass surface etching (strictly engraving only on glass and mirror).'
    },
    {
      id: 'finishing-joinery',
      title: 'Dust-Free Climate Polish & Joinery Studio',
      category: 'Turnkey Architectural Finish',
      img: '/images/craft/workshop_craftsmen.webp',
      specs: [
        'Temperature and humidity controlled spray booth',
        'Marine-grade polyurethane (PU) matte and high-gloss coats',
        '100% waterproof seal against coastal Kerala moisture',
        'Full trial assembly before on-site project handover'
      ],
      desc: 'Guarantees that all interior and exterior timber installations resist Kerala monsoon dampness, termite intrusion, and tropical temperature shifts.'
    }
  ];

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
      
      {/* Top Breadcrumb & Back Bar */}
      <div className="testimonials-top-bar">
        <div className="container testimonials-top-bar-container">
          <button className="btn-back-home" onClick={onBackToHome}>
            <i className="fa-solid fa-arrow-left"></i>
            <span>Back to Home</span>
          </button>
          <div className="testimonials-breadcrumbs">
            <span onClick={onBackToHome} className="crumb-link">Home</span>
            <span className="crumb-sep">/</span>
            <span className="crumb-current">About Us</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="testimonials-hero-section">
        <div className="container">
          <div className="section-subtitle-red">
            <span>ABOUT ALLIANCE CNC & LASER SOLUTIONS</span>
          </div>
          <h1 className="testimonials-hero-title">
            Industrial CNC Machining & <span className="text-crimson">Architectural Fabrication</span>
          </h1>
          <p className="testimonials-hero-sub">
            Alliance is a heavy-duty CNC routing, multi-axis milling, and industrial fiber laser cutting facility based in Nedumangad, Trivandrum. Backed by digital manufacturing machinery and high-tolerance fabrication systems, we deliver precision components and turnkey interior-exterior spatial execution.
          </p>

          {/* Metrics summary bar */}
          <div className="testimonials-stats-bar">
            <div className="stat-pill-box">
              <span className="stat-bold-num">5-Axis</span>
              <span className="stat-label">Industrial CNC</span>
            </div>
            <div className="stat-pill-box">
              <span className="stat-bold-num">12mm</span>
              <span className="stat-label">Fiber Laser Capacity</span>
            </div>
            <div className="stat-pill-box">
              <span className="stat-bold-num">15+</span>
              <span className="stat-label">Years CNC Precision</span>
            </div>
            <div className="stat-pill-box">
              <span className="stat-bold-num">100%</span>
              <span className="stat-label">Factory Direct Pricing</span>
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
              <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 12px 35px rgba(0,0,0,0.1)', border: '1px solid #dbe5d8' }}>
                <img
                  src="/images/craft/workshop_craftsmen.webp"
                  srcSet={getResponsiveSrcSet('/images/craft/workshop_craftsmen.webp')}
                  sizes="(max-width: 992px) 100vw, 560px"
                  width="1200"
                  height="896"
                  loading="lazy"
                  decoding="async"
                  alt="Alliance In-House Craftsmen and Engineers Reviewing Architectural CNC Drawings"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
              <div style={{ background: '#edf1ea', padding: '1.25rem 1.5rem', borderRadius: '12px', marginTop: '1.25rem', border: '1px solid #dbe5d8', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: '#cfe3c8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <i className="fa-solid fa-location-dot" style={{ color: '#1d1f1d' }}></i>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.92rem', fontWeight: 700, color: '#1d1f1d', margin: 0 }}>Alliance Production & Engineering Hub</h4>
                  <p style={{ fontSize: '0.82rem', color: '#60685f', margin: '2px 0 0 0' }}>Nedumangad, Trivandrum, Kerala 695541 • GCC Desk: +973 35985107</p>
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
            items={machinerySpecs}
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
                  <span className="machinery-cat-pill">{m.category}</span>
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

      {/* 5-Stage Execution Workflow */}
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

