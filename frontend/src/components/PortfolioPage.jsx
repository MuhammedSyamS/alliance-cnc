import React, { useState, lazy, Suspense } from 'react';
import BeforeAfterCard from './BeforeAfterCard';
import { BEFORE_AFTER_WORKS } from '../data/beforeAfterData';
import { getResponsiveSrcSet } from '../utils/responsiveImage';

const LightboxModal = lazy(() => import('./LightboxModal'));

const ALL_PORTFOLIO_PROJECTS = [
  {
    id: 'adidas-parametric-ceiling',
    title: 'Adidas Performance 3D Coffered Ceiling',
    category: '3D CNC Milling',
    client: 'Adidas Global Flagship',
    location: 'Al Liwan, Bahrain',
    img: '/images/Works Done/20220428_111750.webp',
    material: 'Natural Solid Hardwood & High-Load Trussing',
    scope: 'Spectacular geometric 3D parametric wooden coffered ceiling milled with micro-precision on multi-axis CNC machinery, paired with integrated recessed spotlight matrices.',
    specs: ['Interlocking 3D Diamond Grid', 'Multi-Axis CNC Milling', 'Integrated Gimbal Spotlight Matrix', 'Polyurethane High-Traffic Coat', 'Factory Pre-Fabricated Interlocking Joints']
  },
  {
    id: 'baindemer-saint-tropez',
    title: 'Bain de Mer Luxury Boutique',
    category: 'Luxury Retail Joinery',
    client: 'Bain de Mer France',
    location: 'Marasi Galleria, Bahrain',
    img: '/images/Works Done/Baindaimer.webp',
    material: 'CNC Fluted Wall Panels, Terrazzo, Minimalist Steel',
    scope: 'Turnkey architectural fitout for the French Riviera luxury resort wear icon. Features custom CNC fluted wall paneling, perimeter recessed cove lighting, and minimalist terrazzo cash counter.',
    specs: ['CNC Fluted Feature Wall', 'Recessed Micro-Cove Lighting', 'Custom Terrazzo Cash-Wrap', 'Matte Black Display Racks', 'Invisible Joint Edge Banding']
  },
  {
    id: 'artdeco-luxury-counter',
    title: 'Artdeco Cosmetics Island Architecture',
    category: 'Commercial Fit-Out',
    client: 'Artdeco Cosmetics Europe',
    location: 'Premier Department Store',
    img: '/images/Works Done/Artdeco 2.webp',
    material: 'Multi-Tier Acrylic Trays, Corian Cash-Wrap, LED Channels',
    scope: 'Curved solid surface Corian cash-wrap, backlit visual acrylic lightboxes, multi-tier cosmetic trays, and high-gloss enamel millwork executed with millimeter tolerances.',
    specs: ['Curved Solid Surface Routing', 'Multi-Tier Acrylic Trays', 'Backlit Visual Lightboxes', 'High-Gloss Enamel Millwork', 'Direct Integrated LED Driver Pockets']
  },
  {
    id: 'reebok-retail-space',
    title: 'Reebok Commercial Flagship Architecture',
    category: 'Commercial Fit-Out',
    client: 'Reebok International',
    location: 'Commercial Mall Flagship',
    img: '/images/Works Done/Reebok.webp',
    material: 'Architectural Timber Baffles & Display Modules',
    scope: 'Turnkey architectural joinery, modular acoustic ceiling baffles, laser-marked metal logo elements, and custom high-traffic commercial retail wall display fixtures.',
    specs: ['Acoustic Cloud Baffles', 'Precision CNC Joinery', 'Recessed LED Strips', 'Custom Display Fixtures', 'Durable Scratch-Resistant Clear Coat']
  },
  {
    id: 'baindemer-full-view',
    title: 'Bain de Mer Full Spatial Fitout & Joinery',
    category: 'Luxury Retail Joinery',
    client: 'Bain de Mer France',
    location: 'Marasi Galleria, Bahrain',
    img: '/images/Works Done/20211103_095608.webp',
    material: 'Custom CNC Fluted Hardwood, Brass Inlays, Terrazzo',
    scope: 'Full comprehensive floor-to-ceiling execution showing perimeter garment display bays, fluted timber cladding, cashier joinery, and architectural ceiling details.',
    specs: ['Bespoke Cash-Wrap Island', 'Perimeter LED Lighting Cove', 'Concealed Storage Millwork', 'Architectural Brass Metal Trims']
  },
  {
    id: 'artdeco-frontage',
    title: 'Artdeco Cosmetics Island Architectural Elevation',
    category: 'Commercial Fit-Out',
    client: 'Artdeco Cosmetics Europe',
    location: 'Premier Department Store',
    img: '/images/Works Done/Artdeco.webp',
    material: 'Curved Acrylic, High-Gloss Polyurethane, LED Matrices',
    scope: 'Front perspective highlighting the organic curved Corian countertops, mirror-finish stainless steel inlays, and backlit cosmetic presentation displays.',
    specs: ['Thermoformed Acrylic Radii', 'Recessed Floor Lighting', 'Dust-Proof Product Cavities', 'Matte White Polyurethane Spray Finish']
  }
];

