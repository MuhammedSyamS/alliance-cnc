import React, { useState, lazy, Suspense } from 'react';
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
  const [activeLightbox, setActiveLightbox] = useState(null);

  const handleOpenLightbox = (item) => {
    setActiveLightbox({
      title: item.title,
      img: item.img,
      category: item.category,
      client: item.client || 'Enterprise Project',
      location: item.location || 'Turnkey Handover',
      material: item.material || 'Architectural Specification',
      specs: item.specs || ['Turnkey Factory Direct Machining', 'Precision Edge Tolerances', 'On-Site Delivery Guarantee']
    });
  };

  return (
    <div className="dedicated-page-wrapper">
      
      {/* Clean Architectural Gallery Header */}
      <section className="subpage-hero-gallery subpage-hero-light">
        <div className="container">
          <div className="subpage-crumb-row">
            <button type="button" className="subpage-back-link" onClick={onBackToHome}>
              <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
              <span>Back to Home</span>
            </button>
            <div className="subpage-crumb-trail">
              <span onClick={onBackToHome} className="crumb-link">Home</span>
              <span className="crumb-sep">/</span>
              <span className="crumb-current">Our Work &amp; Portfolio</span>
            </div>
          </div>

          <div className="subpage-hero-split">
            <div className="subpage-hero-split-copy">
              <div className="section-subtitle-red">
                <span>CNC MACHINING, LASER CUTTING &amp; SPATIAL HANDOVERS</span>
              </div>
              <h1 className="subpage-hero-title-dark">
                Precision CNC Works &amp; <span className="text-crimson">Engineered Spaces</span>
              </h1>
              <p className="subpage-hero-sub-dark" style={{ marginBottom: 0 }}>
                Curated handovers across multi-axis CNC milling, high-output fiber laser metal cutting, architectural joinery, and bespoke commercial fitouts across India and the GCC.
              </p>
            </div>

            <div className="subpage-inline-kpis" style={{ gridTemplateColumns: 'repeat(2, minmax(140px, 1fr))', flex: '0 1 340px' }}>
              <div className="subpage-kpi-tile">
                <span className="subpage-kpi-val">100+</span>
                <span className="subpage-kpi-lbl">Handovers Done</span>
              </div>
              <div className="subpage-kpi-tile">
                <span className="subpage-kpi-val">GCC &amp; India</span>
                <span className="subpage-kpi-lbl">Project Reach</span>
              </div>
              <div className="subpage-kpi-tile">
                <span className="subpage-kpi-val">4</span>
                <span className="subpage-kpi-lbl">MNC Flagships</span>
              </div>
              <div className="subpage-kpi-tile">
                <span className="subpage-kpi-val">100%</span>
                <span className="subpage-kpi-lbl">Turnkey Precision</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Showcase Section */}
      <section style={{ padding: 'clamp(2.5rem, 5vw, 4.5rem) 0', background: '#FFFFFF', color: '#1d1f1d' }}>
        <div className="container">
          
          {/* Flagship Projects Grid */}
          <div>
            <div style={{ marginBottom: '2rem' }}>
              <div className="section-subtitle-red">
                <span>FLAGSHIP COMMERCIAL HANDOVERS</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.85rem)', fontWeight: 800, color: '#1d1f1d', fontFamily: 'var(--font-heading)' }}>
                Turnkey Architectural Projects
              </h2>
            </div>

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
                      <p style={{ fontSize: '0.78rem', fontWeight: 700, color: '#556254', margin: '0 0 0.5rem' }}>
                        Substrates: {project.material}
                      </p>
                      <p className="portfolio-project-scope">{project.scope}</p>
                      <div className="portfolio-project-specs">
                        {project.specs.map((spec, sIdx) => (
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

          {/* Project Execution Breakdown */}
          <div style={{ marginTop: '3.5rem', paddingTop: '3rem', borderTop: '1px solid #dbe5d8' }}>
            <div style={{ marginBottom: '1.75rem' }}>
              <span className="section-eyebrow-dark">HOW WE DELIVER</span>
              <h3 style={{ fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)', fontWeight: 800, color: '#1d1f1d', fontFamily: 'var(--font-heading)', margin: '0.25rem 0 0' }}>
                Architectural Fabrication &amp; Handover Standards
              </h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              {[
                { step: '01', title: '3D Shop Drawings', desc: 'Every ceiling grid, wall panel, and metal trim is drafted to exact site laser measurements.' },
                { step: '02', title: 'Material Mockups', desc: 'Physical cut and polish samples approved before full sheet production runs.' },
                { step: '03', title: 'Factory Trial Fit', desc: 'Complex modules are dry-assembled on our Nedumangad shop floor to guarantee zero joint gaps.' },
                { step: '04', title: 'Site Handover', desc: 'Protective crating and coordinated delivery across Trivandrum, Kerala & GCC flagship sites.' }
              ].map((st) => (
                <div key={st.step} style={{ background: '#f7faf5', border: '1px solid #dbe5d8', borderRadius: '14px', padding: '1.25rem' }}>
                  <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#7ea878', display: 'block', marginBottom: '0.35rem' }}>{st.step}</span>
                  <h4 style={{ fontSize: '0.96rem', fontWeight: 800, color: '#1d1f1d', marginBottom: '0.35rem', fontFamily: 'var(--font-heading)' }}>{st.title}</h4>
                  <p style={{ fontSize: '0.82rem', color: '#353834', lineHeight: 1.5, margin: 0 }}>{st.desc}</p>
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

