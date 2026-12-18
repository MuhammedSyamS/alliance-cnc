import React from 'react';
import AutoCarousel from './AutoCarousel';
import { getResponsiveSrcSet } from '../utils/responsiveImage';
import { MACHINERY_FLEET } from '../data/machineryData';

export default function About({ onOpenAboutDetails, onNavigateToAbout }) {
  const values = [
    {
      title: 'Quality',
      desc: 'We never compromise on material integrity or laser edge precision'
    },
    {
      title: 'Innovation',
      desc: 'Leveraging modern 3D CAD modeling and multi-axis CNC technology'
    },
    {
      title: 'Customer Focus',
      desc: 'Collaborating closely from concept sketch to on-site delivery'
    },
    {
      title: 'Sustainability',
      desc: 'Optimized sheet nesting algorithms reducing material waste'
    }
  ];

  return (
    <section className="about-precision-section" id="about-precision">
      <div className="container about-layout-flow">
        
        {/* Top Header Row */}
        <div className="about-header-row">
          <div className="about-title-block">
            <div className="section-subtitle-red">
              <span>PRECISION CNC & INDUSTRIAL FABRICATION</span>
            </div>
            <h2 className="about-main-heading">
              Industrial CNC Cutting & <span className="text-crimson">Precision Fabrication</span>
            </h2>
            <p className="about-main-desc">
              Alliance is an industrial CNC machining and fabrication facility based in Nedumangad, Trivandrum. CNC cutting is our primary priority, engineered for Wood, Acrylic, ACP, MDF, Plywood, WPC, PVC, Gypsum board, Stainless Steel, Metal, GI sheet, Foam board, and Forex sheet, along with engraving only on Mirror and Glass (no glass cutting).
            </p>
          </div>

          <div className="about-stats-badges">
            <div className="about-stat-chip">
              <span className="stat-number">100+</span>
              <span className="stat-text">CNC Projects Handed Over</span>
            </div>
            <div className="about-stat-chip">
              <span className="stat-number">15+</span>
              <span className="stat-text">Years CNC Machining</span>
            </div>
            <div className="about-stat-chip">
              <span className="stat-number">100%</span>
              <span className="stat-text">Factory Direct Machining</span>
            </div>
          </div>
        </div>

        {/* Middle Two-Column Block: Workshop Photo + Our Values */}
        <div className="about-columns-grid">
          <div className="about-media-col">
            <div className="workshop-img-frame">
              <img
                src="/images/craft/workshop_craftsmen.webp"
                srcSet={getResponsiveSrcSet('/images/craft/workshop_craftsmen.webp')}
                sizes="(max-width: 992px) 100vw, 560px"
                width="1200"
                height="896"
                loading="lazy"
                decoding="async"
                alt="Craftsmen and Engineers Reviewing Architectural CNC Drawings"
                className="workshop-main-img"
              />
              <div className="workshop-caption-overlay">
                <span>In-House Fabrication & 3D Drafting Studio</span>
              </div>
            </div>
          </div>

          <div className="about-values-col">
            <div className="values-card-container">
              <h3 className="values-card-title">Our Values</h3>
              <div className="values-list">
                {values.map((v, i) => (
                  <div key={i} className="value-item-row">
                    <div className="value-item-text">
                      <h4 className="value-item-title">{v.title}</h4>
                      <p className="value-item-desc">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Alliance Production Hub & Infrastructure Spotlight */}
        <div className="founder-spotlight-card company-hub-card">
          <div className="founder-portrait-col">
            <img
              src="/assets/images/cnc_machinery.webp"
              srcSet={getResponsiveSrcSet('/assets/images/cnc_machinery.webp')}
              sizes="(max-width: 992px) 100vw, 280px"
              width="1280"
              height="714"
              loading="lazy"
              decoding="async"
              alt="Alliance High-Precision CNC Machining & Production Facility"
              className="founder-portrait-img"
            />
            <div className="founder-role-badge">
              <span>100% IN-HOUSE FACTORY DIRECT</span>
            </div>
          </div>
          <div className="founder-bio-col">
            <span className="founder-lead-tag">INDUSTRIAL CNC & LASER FACILITY</span>
            <h3 className="founder-name">Alliance CNC Machining & Engineering Hub</h3>
            <p className="founder-designation">
              Industrial Multi-Axis CNC Routers, High-Power Fiber Lasers & Turnkey Joinery Studio
            </p>
            <p className="founder-bio-text">
              Alliance operates an industrial CNC machining and laser fabrication facility in Nedumangad, Trivandrum. Equipped with heavy-duty multi-axis CNC routers, high-power fiber lasers, and UV flatbed printing systems, our shop floor executes intricate 3D carvings, decorative jali screens, custom brass inlays, and metal facade components with sub-millimeter accuracy. Beyond precision cutting and machining, our integrated design and joinery studio assists clients with complete interior fitouts and exterior architectural facade execution.
            </p>
            <div className="founder-contact-pills">
              <a href="tel:+918891790094" className="founder-pill-link">
                <i className="fa-solid fa-phone text-crimson"></i> +91 88917 90094
              </a>
              <a href="https://wa.me/918891790094" target="_blank" rel="noreferrer" className="founder-pill-link whatsapp">
                <i className="fa-brands fa-whatsapp" style={{ color: '#25D366' }}></i> Quick WhatsApp Inquiry
              </a>
              <span className="founder-gcc-pill">
                GCC Coordination: +973 35985107
              </span>
            </div>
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
                  <span className="machinery-cat-pill">{m.category}</span>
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
              <span>Discover Our Full Story & In-House CNC Machinery</span>
              <span className="arrow-icon">➔</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