export default function PortfolioPage({ onBackToHome, onNavigateToContact }) {
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'flagship' | 'before-after'
  const [activeLightbox, setActiveLightbox] = useState(null);

  const handleOpenLightbox = (item) => {
    setActiveLightbox({
      title: item.title,
      img: item.img || item.afterImg,
      category: item.category,
      client: item.client || 'Enterprise Project',
      location: item.location || 'Turnkey Handover',
      material: item.material || 'Architectural Specification',
      specs: item.specs || ['Turnkey Factory Direct Machining', 'Precision Edge Tolerances', 'On-Site Delivery Guarantee']
    });
  };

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
            <span className="crumb-current">Our Work & Portfolio</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="testimonials-hero-section">
        <div className="container">
          <div className="section-subtitle-red">
            <span>CNC MACHINING, LASER CUTTING & SPATIAL HANDOVERS</span>
          </div>
          <h1 className="testimonials-hero-title">
            Precision CNC Works & <span className="text-crimson">Engineered Spaces</span>
          </h1>
          <p className="testimonials-hero-sub">
            Explore our curated portfolio of multi-axis CNC milling, high-output fiber laser metal cutting, architectural joinery, and custom residential and commercial spatial designs across India and the GCC.
          </p>

          {/* Quick Metrics Bar */}
          <div className="testimonials-stats-bar">
            <div className="stat-pill-box">
              <span className="stat-bold-num">100+</span>
              <span className="stat-label">Handovers Completed</span>
            </div>
            <div className="stat-pill-box">
              <span className="stat-bold-num">GCC & India</span>
              <span className="stat-label">Geographic Reach</span>
            </div>
            <div className="stat-pill-box">
              <span className="stat-bold-num">4</span>
              <span className="stat-label">MNC Flagships</span>
            </div>
            <div className="stat-pill-box">
              <span className="stat-bold-num">100%</span>
              <span className="stat-label">Turnkey Precision</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tabs Header */}
      <section className="portfolio-sticky-tabs-bar">
        <div className="container portfolio-tabs-inner">
          <div className="category-pills-scroll" role="tablist" aria-label="Portfolio project categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`category-pill-btn ${activeTab === 'all' ? 'active' : ''}`}
            >
              <span>All Projects ({ALL_PORTFOLIO_PROJECTS.length + BEFORE_AFTER_WORKS.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'flagship'}
              onClick={() => setActiveTab('flagship')}
              className={`category-pill-btn ${activeTab === 'flagship' ? 'active' : ''}`}
            >
              <span>Flagship Works ({ALL_PORTFOLIO_PROJECTS.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'before-after'}
              onClick={() => setActiveTab('before-after')}
              className={`category-pill-btn ${activeTab === 'before-after' ? 'active' : ''}`}
            >
              <span>Before &amp; After ({BEFORE_AFTER_WORKS.length})</span>
            </button>
          </div>

          <span className="portfolio-tabs-hint">
            Select any project card to inspect specs
          </span>
        </div>
      </section>

      {/* Main Showcase Section */}
      <section style={{ padding: 'clamp(2.5rem, 5vw, 4.5rem) 0', background: '#FFFFFF', color: '#1d1f1d' }}>
        <div className="container">
          
          {/* Flagship Projects Grid */}
          {(activeTab === 'all' || activeTab === 'flagship') && (
            <div style={{ marginBottom: activeTab === 'all' ? '4.5rem' : '0' }}>
              {activeTab === 'all' && (
                <div style={{ marginBottom: '2rem' }}>
                  <div className="section-subtitle-red">
                    <span>FLAGSHIP COMMERCIAL HANDOVERS</span>
                  </div>
                  <h2 style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.85rem)', fontWeight: 800, color: '#1d1f1d', fontFamily: 'var(--font-heading)' }}>
                    Turnkey Architectural Projects
                  </h2>
                </div>
              )}

              <div className="portfolio-projects-grid">
                {ALL_PORTFOLIO_PROJECTS.map((project) => (
                  <article
                    key={project.id}
                    className="portfolio-project-card"
                    onClick={() => handleOpenLightbox(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpenLightbox(project);
                      }
                    }}
                  >
                    <div className="portfolio-project-media">
                      <img
                        src={project.img}
                        srcSet={getResponsiveSrcSet(project.img)}
                        sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 440px"
                        width="640"
                        height="400"
                        alt={`${project.title} - ${project.client}`}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="portfolio-project-cat">{project.category}</span>
                    </div>

                    <div className="portfolio-project-body">
                      <div className="portfolio-project-meta">
                        <span>{project.client}</span> • <span>{project.location}</span>
                      </div>
                      <h3 className="portfolio-project-title">{project.title}</h3>
                      <p className="portfolio-project-scope">{project.scope}</p>
                      <div className="portfolio-project-specs">
                        {project.specs.slice(0, 3).map((spec, sIdx) => (
                          <span key={sIdx} className="portfolio-spec-chip">
                            ✓ {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Before & After Interactive Section */}
          {(activeTab === 'all' || activeTab === 'before-after') && (
            <div>
              {activeTab === 'all' && (
                <div style={{ marginBottom: '2.5rem' }}>
                  <div className="section-subtitle-red">
                    <span>INTERACTIVE TRANSFORMATION DOSSIER</span>
                  </div>
                  <h2 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#1d1f1d' }}>
                    Raw Site to Turnkey Realization
                  </h2>
                  <p style={{ color: '#60685f', fontSize: '0.98rem' }}>
                    Drag the interactive split handle to compare raw site substructures with Alliance completed handovers.
                  </p>
                </div>
              )}

              <div className="portfolio-projects-grid">
                {BEFORE_AFTER_WORKS.map((item) => (
                  <BeforeAfterCard 
                    key={item.id} 
                    item={item} 
                    onOpenLightbox={(imgSrc, title) => handleOpenLightbox({ ...item, img: imgSrc, title: title || item.title })}
                  />
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section style={{ padding: '4.5rem 0', background: '#1d1f1d', color: '#f2f7f0', borderTop: '1px solid rgba(207,227,200,0.15)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, marginBottom: '1.25rem', fontFamily: 'var(--font-heading)' }}>
            Have a Complex Commercial or Residential Architectural Project?
          </h2>
          <p style={{ color: '#c8d8c6', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
            We provide full shop drawings, precision CNC/laser machining, and turnkey site assembly with complete quality guarantees.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-pill-sage" onClick={onNavigateToContact}>
              <span>Start Your Project Consultation</span>
              <span className="arrow-icon">➔</span>
            </button>
            <button className="btn-pill-dark" onClick={onBackToHome}>
              <span>Return to Home Overview</span>
            </button>
          </div>
        </div>
      </section>

      {/* Full Lightbox Specification Modal */}
      {activeLightbox && (
        <Suspense fallback={null}>
          <LightboxModal
            item={activeLightbox}
            onClose={() => setActiveLightbox(null)}
          />
        </Suspense>
      )}

    </div>
  );
}

