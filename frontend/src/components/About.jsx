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
      {/* Section 1: Full-Bleed Facility & Capabilities Showcase */}
      <section className="about-precision-section facility-showcase-section" id="about-precision">
        {/* Corner Registration Marks */}
        <span className="facility-crosshair is-tl" aria-hidden="true"></span>
        <span className="facility-crosshair is-tr" aria-hidden="true"></span>
        <span className="facility-crosshair is-bl" aria-hidden="true"></span>
        <span className="facility-crosshair is-br" aria-hidden="true"></span>

        <div className="container facility-showcase-inner">
          {/* Top Bar: Coordinates Metadata + Architectural Copy */}
          <div className="facility-showcase-top">
            <div className="facility-meta-bar">
              <span className="facility-meta-eyebrow">
                02 / OUR FACILITY &amp; CAPABILITIES &bull; NEDUMANGAD, TRIVANDRUM
              </span>
              <span className="facility-meta-coords">
                8.6083&deg; N, 76.9937&deg; E &bull; EST. 2009
              </span>
            </div>

            <div className="facility-hero-copy">
              <h2 className="facility-showcase-title">
                Industrial CNC Cutting<br />&amp; Precision Fabrication.
              </h2>
              <p className="facility-showcase-desc">
                Multi axis cutting, fiber laser metal slicing, and precision engraving across wood, acrylic, ACP, metal, and mirror, plus glass engraving. Direct from our Trivandrum workshop.
              </p>
            </div>
          </div>

          {/* Circular Dual-Photo Background / Mobile Media Stage (dot-free, arrow-free) */}
          <div className="facility-showcase-media">
            <AutoCarousel
              items={facilityPhotos}
              intervalMs={2600}
              showArrows={false}
              respectReducedMotion={false}
              ariaLabel="Alliance Facility and Office Gallery"
              className="about-facility-carousel facility-bg-carousel"
              itemClassName="carousel-slide-facility"
              renderItem={(photo, _idx, meta) => (
                <div className="facility-bg-frame carousel-card-fill">
                  <img
                    src={photo.src}
                    srcSet={getResponsiveSrcSet(photo.src)}
                    sizes="100vw"
                    width={photo.width}
                    height={photo.height}
                    loading={meta?.isClone ? 'lazy' : 'eager'}
                    decoding="async"
                    draggable="false"
                    alt={meta?.isClone ? '' : photo.alt}
                    className={`facility-bg-img ${photo.id === 'alliance-building' ? 'is-building' : 'is-office'}`}
                  />
                </div>
              )}
            />
            <div className="facility-showcase-scrim" aria-hidden="true"></div>
          </div>

          {/* Bottom Frosted Dock: Stats + Materials + CTAs */}
          <div className="facility-showcase-dock">
            <div className="facility-dock-stats" aria-label="Facility track record">
              <div className="facility-dock-stat">
                <span className="facility-stat-val">15+ Years</span>
                <span className="facility-stat-lbl">Experience</span>
              </div>
              <div className="facility-dock-divider" aria-hidden="true"></div>
              <div className="facility-dock-stat">
                <span className="facility-stat-val">100+ Projects</span>
                <span className="facility-stat-lbl">Delivered</span>
              </div>
              <div className="facility-dock-divider" aria-hidden="true"></div>
              <div className="facility-dock-stat">
                <span className="facility-stat-val">100% Direct</span>
                <span className="facility-stat-lbl">Factory Direct</span>
              </div>
            </div>

            <div className="facility-dock-actions">
              <span className="facility-dock-materials">
                WOOD &bull; ACRYLIC &bull; ACP &bull; SHEET METAL &bull; METAL &bull; MIRROR &bull; GLASS
              </span>
              <div className="facility-dock-cta-row">
                <a
                  href="#contact"
                  className="facility-cta-solid"
                  onClick={(e) => handleLink(e, 'contact')}
                >
                  <span>Request a Factory Quote</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
                <a
                  href="#services"
                  className="facility-cta-link"
                  onClick={(e) => handleLink(e, 'services')}
                >
                  View Capabilities
                </a>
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
