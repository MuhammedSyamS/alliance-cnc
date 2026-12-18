import React, { useState, lazy, Suspense } from 'react';
import AutoCarousel from './AutoCarousel';
import { getResponsiveSrcSet } from '../utils/responsiveImage';
import useIsMobile from '../utils/useIsMobile';

const LightboxModal = lazy(() => import('./LightboxModal'));

const ALL_PORTFOLIO_PROJECTS = [
  {
    id: 'adidas-parametric-ceiling',
    title: 'Adidas Performance 3D Coffered Ceiling',
    category: '3D CNC Milling',
    client: 'Adidas Global Flagship',
    location: 'Al Liwan, Bahrain',
    img: '/images/Works Done/20220428_111750.webp',
    material: 'Natural Solid Hardwood & High Load Trussing',
    scope: 'Geometric 3D parametric wooden coffered ceiling milled with sub millimeter precision on CNC machinery, paired with integrated recessed spotlight matrices.',
    specs: ['Interlocking 3D Diamond Grid', 'CNC Milling', 'Integrated Spotlight Matrix', 'Polyurethane Protective Coat', 'Pre Fabricated Interlocking Joints']
  },
  {
    id: 'baindemer-saint-tropez',
    title: 'Bain de Mer Luxury Boutique',
    category: 'Luxury Retail Joinery',
    client: 'Bain de Mer France',
    location: 'Marasi Galleria, Bahrain',
    img: '/images/Works Done/20211103_095608.webp',
    material: 'CNC Fluted Hardwood, Brass Inlays & Terrazzo',
    scope: 'Turnkey architectural fitout featuring CNC fluted perimeter wall paneling, recessed cove lighting, bespoke terrazzo cash wrap island, and brass garment trims.',
    specs: ['CNC Fluted Feature Walls', 'Bespoke Terrazzo Cash Island', 'Perimeter Lighting Cove', 'Architectural Brass Trims']
  },
  {
    id: 'artdeco-luxury-counter',
    title: 'Artdeco Cosmetics Island Architecture',
    category: 'Commercial Fitouts',
    client: 'Artdeco Cosmetics Europe',
    location: 'Premier Department Store',
    img: '/images/Works Done/Artdeco 2.webp',
    material: 'Curved Corian Solid Surface, Acrylic & LED Channels',
    scope: 'Curved solid surface Corian cash wrap, backlit acrylic visual lightboxes, multi tier cosmetic trays, and high gloss enamel millwork executed to tight tolerances.',
    specs: ['Curved Solid Surface Routing', 'Multi Tier Acrylic Trays', 'Backlit Visual Lightboxes', 'Integrated LED Driver Pockets']
  },
  {
    id: 'reebok-retail-space',
    title: 'Reebok Commercial Flagship Architecture',
    category: 'Sports & Wellness',
    client: 'Reebok International',
    location: 'Commercial Mall Flagship',
    img: '/images/Works Done/Reebok.webp',
    material: 'Architectural Timber Baffles & Display Modules',
    scope: 'Turnkey architectural joinery, modular acoustic ceiling baffles, laser marked metal logo elements, and high traffic commercial retail wall display fixtures.',
    specs: ['Acoustic Cloud Baffles', 'Precision CNC Joinery', 'Recessed LED Strips', 'Scratch Resistant Clear Coat']
  },
  {
    id: 'olympia-sports-arena',
    title: 'Olympia Sports Flagship Retail Zone',
    category: 'Sports & Wellness',
    client: 'Olympia Sports',
    location: 'Commercial Retail Complex',
    img: '/images/Works Done/olymbia Sports.webp',
    material: 'CNC Routed Hardwood Ribs, Steel & Backlit Acrylic',
    scope: 'Dynamic athletic showroom fitout combining louvered CNC timber ceiling ribs, illuminated brand fascia displays, and heavy load footwear perimeter racking.',
    specs: ['Louvered CNC Ceiling Ribs', 'Illuminated Brand Fascias', 'Heavy Duty Display Racks', 'Factory Pre Assembled Modules']
  },
  {
    id: 'olympia-health-center',
    title: 'Olympia Health & Fitness Center',
    category: 'Sports & Wellness',
    client: 'Olympia Health & Wellness',
    location: 'Multi Specialty Fitness Hub',
    img: '/images/Works Done/Olymbia Health  Center.webp',
    material: 'WPC Architectural Screens, Acoustic Panels & Solid Wood',
    scope: 'Integrated reception counters, CNC cut WPC privacy screens, moisture sealed locker cabinetry, and branded feature wall installations.',
    specs: ['CNC Cut WPC Partition Screens', 'Moisture Sealed Millwork', 'Custom Reception Desk', 'Acoustic Wall Treatment']
  },
  {
    id: 'kryolan-pro-studio',
    title: 'Kryolan Professional Makeup Studio',
    category: 'Luxury Retail Joinery',
    client: 'Kryolan Professional',
    location: 'Retail Cosmetics Destination',
    img: '/images/Works Done/kryolan.webp',
    material: 'Precision CNC Cut Mirror Frames, Acrylic & Laminates',
    scope: 'Custom illuminated vanity makeup stations with precision cut architectural mirrors, recessed acrylic product shelving, and durable commercial laminates.',
    specs: ['Precision Cut Vanity Mirrors', 'Illuminated Studio Stations', 'Acrylic Display Organizers', 'Commercial Grade Finish']
  },
  {
    id: 'cosmetica-boutique',
    title: 'Cosmetica Essentials Flagship',
    category: 'Commercial Fitouts',
    client: 'Cosmetica Essentials',
    location: 'Shopping Mall Concierge Floor',
    img: '/images/Works Done/Cosmetica.webp',
    material: 'Routed MDF Millwork, Clear Acrylic & Brass Accents',
    scope: 'Bright modern beauty retail display system featuring CNC slotted showcase gondolas, backlit shelf testers, and brushed brass signage accents.',
    specs: ['CNC Slotted Gondolas', 'Backlit Shelf Displays', 'Brushed Brass Signage', 'Turnkey Retail Assembly']
  }
];

