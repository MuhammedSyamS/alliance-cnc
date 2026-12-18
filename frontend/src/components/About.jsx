import React from 'react';
import AutoCarousel from './AutoCarousel';
import { getResponsiveSrcSet } from '../utils/responsiveImage';
import { MACHINERY_FLEET } from '../data/machineryData';

export default function About({ onNavigateToAbout }) {
  const values = [
    { title: 'Quality', desc: 'Strict material integrity & laser edge precision' },
    { title: 'Innovation', desc: '3D CAD modeling & multi-axis CNC machining' },
    { title: 'Customer Focus', desc: 'Concept-to-installation engineering support' },
    { title: 'Sustainability', desc: 'Optimized sheet nesting reducing waste' }
  ];

  return (
    <section className="about-precision-section" id="about-precision">
      <div className="container about-layout-flow">
        {/* Minimal Header Row */}
        <div className="about-header-row">
          <div className="about-title-block">
            <div className="section-subtitle-red">
              <span>PRECISION CNC &amp; INDUSTRIAL FABRICATION</span>
            </div>
            <h2 className="about-main-heading">
              Industrial CNC Cutting &amp; <span className="text-crimson">Precision Fabrication</span>
            </h2>
            <p className="about-main-desc">
              Factory-direct CNC cutting, fiber laser slicing, and surface engraving across wood, acrylic, ACP, metal, and glass/mirror in Nedumangad, Trivandrum.
            </p>
          </div>

          <div className="about-stats-badges">
            <div className="about-stat-chip">
              <span className="stat-number">100+</span>
              <span className="stat-text">Projects</span>
            </div>
            <div className="about-stat-chip">
              <span className="stat-number">15+</span>
              <span className="stat-text">Years</span>
            </div>
            <div className="about-stat-chip">
              <span className="stat-number">100%</span>
              <span className="stat-text">Factory Direct</span>
            </div>
          </div>
        </div>

        {/* Real Facility & Office Showcase + Values Strip */}
        <div className="about-facility-pair">
          <div className="workshop-img-frame about-facility-card">
            <img
              src="/images/facility/alliance-building.webp"
              srcSet={getResponsiveSrcSet('/images/facility/alliance-building.webp')}
              sizes="(max-width: 768px) 100vw, 580px"
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
              alt="Full Alliance CNC Manufacturing Facility and Office Complex in Nedumangad"
              className="workshop-main-img"
            />
            <div className="workshop-caption-overlay">
              <span>Full Alliance Complex — CNC Workshop Bay &amp; Office, Nedumangad</span>
            </div>
          </div>

          <div className="workshop-img-frame about-facility-card">
            <img
              src="/images/facility/alliance-office.webp"
              srcSet={getResponsiveSrcSet('/images/facility/alliance-office.webp')}
              sizes="(max-width: 768px) 100vw, 580px"
              width="1280"
              height="853"
              loading="lazy"
              decoding="async"
              alt="Alliance Office and 3D Architectural Consultation Studio in Nedumangad"
              className="workshop-main-img"
            />
            <div className="workshop-caption-overlay">
              <span>Alliance Office &amp; Architectural Design Studio</span>
            </div>
          </div>
        </div>

        <div className="about-values-col about-values-full">
          <div className="values-card-container about-minimal-values">
            <h3 className="values-card-title">Our Values</h3>
            <div className="values-list about-values-compact-grid about-values-4col">
              {values.map((v, i) => (
                <div key={i} className="value-item-row about-value-tile">
                  <h4 className="value-item-title">{v.title}</h4>
                  <p className="value-item-desc">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="about-minimal-contact-strip">
            <a href="tel:+918891790094" className="founder-pill-link">
              <i className="fa-solid fa-phone text-crimson" aria-hidden="true"></i> +91 88917 90094
            </a>
            <a href="tel:+919746090044" className="founder-pill-link">
              <i className="fa-solid fa-phone text-crimson" aria-hidden="true"></i> +91 97460 90044
            </a>
            <a href="https://wa.me/918891790094" target="_blank" rel="noreferrer" className="founder-pill-link whatsapp">
              <i className="fa-brands fa-whatsapp" style={{ color: '#25D366' }} aria-hidden="true"></i> WhatsApp
            </a>
          </div>
        </div>

        {/* Alliance In-House Machinery Fleet Showcase */}
        <div className="home-machinery-showcase">
          <div className="home-machinery-header">
            <h3 className="home-machinery-title">In-House Machinery &amp; Specialized Systems</h3>
            <p className="home-machinery-sub">
              Dedicated fiber laser cutting, CO2 laser engraving, rotary wood carving, industrial 3D printing, and epoxy resin stations under one roof.
            </p>
          </div>
          <AutoCarousel
            items={MACHINERY_FLEET}
            speed={30}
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

        {/* View Full Story Action */}
        {onNavigateToAbout && (
          <div className="about-discover-wrap" style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <button 
              type="button" 
              className="btn btn-pill-sage"
              onClick={onNavigateToAbout}
            >
              <span>Explore More About Us &amp; CNC Machinery</span>
              <span className="arrow-icon">➔</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
