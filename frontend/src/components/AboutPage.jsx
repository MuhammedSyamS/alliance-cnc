import React from 'react';
import AutoCarousel from './AutoCarousel';
import { getResponsiveSrcSet } from '../utils/responsiveImage';
import { MACHINERY_FLEET } from '../data/machineryData';
import useIsMobile from '../utils/useIsMobile';

export default function AboutPage({ onBackToHome, onNavigateToContact }) {
  const isMobile = useIsMobile(767);
  const workflowSteps = [
    {
      step: '01',
      title: 'CAD & 3D Drafting',
      desc: 'In house engineers review DWG, DXF, and 3D models to prepare production toolpaths.'
    },
    {
      step: '02',
      title: 'Nesting & Sample Proof',
      desc: 'Sheet layouts are optimized to cut waste, with physical samples produced for approval.'
    },
    {
      step: '03',
      title: 'CNC & Laser Machining',
      desc: 'Multi axis routing and fiber laser cutting executed in Nedumangad under continuous quality checks.'
    },
    {
      step: '04',
      title: 'Joinery & Finishing',
      desc: 'Experienced craftsmen hand sand, test fit interlocking joints, and apply protective coatings.'
    },
    {
      step: '05',
      title: 'Site Handover',
      desc: 'Finished components are securely packed and installed cleanly on site.'
    }
  ];

  const standards = [
    { label: '±0.05mm CNC Repeatability', text: 'Liquid cooled high RPM ceramic spindles maintain crisp joinery across 2500×1300mm beds.' },
    { label: '±0.03mm Fiber Laser Kerf', text: 'High pressure nitrogen assist produces clean Stainless Steel, GI sheet, and brass cuts.' },
    { label: 'Coastal Moisture Protection', text: 'Multi stage polyurethane and marine epoxy finishes built for Kerala humidity.' },
    { label: '100% Factory Direct Team', text: 'Work directly with the machining engineers and joinery team fabricating your project.' }
  ];

  return (
    <div className="dedicated-page-wrapper">
      {/* Minimal Architectural Hero */}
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
              <span className="about-eyebrow-plain">NEDUMANGAD, TRIVANDRUM · EST. 15+ YEARS</span>
              <h1 className="subpage-hero-title-dark">
                Industrial CNC Machining &amp; Architectural Fabrication
              </h1>
              <p className="subpage-hero-sub-dark">
                Multi axis CNC routing, fiber laser sheet cutting, and turnkey architectural joinery executed 100% in house at our Nedumangad factory.
              </p>

              <div className="subpage-inline-kpis">
                <div className="subpage-kpi-tile">
                  <span className="subpage-kpi-val">100+</span>
                  <span className="subpage-kpi-lbl">Projects Delivered</span>
                </div>
                <div className="subpage-kpi-tile">
                  <span className="subpage-kpi-val">15</span>
                  <span className="subpage-kpi-lbl">Materials Supported</span>
                </div>
                <div className="subpage-kpi-tile">
                  <span className="subpage-kpi-val">15+ Yrs</span>
                  <span className="subpage-kpi-lbl">Experience</span>
                </div>
                <div className="subpage-kpi-tile">
                  <span className="subpage-kpi-val">100%</span>
                  <span className="subpage-kpi-lbl">Factory Direct</span>
                </div>
              </div>
            </div>

            <div className="about-page-hero-photo">
              <img
                src="/images/facility/alliance-building.webp"
                srcSet={getResponsiveSrcSet('/images/facility/alliance-building.webp')}
                sizes="(max-width: 992px) 94vw, 560px"
                width="1280"
                height="720"
                alt="Full Alliance CNC Manufacturing Facility and Office Complex in Nedumangad"
                className="subpage-about-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Studio & Manufacturing Philosophy */}
      <section className="about-page-band is-stone">
        <div className="container">
          <div className="about-story-grid">
            <div className="about-page-office-photo">
              <img
                src="/images/facility/alliance-office.webp"
                srcSet={getResponsiveSrcSet('/images/facility/alliance-office.webp')}
                sizes="(max-width: 992px) 94vw, 540px"
                width="1280"
                height="853"
                loading="lazy"
                decoding="async"
                alt="Alliance Front Office and Architectural Consultation Studio in Nedumangad"
                className="subpage-about-img"
              />
            </div>

            <div>
              <span className="about-eyebrow-plain">OUR APPROACH</span>
              <h2 className="about-page-h2">
                In House Precision Without Outsourcing
              </h2>
              <p className="about-page-copy">
                Every stage from CAD drafting and sheet nesting to CNC cutting, fiber laser slicing, and fine joinery runs under one roof in Nedumangad. Keeping machining and assembly together lets architects and builders achieve tight tolerances without third party delays.
              </p>
              <p className="about-page-copy">
                Whether you bring standalone sheet cutting files or a full residential or commercial interior brief, you collaborate directly with the engineers fabricating your project.
              </p>
              <p className="about-page-location">
                <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                <span>Nedumangad, Trivandrum, Kerala 695541</span>
              </p>

              <div className="about-page-actions">
                <button
                  type="button"
                  className="btn btn-pill-sage"
                  onClick={onNavigateToContact}
                >
                  <span>Consult Our Factory Team</span>
                  <span className="arrow-icon" aria-hidden="true">➔</span>
                </button>
                <a
                  href="https://wa.me/918891790094"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-pill-dark"
                >
                  <i className="fa-brands fa-whatsapp" style={{ color: '#25D366' }} aria-hidden="true"></i>
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Machinery & Technical Standards */}
      <section className="about-page-band is-sage">
        <div className="container">
          <div className="about-page-section-head">
            <span className="about-eyebrow-plain">PRODUCTION INFRASTRUCTURE</span>
            <h2 className="about-page-h2">In House Machinery &amp; Standards</h2>
            <p className="about-page-sub">
              Dedicated CNC routing, fiber laser cutting, CO2 etching, 3D printing, and resin finishing stations calibrated for architectural work.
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

          {isMobile ? (
            <AutoCarousel
              items={standards}
              intervalMs={3100}
              showArrows={false}
              ariaLabel="Engineering Standards Carousel"
              className="about-standards-carousel"
              itemClassName="carousel-slide-service"
              renderItem={(std) => (
                <div className="about-standard-card carousel-card-fill">
                  <h3 className="about-standard-title">{std.label}</h3>
                  <p className="about-standard-desc">{std.text}</p>
                </div>
              )}
            />
          ) : (
            <div className="about-standards-grid">
              {standards.map((std, i) => (
                <div key={i} className="about-standard-card">
                  <h3 className="about-standard-title">{std.label}</h3>
                  <p className="about-standard-desc">{std.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5-Stage Process */}
      <section className="about-page-band is-white">
        <div className="container">
          <div className="about-page-section-head">
            <span className="about-eyebrow-plain">HOW WE WORK</span>
            <h2 className="about-page-h2">From CAD Drawing to Site Handover</h2>
            <p className="about-page-sub">
              Five streamlined stages from digital engineering review to on-site installation.
            </p>
          </div>

          {isMobile ? (
            <AutoCarousel
              items={workflowSteps}
              intervalMs={3000}
              showArrows={false}
              ariaLabel="5-Stage Fabrication Workflow Carousel"
              itemClassName="carousel-slide-service"
              renderItem={(wf) => (
                <div className="about-workflow-step-card carousel-card-fill">
                  <span className="about-workflow-num">{wf.step}</span>
                  <h3 className="about-workflow-title">{wf.title}</h3>
                  <p className="about-workflow-desc">{wf.desc}</p>
                </div>
              )}
            />
          ) : (
            <div className="about-workflow-grid">
              {workflowSteps.map((wf, idx) => (
                <div key={idx} className="about-workflow-step-card">
                  <span className="about-workflow-num">{wf.step}</span>
                  <h3 className="about-workflow-title">{wf.title}</h3>
                  <p className="about-workflow-desc">{wf.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Minimal Dark Closing CTA */}
      <section className="about-page-cta-band">
        <div className="container about-page-cta-inner">
          <h2 className="about-page-cta-title">
            Start Your Project with Alliance
          </h2>
          <p className="about-page-cta-sub">
            Send your CAD files or concept dimensions for direct engineering review and factory pricing.
          </p>
          <div className="about-page-cta-actions">
            <button type="button" className="btn btn-pill-sage" onClick={onNavigateToContact}>
              <span>Get in Touch</span>
              <span className="arrow-icon" aria-hidden="true">➔</span>
            </button>
            <button type="button" className="btn-pill-dark" onClick={onBackToHome}>
              <span>Return to Home</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

