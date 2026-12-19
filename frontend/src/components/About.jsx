import React from 'react';
import AutoCarousel from './AutoCarousel';
import { getResponsiveSrcSet } from '../utils/responsiveImage';
import { MACHINERY_FLEET } from '../data/machineryData';
import useIsMobile from '../utils/useIsMobile';

export default function About({ onNavigateToAbout }) {
  const isMobile = useIsMobile(767);
  const facilityPhotos = [
    {
      id: 'alliance-office',
      src: '/images/facility/alliance-office.webp',
      width: 1280,
      height: 853,
      alt: 'Alliance CNC Office and Architectural Consultation Studio in Nedumangad, Trivandrum'
    },
    {
      id: 'alliance-building',
      src: '/images/facility/alliance-building.webp',
      width: 1280,
      height: 720,
      alt: 'Alliance CNC Manufacturing Facility and Full Building Exterior in Nedumangad, Trivandrum'
    }
  ];
  const values = [
    { id: 'quality', title: 'Quality', desc: 'Strict material integrity & laser edge precision' },
    { id: 'innovation', title: 'Innovation', desc: '3D CAD modeling & multi axis CNC machining' },
    { id: 'customer-focus', title: 'Customer Focus', desc: 'Concept to installation engineering support' },
    { id: 'sustainability', title: 'Sustainability', desc: 'Optimized sheet nesting reducing waste' }
  ];

  return (
    <>
      {/* Section 1: Corporate Office & Engineering Overview */}
      <section className="about-precision-section" id="about-precision">
        <div className="container about-layout-flow">
          <div className="about-editorial-grid">
            <div className="about-editorial-figure">
              <AutoCarousel
                items={facilityPhotos}
                intervalMs={2200}
                showArrows={false}
                respectReducedMotion={false}
                ariaLabel="Alliance Facility and Office Gallery"
                className="about-facility-carousel"
                itemClassName="carousel-slide-facility"
                renderItem={(photo, _idx, meta) => (
                  <div className="about-office-photo-wrap carousel-card-fill">
                    <img
                      src={photo.src}
                      srcSet={getResponsiveSrcSet(photo.src)}
                      sizes="(max-width: 992px) 100vw, 580px"
                      width={photo.width}
                      height={photo.height}
                      loading={meta?.isClone ? 'lazy' : 'eager'}
                      decoding="async"
                      draggable="false"
                      alt={meta?.isClone ? '' : photo.alt}
                      className="about-office-photo"
                    />
                  </div>
                )}
              />
            </div>

            <div className="about-editorial-body">
              <span className="about-eyebrow-plain">NEDUMANGAD, TRIVANDRUM</span>
              <h2 className="about-main-heading">
                Industrial CNC &amp; Fabrication
              </h2>
              <p className="about-main-desc">
                Alliance operates an integrated CNC machining and fabrication studio delivering multi axis cutting, fiber laser metal slicing, and engraving across wood, acrylic, ACP, metal, and mirror, plus precision engraving only on glass.
              </p>

              <div className="about-editorial-stats" aria-label="Facility track record">
                <div className="about-editorial-stat">
                  <span className="stat-number">100+</span>
                  <span className="stat-text">Projects Delivered</span>
                </div>
                <div className="about-editorial-stat">
                  <span className="stat-number">15+</span>
                  <span className="stat-text">Years Experience</span>
                </div>
                <div className="about-editorial-stat">
                  <span className="stat-number">100%</span>
                  <span className="stat-text">Factory Direct</span>
                </div>
              </div>

              {isMobile ? (
                <AutoCarousel
                  items={values}
                  intervalMs={1750}
                  showArrows={false}
                  ariaLabel="Alliance Core Values Carousel"
                  className="about-values-carousel"
                  itemClassName="carousel-slide-service"
                  renderItem={(v) => (
                    <div className="about-editorial-value-item carousel-card-fill">
                      <h3 className="about-editorial-value-title">{v.title}</h3>
                      <p className="about-editorial-value-desc">{v.desc}</p>
                    </div>
                  )}
                />
              ) : (
                <div className="about-editorial-values">
                  {values.map((v) => (
                    <div key={v.id} className="about-editorial-value-item">
                      <h3 className="about-editorial-value-title">{v.title}</h3>
                      <p className="about-editorial-value-desc">{v.desc}</p>
                    </div>
                  ))}
                </div>
              )}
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
