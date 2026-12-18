import React, { useState, lazy, Suspense } from 'react';
import AutoCarousel from './AutoCarousel';
import BeforeAfterCard from './BeforeAfterCard';
import { BEFORE_AFTER_WORKS } from '../data/beforeAfterData';
import { getResponsiveSrcSet } from '../utils/responsiveImage';

const LightboxModal = lazy(() => import('./LightboxModal'));

const FEATURED_PROJECTS = [
  {
    id: 'adidas-parametric-ceiling',
    title: 'Adidas Performance 3D Coffered Ceiling',
    category: '3D CNC Milling',
    client: 'Adidas Global Flagship',
    location: 'Al Liwan, Bahrain',
    img: '/images/Works Done/20220428_111750.webp',
    material: 'Natural Solid Hardwood & High-Load Trussing',
    specs: ['Interlocking 3D Diamond Grid', 'Multi-Axis CNC Milling', 'Integrated Gimbal Spotlight Matrix', 'Polyurethane High-Traffic Coat']
  },
  {
    id: 'baindemer-saint-tropez',
    title: 'Bain de Mer Luxury Boutique',
    category: 'Hardwood & Joinery',
    client: 'Bain de Mer France',
    location: 'Marasi Galleria, Bahrain',
    img: '/images/Works Done/Baindaimer.webp',
    material: 'CNC Fluted Wall Panels, Terrazzo, Minimalist Steel',
    specs: ['CNC Fluted Feature Wall', 'Recessed Micro-Cove Lighting', 'Custom Terrazzo Cash-Wrap', 'Matte Black Display Racks']
  },
  {
    id: 'artdeco-luxury-counter',
    title: 'Artdeco Cosmetics Island Architecture',
    category: 'Retail Fit-Out',
    client: 'Artdeco Cosmetics Europe',
    location: 'Premier Department Store',
    img: '/images/Works Done/Artdeco 2.webp',
    material: 'Multi-Tier Acrylic Trays, Corian Cash-Wrap, LED Channels',
    specs: ['Curved Solid Surface Routing', 'Multi-Tier Acrylic Trays', 'Backlit Visual Lightboxes', 'High-Gloss Enamel Millwork']
  },
  {
    id: 'reebok-retail-space',
    title: 'Reebok Commercial Flagship Architecture',
    category: 'Commercial Fit-Out',
    client: 'Reebok International',
    location: 'Commercial Mall Flagship',
    img: '/images/Works Done/Reebok.webp',
    material: 'Architectural Timber Baffles & Display Modules',
    specs: ['Acoustic Cloud Baffles', 'Precision CNC Joinery', 'Recessed LED Strips', 'Custom Display Fixtures']
  },
  {
    id: 'olympia-sports-megawall',
    title: 'Olympia Sports Fluid Ceiling & Display Wall',
    category: 'Mega Commercial',
    client: 'Olympia Sports',
    location: 'Al Liwan Complex',
    img: '/images/Works Done/olymbia Sports.webp',
    material: 'CNC Curved Bulkheads & Wire-Mesh Steel',
    specs: ['Fluid CNC Curved Bulkheads', 'Wire-Mesh Column Wraps', 'Integrated LED Coves', 'High-Traffic Fixtures']
  },
  {
    id: 'olympia-fitness-baffles',
    title: 'Olympia Health & Fitness Acoustic Baffles',
    category: 'Acoustic Ceilings',
    client: 'Olympia Fitness Group',
    location: 'Seef District Complex',
    img: '/images/Works Done/Olymbia Health  Center.webp',
    material: 'Acoustic Felt CNC Profiling & Diamond Matrix',
    specs: ['CNC Cut Acoustic Baffles', 'Geometric Diamond Matrix', 'Concealed Suspension Grid', 'Turnkey Installation']
  }
];

