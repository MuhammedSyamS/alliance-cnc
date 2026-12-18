import React from 'react';
import AutoCarousel from './AutoCarousel';
import { getResponsiveSrcSet } from '../utils/responsiveImage';

export default function ServicesGrid({ onSelectService, onNavigateToServices }) {
  const services = [
    {
      id: 'cnc-engraving',
      title: 'CNC Cutting & 3D Routing',
      desc: 'High-speed CNC sheet cutting, sizing and 3D routing for Wood, Acrylic, ACP, MDF, Plywood, WPC, PVC, Gypsum board, Foam board, and Forex sheet.',
      img: '/images/craft/laser_wood_plaque.webp',
      tag: 'CNC CUTTING PRIORITY'
    },
    {
      id: 'laser-cutting',
      title: 'Fiber Laser Metal Cutting',
      desc: 'Precision laser slicing for Stainless Steel, GI sheet, and metals with mirror-clean, burr-free edge tolerances.',
      img: '/images/craft/hero_laser_sparks.webp',
      tag: 'STAINLESS STEEL • GI SHEET • METAL'
    },
    {
      id: 'laser-printing',
      title: 'Precision Engraving (Glass & Mirror)',
      desc: 'Surface engraving only for Glass and Mirror (no glass cutting), plus deep engraving on Wood, Acrylic, and metals.',
      img: '/images/craft/laser_metal_ornate.webp',
      tag: 'MIRROR & GLASS (ENGRAVING ONLY)'
    },
    {
      id: 'custom-projects',
      title: 'Interior & Facade Design',
      desc: 'Complete architectural interior fit-outs, bespoke commercial joinery, parametric ceilings, and exterior facades.',
      img: '/assets/images/architectural_facade.webp',
      tag: 'INTERIOR • FACADE • JOINERY'
    }
  ];

  const handleCardActivate = (id) => {
    if (onSelectService) onSelectService(id);
  };

  return (
    <section className="services-overview-section" id="services-overview">
      <div className="container">
        <div className="services-overview-header">
          <div className="services-header-text">
            <div className="section-subtitle-red">
              <span>ADVANCED CNC &amp; FABRICATION CAPABILITIES</span>
            </div>
            <h2 className="services-main-heading">
              Heavy-Duty CNC Machining &amp; <br />
              <span className="text-crimson">Custom Fabrication</span>
            </h2>
            <p className="services-main-desc">
              From multi-axis CNC routing and high-power fiber laser cutting to precision surface engraving and turnkey interior fit-outs, we deliver factory-direct precision for architects, builders, and commercial brands.
            </p>
          </div>

          <div className="services-header-action">
            {onNavigateToServices ? (
              <button type="button" className="btn-inline-explore" onClick={onNavigateToServices}>
                Explore All Services <span className="arrow-icon" aria-hidden="true">➔</span>
              </button>
            ) : (
              <a href="#services-deepdive" className="btn-inline-explore">
                Explore All Services <span className="arrow-icon" aria-hidden="true">➔</span>
              </a>
            )}
          </div>
        </div>

        <AutoCarousel
          items={services}
          speed={30}
          ariaLabel="Core CNC Machining and Fabrication Services"
          itemClassName="carousel-slide-service"
          renderItem={(item) => (
            <article
              className="service-feature-card carousel-card-fill"
              onClick={() => handleCardActivate(item.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardActivate(item.id);
                }
              }}
            >
              <div className="service-card-img-wrapper">
                <img
                  src={item.img}
                  srcSet={getResponsiveSrcSet(item.img)}
                  sizes="(max-width: 680px) 84vw, (max-width: 1080px) 46vw, 440px"
                  width="640"
                  height="400"
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  className="service-card-img"
                />
                <div className="service-card-hover-overlay">
                  <span>Explore Specs</span>
                </div>
              </div>
              <div className="service-card-body">
                <h3 className="service-card-title">{item.title}</h3>
                <p className="service-card-desc">{item.desc}</p>
                <div className="service-card-footer">
                  <span className="service-card-tag">{item.tag}</span>
                  <div className="service-card-arrow-circle" aria-hidden="true">
                    <i className="fa-solid fa-arrow-right"></i>
                  </div>
                </div>
              </div>
            </article>
          )}
        />

        {onNavigateToServices && (
          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <button
              type="button"
              className="btn btn-pill-sage"
              onClick={onNavigateToServices}
            >
              <span>Inspect Full Technical Service Divisions</span>
              <span className="arrow-icon" aria-hidden="true">➔</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