const CATEGORIES = [
  'All Works',
  '3D CNC Milling',
  'Luxury Retail Joinery',
  'Commercial Fitouts',
  'Sports & Wellness'
];

export default function PortfolioPage({ onBackToHome, onNavigateToContact }) {
  const [activeLightbox, setActiveLightbox] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All Works');
  const isMobile = useIsMobile(767);

  const deliveryStages = [
    { id: 'shop-drawings', step: '01', title: '3D Shop Drawings', desc: 'Every ceiling grid, wall panel, and metal trim is drafted to exact laser site measurements.' },
    { id: 'mockups', step: '02', title: 'Material Mockups', desc: 'Physical cut and finish samples approved before full sheet production runs.' },
    { id: 'trial-fit', step: '03', title: 'Factory Trial Fit', desc: 'Complex modules are dry assembled on our Nedumangad floor to guarantee seamless joints.' },
    { id: 'handover', step: '04', title: 'Site Handover', desc: 'Protective crating and coordinated delivery directly to commercial and residential sites.' }
  ];

  const handleOpenLightbox = (item) => {
    setActiveLightbox({
      title: item.title,
      img: item.img,
      category: item.category,
      client: item.client || 'Enterprise Project',
      location: item.location || 'Turnkey Handover',
      material: item.material || 'Architectural Specification',
      specs: item.specs || ['Factory Direct Machining', 'Precision Edge Tolerances', 'Site Delivery']
    });
  };

  const filteredProjects = activeCategory === 'All Works'
    ? ALL_PORTFOLIO_PROJECTS
    : ALL_PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  const featuredProject = filteredProjects[0];
  const gridProjects = filteredProjects.slice(1);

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
                <span>COMPLETED CNC, LASER &amp; ARCHITECTURAL PROJECTS</span>
              </div>
              <h1 className="subpage-hero-title-dark">
                Precision CNC Works &amp; <span className="text-crimson">Engineered Spaces</span>
              </h1>
              <p className="subpage-hero-sub-dark" style={{ marginBottom: 0 }}>
                Large format project handovers across CNC milling, fiber laser cutting, luxury retail joinery, and commercial spatial fitouts.
              </p>
            </div>

            <div className="subpage-inline-kpis subpage-inline-kpis-compact">
              <div className="subpage-kpi-tile">
                <span className="subpage-kpi-val">100+</span>
                <span className="subpage-kpi-lbl">Projects Delivered</span>
              </div>
              <div className="subpage-kpi-tile">
                <span className="subpage-kpi-val">8</span>
                <span className="subpage-kpi-lbl">Featured Handovers</span>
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
        </div>
      </section>

      {/* Featured Spotlight + Large 2-Column Portfolio Gallery */}
      <section className="portfolio-showcase-section">
        <div className="container">
          <div className="portfolio-header-filter-row">
            <div>
              <span className="section-eyebrow-dark">SELECTED PORTFOLIO</span>
              <h2 className="services-band-heading">Turnkey Architectural Handovers</h2>
            </div>

            <div className="portfolio-filter-tabs" role="tablist" aria-label="Filter projects by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`category-pill-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  <span>{cat}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Lead Featured Project Spotlight (Full Width Large Format Card) */}
          {featuredProject && (
            <article
              className="portfolio-spotlight-card"
              onClick={() => handleOpenLightbox(featuredProject)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenLightbox(featuredProject);
                }
              }}
            >
              <div className="portfolio-spotlight-media">
                <img
                  src={featuredProject.img}
                  srcSet={getResponsiveSrcSet(featuredProject.img)}
                  sizes="(max-width: 992px) 94vw, 680px"
                  width="900"
                  height="560"
                  alt={`${featuredProject.title} for ${featuredProject.client}`}
                  decoding="async"
                />
              </div>

              <div className="portfolio-spotlight-body">
                <span className="portfolio-card-eyebrow">
                  FEATURED · {featuredProject.category}
                </span>
                <h3 className="portfolio-spotlight-title">{featuredProject.title}</h3>
                <p className="portfolio-project-meta">
                  {featuredProject.client} · {featuredProject.location}
                </p>
                <p className="portfolio-spotlight-scope">{featuredProject.scope}</p>
                <p className="portfolio-card-substrate">
                  <strong>Materials:</strong> {featuredProject.material}
                </p>
                <div className="portfolio-project-specs">
                  {featuredProject.specs.map((spec, sIdx) => (
                    <span key={sIdx} className="portfolio-spec-chip">
                      ✓ {spec}
                    </span>
                  ))}
                </div>
                <span className="portfolio-inspect-link">
                  Inspect Full View &amp; Specs ➔
                </span>
              </div>
            </article>
          )}

          {/* Large 2-Column Portfolio Grid (Horizontal AutoCarousel on Mobile) */}
          {gridProjects.length > 0 && (
            isMobile && gridProjects.length > 1 ? (
              <AutoCarousel
                items={gridProjects}
                intervalMs={3300}
                ariaLabel="Portfolio Projects Showcase"
                itemClassName="carousel-slide-project"
                renderItem={(project) => (
                  <article
                    className="portfolio-project-card carousel-card-fill"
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
                        sizes="82vw"
                        width="720"
                        height="450"
                        alt={`${project.title} for ${project.client}`}
                        loading="lazy"
                        decoding="async"
                        draggable="false"
                      />
                    </div>

                    <div className="portfolio-project-body">
                      <span className="portfolio-card-eyebrow">{project.category}</span>
                      <h3 className="portfolio-project-title">{project.title}</h3>
                      <div className="portfolio-project-meta">
                        <span>{project.client}</span> · <span>{project.location}</span>
                      </div>
                      <p className="portfolio-project-scope">{project.scope}</p>
                      <p className="portfolio-card-substrate">
                        <strong>Substrates:</strong> {project.material}
                      </p>
                      <div className="portfolio-project-specs">
                        {project.specs.map((spec, sIdx) => (
                          <span key={sIdx} className="portfolio-spec-chip">
                            ✓ {spec}
                          </span>
                        ))}
                      </div>
                      <span className="portfolio-inspect-link">
                        View Full Project ➔
                      </span>
                    </div>
                  </article>
                )}
              />
            ) : (
              <div className="portfolio-projects-grid">
                {gridProjects.map((project) => (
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
                        sizes="(max-width: 768px) 94vw, 580px"
                        width="720"
                        height="450"
                        alt={`${project.title} for ${project.client}`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>

                    <div className="portfolio-project-body">
                      <span className="portfolio-card-eyebrow">{project.category}</span>
                      <h3 className="portfolio-project-title">{project.title}</h3>
                      <div className="portfolio-project-meta">
                        <span>{project.client}</span> · <span>{project.location}</span>
                      </div>
                      <p className="portfolio-project-scope">{project.scope}</p>
                      <p className="portfolio-card-substrate">
                        <strong>Substrates:</strong> {project.material}
                      </p>
                      <div className="portfolio-project-specs">
                        {project.specs.map((spec, sIdx) => (
                          <span key={sIdx} className="portfolio-spec-chip">
                            ✓ {spec}
                          </span>
                        ))}
                      </div>
                      <span className="portfolio-inspect-link">
                        View Full Project ➔
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )
          )}
        </div>
      </section>

      {/* Partitioned Delivery Process Band */}
      <section className="about-page-band is-sage">
        <div className="container">
          <div className="about-page-section-head">
            <span className="about-eyebrow-plain">HOW WE DELIVER</span>
            <h2 className="about-page-h2">Architectural Fabrication &amp; Handover Standards</h2>
            <p className="about-page-sub">
              Four structured checkpoints ensuring zero site fit issues from shop drawing to handover.
            </p>
          </div>

          {isMobile ? (
            <AutoCarousel
              items={deliveryStages}
              intervalMs={3100}
              showArrows={false}
              ariaLabel="Architectural Fabrication and Handover Standards"
              itemClassName="carousel-slide-service"
              renderItem={(st) => (
                <div className="about-standard-card carousel-card-fill">
                  <span className="about-workflow-num">{st.step}</span>
                  <h3 className="about-standard-title">{st.title}</h3>
                  <p className="about-standard-desc">{st.desc}</p>
                </div>
              )}
            />
          ) : (
            <div className="about-standards-grid" style={{ marginTop: 0 }}>
              {deliveryStages.map((st) => (
                <div key={st.step} className="about-standard-card">
                  <span className="about-workflow-num">{st.step}</span>
                  <h3 className="about-standard-title">{st.title}</h3>
                  <p className="about-standard-desc">{st.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="about-page-cta-band">
        <div className="container about-page-cta-inner">
          <h2 className="about-page-cta-title">
            Have a Commercial or Residential Project?
          </h2>
          <p className="about-page-cta-sub">
            We deliver complete shop drawings, precision CNC &amp; laser machining, and turnkey site installation.
          </p>
          <div className="about-page-cta-actions">
            <button type="button" className="btn btn-pill-sage" onClick={onNavigateToContact}>
              <span>Start Your Project Consultation</span>
              <span className="arrow-icon" aria-hidden="true">➔</span>
            </button>
            <button type="button" className="btn-pill-dark" onClick={onBackToHome}>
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

