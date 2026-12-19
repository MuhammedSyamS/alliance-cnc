import React from 'react';
import AutoCarousel from './AutoCarousel';
import { getResponsiveSrcSet } from '../utils/responsiveImage';
import { MACHINERY_FLEET } from '../data/machineryData';

export default function About({ onNavigate, onNavigateToAbout }) {
  const facilityPhotos = [
    {
      id: 'alliance-office',
      src: '/images/facility/alliance-office-v3.webp',
      width: 1280,
      height: 852,
      alt: 'Alliance CNC Office and Architectural Consultation Studio in Nedumangad, Trivandrum'
    },
    {
      id: 'alliance-building',
      src: '/images/facility/alliance-building-v3.webp',
      width: 1280,
      height: 720,
      alt: 'Alliance CNC Manufacturing Facility and Full Building Exterior in Nedumangad, Trivandrum'
    }
  ];

  const handleLink = (e, pageKey) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(pageKey);
    }
  };

  return (
    <>
      {/* Section 1: Architectural Facility & Capabilities Showcase */}
      <section className="about-precision-section facility-editorial-section" id="about-precision">
        <div className="container">
          {/* Architectural Top Rule & Metadata Strip */}
          <div className="facility-ed-topbar">
            <span className="facility-ed-eyebrow">
              02 / OUR FACILITY &amp; CAPABILITIES &bull; NEDUMANGAD, TRIVANDRUM
            </span>
            <span className="facility-ed-coords">
              8.6083&deg; N, 76.9937&deg; E &bull; EST. 2009
            </span>
          </div>

          <div className="facility-ed-grid">
            {/* Editorial Copy, KPIs & CTAs */}
            <div className="facility-ed-content">
              <h2 className="facility-ed-title">
                Industrial CNC Cutting &amp; Precision Fabrication.
              </h2>

              <p className="facility-ed-desc">
                Multi axis cutting, fiber laser metal slicing, and precision engraving across wood, acrylic, ACP, metal, and mirror, plus glass engraving. Direct from our Trivandrum workshop.
              </p>

              <div className="facility-ed-stats" aria-label="Facility track record">
                <div className="facility-ed-stat">
                  <span className="facility-ed-stat-val">15+ Years</span>
                  <span className="facility-ed-stat-lbl">Experience</span>
                </div>
                <div className="facility-ed-stat-sep" aria-hidden="true"></div>
                <div className="facility-ed-stat">
                  <span className="facility-ed-stat-val">100+ Projects</span>
                  <span className="facility-ed-stat-lbl">Delivered</span>
                </div>
                <div className="facility-ed-stat-sep" aria-hidden="true"></div>
                <div className="facility-ed-stat">
                  <span className="facility-ed-stat-val">100% Direct</span>
                  <span className="facility-ed-stat-lbl">Factory Direct</span>
                </div>
              </div>

              <div className="facility-ed-materials">
                WOOD &bull; ACRYLIC &bull; ACP &bull; SHEET METAL &bull; METAL &bull; MIRROR &bull; GLASS
              </div>

              <div className="facility-ed-actions">
                <a
                  href="#contact"
                  className="facility-ed-btn-primary"
                  onClick={(e) => handleLink(e, 'contact')}
                >
                  <span>Request a Factory Quote</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
                <a
                  href="#services"
                  className="facility-ed-btn-secondary"
                  onClick={(e) => handleLink(e, 'services')}
                >
                  View Capabilities
                </a>
              </div>
            </div>

            {/* Unobstructed 16:9 Circular Dual-Image Gallery Stage */}
            <div className="facility-ed-media">
              <div className="facility-ed-frame">
                <AutoCarousel
                  items={facilityPhotos}
                  intervalMs={2600}
                  showArrows={false}
                  respectReducedMotion={false}
                  ariaLabel="Alliance Facility and Office Gallery"
                  className="about-facility-carousel facility-ed-carousel"
                  itemClassName="carousel-slide-facility"
                  renderItem={(photo, _idx, meta) => (
                    <div className="facility-ed-photo-wrap carousel-card-fill">
                      <img
                        src={photo.src}
                        srcSet={getResponsiveSrcSet(photo.src)}
                        sizes="(max-width: 1023px) 94vw, 720px"
                        width={photo.width}
                        height={photo.height}
                        loading={meta?.isClone ? 'lazy' : 'eager'}
                        decoding="async"
                        draggable="false"
                        alt={meta?.isClone ? '' : photo.alt}
                        className={`facility-ed-img ${photo.id === 'alliance-building' ? 'is-building' : 'is-office'}`}
                      />
                    </div>
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Dedicated Partitioned In-House Machinery Showcase */}
      <section className="home-machinery-section" id="machinery-fleet">
        <div className="container">
          <div className="home-machinery-showcase">
            <div className="home-machinery-header">
              <span className="about-eyebrow-plain">PRODUCTION EQUIPMENT</span>
              <h3 className="home-machinery-title">In House Machinery Fleet</h3>
              <p className="home-machinery-sub">
                Dedicated fiber laser cutting, CO2 laser engraving, rotary wood carving, industrial 3D printing, and epoxy resin stations under one roof.
              </p>
            </div>
            <AutoCarousel
              items={MACHINERY_FLEET}
              speed={30}
              showArrows={false}
              ariaLabel="Alliance In-House Machinery Fleet"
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
                    <h4 className="machinery-card-title">{m.title}</h4>
                    <p className="machinery-card-desc">{m.desc}</p>
                  </div>
                </article>
              )}
            />
          </div>

          {onNavigateToAbout && (
            <div className="about-discover-wrap" style={{ marginTop: '2.5rem', textAlign: 'center' }}>
              <button
                type="button"
                className="btn btn-pill-sage section-cta-pill"
                onClick={onNavigateToAbout}
              >
                <span>Explore About Us</span>
                <span className="arrow-icon" aria-hidden="true">➔</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