export default function Portfolio({ onNavigateToPortfolio }) {
  const [activeTab, setActiveTab] = useState('featured');
  const [activeLightbox, setActiveLightbox] = useState(null);

  const handleOpenLightbox = (imageSrc, title) => {
    setActiveLightbox({
      title: title || 'Project Inspection',
      img: imageSrc,
      category: 'Architectural Realization',
      client: 'Alliance Portfolio',
      location: 'Turnkey Handover',
      material: 'Architectural Specification',
      specs: ['High-Resolution Photographic Inspection', 'In-House Factory Precision', 'Millimeter Tolerance Quality Control']
    });
  };

  return (
    <section className="our-work-section" id="our-work">
      <div className="container">
        <div className="our-work-simple-header">
          <div className="our-work-header-text">
            <span className="section-eyebrow-dark">CNC MACHINING &amp; SPATIAL PORTFOLIO</span>
            <h2 className="our-work-main-title">Featured CNC Works &amp; Projects</h2>
            <p className="our-work-main-desc">
              A curated showcase of precision CNC routing, 3D relief carving, fiber laser metal fabrication, and turnkey interior fit-outs.
            </p>
          </div>

          <div className="our-work-toggle-pill" role="tablist" aria-label="Portfolio showcase views">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'featured'}
              className={`work-toggle-btn ${activeTab === 'featured' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('featured')}
            >
              <span>Featured Works ({FEATURED_PROJECTS.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'before-after'}
              className={`work-toggle-btn ${activeTab === 'before-after' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('before-after')}
            >
              <span>Before &amp; After (4)</span>
            </button>
          </div>
        </div>

        {activeTab === 'featured' && (
          <AutoCarousel
            items={FEATURED_PROJECTS}
            speed={32}
            ariaLabel="Featured CNC Projects Showcase"
            itemClassName="carousel-slide-project"
            renderItem={(item) => (
              <article
                className="simple-work-card carousel-card-fill"
                onClick={() => setActiveLightbox(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveLightbox(item);
                  }
                }}
              >
                <div className="simple-card-media">
                  <img
                    src={item.img}
                    srcSet={getResponsiveSrcSet(item.img)}
                    sizes="(max-width: 680px) 84vw, (max-width: 1080px) 46vw, 440px"
                    width="640"
                    height="400"
                    alt={`${item.title} - ${item.client}`}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                    className="simple-card-img"
                  />
                  <span className="simple-card-tag">{item.category}</span>
                </div>
                <div className="simple-card-body">
                  <div className="simple-card-meta">
                    <span className="simple-card-client">{item.client}</span>
                    <span className="meta-bullet" aria-hidden="true">•</span>
                    <span className="simple-card-loc">{item.location}</span>
                  </div>
                  <h3 className="simple-card-title">{item.title}</h3>
                </div>
              </article>
            )}
          />
        )}

        {activeTab === 'before-after' && (
          <div className="ba-simple-grid">
            {BEFORE_AFTER_WORKS.slice(0, 4).map((item) => (
              <BeforeAfterCard
                key={item.id}
                item={item}
                onOpenLightbox={handleOpenLightbox}
              />
            ))}
          </div>
        )}

        <div className="our-work-quiet-cta">
          <span>Looking for full architectural case studies, CAD blueprints, and all project handovers?</span>
          {onNavigateToPortfolio ? (
            <button
              type="button"
              onClick={onNavigateToPortfolio}
              className="btn btn-pill-sage"
            >
              <span>View Full Portfolio &amp; Case Studies</span>
              <span className="arrow-icon" aria-hidden="true">➔</span>
            </button>
          ) : (
            <a href="#contact" className="btn btn-pill-sage">
              <span>Inquire Directly</span>
              <span className="arrow-icon" aria-hidden="true">➔</span>
            </a>
          )}
        </div>
      </div>

      {activeLightbox && (
        <Suspense fallback={null}>
          <LightboxModal
            item={activeLightbox}
            onClose={() => setActiveLightbox(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
