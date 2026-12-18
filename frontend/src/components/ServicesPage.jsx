import React, { useState } from 'react';
import MaterialsTicker from './MaterialsTicker';
import AutoCarousel from './AutoCarousel';
import { getResponsiveSrcSet } from '../utils/responsiveImage';
import { MACHINERY_FLEET } from '../data/machineryData';
import useIsMobile from '../utils/useIsMobile';

export default function ServicesPage({ onBackToHome, onNavigateToContact }) {
  const [activeDivision, setActiveDivision] = useState('all');
  const isMobile = useIsMobile(767);

  const capabilityHighlights = [
    {
      id: 'cap-cnc',
      tag: 'INDUSTRIAL CNC',
      title: 'CNC Sheet Cutting',
      desc: 'Wood, Acrylic, ACP, MDF, Plywood, WPC, PVC, Gypsum Board, Foam Board & Forex Sheet',
      img: '/assets/images/cnc_machinery.webp'
    },
    {
      id: 'cap-laser',
      tag: 'FIBER LASER',
      title: 'Metal Sheet Slicing',
      desc: 'Stainless Steel, GI Sheet, Brass & Aluminum with clean burr free edges',
      img: '/images/craft/hero_laser_sparks.webp'
    },
    {
      id: 'cap-engrave',
      tag: 'ENGRAVING & MIRROR',
      title: 'Mirror Cut & Glass Etching',
      desc: 'Cutting & engraving on Mirror; precision surface engraving only on Glass (no glass cutting)',
      img: '/images/craft/laser_metal_ornate.webp'
    },
    {
      id: 'cap-interior',
      tag: 'TURNKEY DESIGN',
      title: 'Interiors & Facades',
      desc: 'Custom parametric ceilings, jali partitions, commercial counters & ACP envelopes',
      img: '/assets/images/commercial_fitout.webp'
    }
  ];

  const detailedServices = [
    {
      id: 'cnc-engraving',
      num: '01',
      shortLabel: 'CNC Cutting',
      title: 'Industrial CNC Cutting & 3D Routing',
      tagline: 'Heavy Duty CNC Cutting, Sizing & Precision 3D Routing',
      desc: 'Our industrial CNC machining systems execute precision sizing, sheet nesting, multi depth relief carving, parametric wave contours, and intricate jali fretwork across architectural flat sheets.',
      img: '/images/craft/laser_wood_plaque.webp',
      substrates: ['Wood (Solid & Engineered)', 'Acrylic Sheets', 'ACP (Aluminium Composite)', 'MDF & Plywood', 'WPC & PVC Boards', 'Gypsum Board', 'Foam Board & Forex Sheet'],
      applications: [
        '3D Parametric Wall & Ceiling Acoustic Baffles',
        'Fluted Wall Paneling for Luxury Retail & Boutiques',
        'Intricate Architectural Jali Lattice Screens',
        'Custom Curvilinear Joinery & Cash Counter Substructures'
      ],
      specs: [
        'Bed Working Area: 2500mm × 1300mm × 300mm Z clearance',
        'Spindle: 24,000 RPM Liquid Cooled Ceramic Bearings',
        'Tooling: Ball nose, V groove, flat end mills, dovetail cutters',
        'Tolerances: Repeatable to ±0.05mm across entire panel'
      ]
    },
    {
      id: 'laser-cutting',
      num: '02',
      shortLabel: 'Fiber Laser',
      title: 'Precision Fiber Laser Metal Cutting',
      tagline: 'High Output Sheet Metal, GI Sheet & Stainless Steel Slicing',
      desc: 'Utilizing fiber laser cutting technology with high purity nitrogen assist gas, Alliance cuts sheet metals cleanly with crisp geometric corners and smooth edges ready for assembly.',
      img: '/images/craft/hero_laser_sparks.webp',
      substrates: ['Stainless Steel (SS 304 / SS 316)', 'GI Sheet (Galvanised Iron)', 'Industrial Metal & Carbon Steel', 'Architectural Brass & Bronze'],
      applications: [
        'Luxury Villa Main Entry Doors & Ornate Metal Gates',
        'Perforated Architectural Facade Envelopes & Sunshades',
        'Custom Brass Inlay Strips for Floors & Cabinetry',
        'Laser Cut Decorative Ceiling Light Grilles'
      ],
      specs: [
        'Cutting Thickness: Up to 12mm in Brass & Stainless Steel',
        'Beam Spot: Focused micro beam for fine filigree details',
        'Assist Gas: High pressure Nitrogen for oxide free cut face',
        'Edge Quality: Eliminates manual grinding or deburring'
      ]
    },
    {
      id: 'laser-printing',
      num: '03',
      shortLabel: 'Mirror & Glass',
      title: 'Mirror Cutting & Precision Glass Engraving',
      tagline: 'Cutting & Engraving on Mirror • Engraving Only on Glass (No Glass Cutting)',
      desc: 'Full cutting and engraving across architectural Mirror panels, combined with detailed surface engraving only for Glass (we do not offer glass cutting) plus relief engraving on Wood, Acrylic, and metals.',
      img: '/images/craft/laser_metal_ornate.webp',
      substrates: ['Mirror (Cutting & Engraving)', 'Glass (Engraving Only, No Cutting)', 'Clear & Frosted Acrylic', 'Natural Wood & Veneer', 'Stainless Steel & Metals'],
      applications: [
        'Flagship Retail Visual Merchandising Panels',
        'Backlit Acrylic Lightbox Displays & Wayfinding Signage',
        'Custom Printed Acoustic Baffles & Decorative Panels',
        'Corporate Identity Logos & Embossed Brand Walls'
      ],
      specs: [
        'Print Resolution: Up to 1440 × 1440 DPI micro piezo tech',
        'Ink Configuration: CMYK + High Opacity White + Clear Gloss',
        'Embossing: Layered ink for tactile surface textures',
        'Durability: Outdoor UV rated for lasting clarity'
      ]
    },
    {
      id: 'custom-projects',
      num: '04',
      shortLabel: 'Interiors',
      title: 'Turnkey Luxury Interior Fitouts & Custom Millwork',
      tagline: 'Complete Architectural Execution for Flagships & Luxury Residences',
      desc: 'Alliance engineers complete turnkey interior spatial packages. We combine in house CNC and laser manufacturing with experienced Kerala joinery masters to fabricate display islands, acoustic ceilings, and luxury architectural fitouts.',
      img: '/assets/images/commercial_fitout.webp',
      substrates: ['Mixed Media: Hardwood + Brass + Acrylic + Glass', 'Corian Curved Solid Surface', 'High Pressure Laminates', 'Powder Coated Structural Steel'],
      applications: [
        'International Retail Boutiques (Adidas, Bain de Mer, Artdeco, Reebok)',
        'Executive Corporate Boardrooms & Reception Feature Walls',
        'Residential Master Suites & Private Home Theaters',
        'Hotel Lobbies & Bespoke Hospitality Lounges'
      ],
      specs: [
        'Handover: Fully modular assembly ready shop drawings',
        'Hardware: Soft close Austrian & German engineered hardware',
        'Wiring: Integrated recessed LED channels and driver pockets',
        'Quality: 100% factory trial assembly before site delivery'
      ]
    },
    {
      id: 'architectural-facades',
      num: '05',
      shortLabel: 'Facades',
      title: 'Architectural Exterior Facades & Ceilings',
      tagline: 'Engineered Weatherproof Building Envelopes & Parametric Coffered Ceilings',
      desc: 'We engineer large format exterior perforated ACP envelopes, climate resilient sunscreens, and 3D interlocking coffered ceiling matrices designed for wind loads, monsoon humidity, and thermal expansion.',
      img: '/images/Works Done/20220428_111750.webp',
      substrates: ['Exterior Grade PVDF Coated ACP', 'Structural Aluminum Subframing', 'Monsoon Treated Marine Timber', 'High Density Compact Laminates'],
      applications: [
        'Commercial Building Exterior Facades & Louver Screens',
        'Perforated Solar Shading & Climate Regulation Screens',
        '3D Parametric Coffered Timber Ceilings',
        'Architectural Entrance Portals & Canopy Soffits'
      ],
      specs: [
        'Wind Load: Engineered to coastal aerodynamic standards',
        'Coating: 20 Year Warranty PVDF exterior grade finish',
        'Fasteners: Stainless Steel 316 marine grade hardware',
        'Thermal: Calculated expansion gaps for humid climates'
      ]
    },
    {
      id: 'rotary-wood-carving',
      num: '06',
      shortLabel: 'Rotary Wood',
      title: '4 Axis Rotary Wood Carving & Column Milling',
      tagline: 'Cylindrical Pillars, Turned Balusters & Temple Architectural Profiles',
      desc: 'Equipped with an industrial inline 4th axis rotary attachment on our heavy duty ANNAI CNC platform, we carve continuous 360° fluted hardwood columns, balusters, stair newel posts, and traditional Kerala timber pillars.',
      img: '/images/machines/wood-rotary-v2.webp',
      substrates: ['Teak & Mahogany Hardwood', 'Acacia & Rubberwood Posts', 'Engineered Glulam Beams', 'High Density Timber'],
      applications: [
        'Fluted Cylindrical Verandah Columns & Pillars',
        'Carved Temple & Heritage Interior Pillars',
        'Custom Staircase Newel Posts & Turnings',
        '360° Sculptural Wood Relief Artworks'
      ],
      specs: [
        'Rotary Axis: 360° synchronized stepper spindle',
        'Max Diameter: Supports heavy cylindrical timber stock',
        'Bed: Dual spindle ANNAI heavy steel frame',
        'Surface Quality: Fine ball nose finish ready for PU coat'
      ]
    },
    {
      id: 'prototyping-resin-works',
      num: '07',
      shortLabel: '3D & Resin',
      title: '3D Printing & Epoxy Resin Inlay Works',
      tagline: 'Additive Architectural Prototypes & Vacuum Degassed Resin Slabs',
      desc: 'Combining large format industrial 3D printing for architectural models, custom fixtures, and signage letters with our climate controlled deep pour epoxy resin and hardwood inlay workshop.',
      img: '/images/machines/resin-works-machine.webp',
      substrates: ['Engineering 3D Filaments (PLA / PETG / ABS)', 'Optical Clear Epoxy Resin', 'Live Edge Teak & Walnut Slabs', 'Metallic & Pearl Pigments'],
      applications: [
        'Architectural Scale Models & 3D Lattice Prototypes',
        'Custom Epoxy River Tables & Reception Conference Slabs',
        'CNC Milled Wood Pocket & Brass Resin Inlays',
        'Backlit Translucent Resin Wall Feature Panels'
      ],
      specs: [
        'Degassing: Industrial vacuum chamber for bubble free clarity',
        '3D Build: Large volume gantry for structural mockups',
        'UV Stability: Non yellowing marine grade epoxy topcoat',
        'Finish: Progressive wet sanding & mirror buff'
      ]
    }
  ];

  const visibleServices = activeDivision === 'all'
    ? detailedServices
    : detailedServices.filter((s) => s.id === activeDivision);

  return (
    <div className="dedicated-page-wrapper">
      {/* 1. Engineering Dark Top Banner */}
      <section className="subpage-hero-dark">
        <div className="container">
          <div className="subpage-crumb-row">
            <button type="button" className="subpage-back-link" onClick={onBackToHome}>
              <i className="fa-solid fa-arrow-left" aria-hidden="true"></i>
              <span>Back to Home</span>
            </button>
            <div className="subpage-crumb-trail">
              <span onClick={onBackToHome} className="crumb-link">Home</span>
              <span className="crumb-sep">/</span>
              <span className="crumb-current">Our Services</span>
            </div>
          </div>

          <div className="subpage-hero-split">
            <div className="subpage-hero-split-copy">
              <div className="section-subtitle-red">
                <span>COMPREHENSIVE CNC &amp; FABRICATION SERVICES</span>
              </div>
              <h1 className="subpage-hero-title-light">
                Industrial CNC Machining &amp; <span className="text-crimson">Custom Fabrication</span>
              </h1>
              <p className="subpage-hero-sub-light">
                Multi axis CNC routing, fiber laser metal cutting, mirror cutting &amp; engraving, glass surface engraving, and turnkey interior and exterior execution from Nedumangad, Trivandrum.
              </p>
            </div>

            <div className="subpage-dark-metrics">
              <div className="subpage-dark-metric-box">
                <span className="subpage-dark-metric-val">7</span>
                <span className="subpage-dark-metric-lbl">Service Divisions</span>
              </div>
              <div className="subpage-dark-metric-box">
                <span className="subpage-dark-metric-val">5</span>
                <span className="subpage-dark-metric-lbl">Specialized Machines</span>
              </div>
              <div className="subpage-dark-metric-box">
                <span className="subpage-dark-metric-val">15</span>
                <span className="subpage-dark-metric-lbl">Substrates</span>
              </div>
              <div className="subpage-dark-metric-box">
                <span className="subpage-dark-metric-val">100%</span>
                <span className="subpage-dark-metric-lbl">Factory Direct</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Machining Capabilities Matrix (4 Balanced Architectural Cards) */}
      <section className="services-capabilities-carousel-section">
        <div className="container">
          <div className="services-section-header-clean">
            <span className="section-eyebrow-dark">AT A GLANCE</span>
            <h2 className="services-band-heading">
              Core Machining &amp; Fabrication Matrix
            </h2>
            <p className="services-band-sub">
              Four primary execution pillars backed by calibrated CNC routers, fiber lasers, and finishing craftsmen.
            </p>
          </div>

          {isMobile ? (
            <AutoCarousel
              items={capabilityHighlights}
              intervalMs={3000}
              ariaLabel="Core Machining and Fabrication Matrix"
              itemClassName="carousel-slide-capability"
              renderItem={(cap) => (
                <article className="capability-carousel-card carousel-card-fill">
                  <div className="capability-card-media">
                    <img
                      src={cap.img}
                      srcSet={getResponsiveSrcSet(cap.img)}
                      sizes="82vw"
                      width="640"
                      height="400"
                      alt={cap.title}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />
                  </div>
                  <div className="capability-card-body">
                    <span className="capability-card-inline-tag">{cap.tag}</span>
                    <h3>{cap.title}</h3>
                    <p>{cap.desc}</p>
                  </div>
                </article>
              )}
            />
          ) : (
            <div className="services-capabilities-grid">
              {capabilityHighlights.map((cap) => (
                <article key={cap.id} className="capability-carousel-card">
                  <div className="capability-card-media">
                    <img
                      src={cap.img}
                      srcSet={getResponsiveSrcSet(cap.img)}
                      sizes="(max-width: 1080px) 46vw, 280px"
                      width="640"
                      height="400"
                      alt={cap.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="capability-card-body">
                    <span className="capability-card-inline-tag">{cap.tag}</span>
                    <h3>{cap.title}</h3>
                    <p>{cap.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. In-House Machinery Fleet Showcase Grid */}
      <section className="services-machinery-section" id="services-machinery">
        <div className="container">
          <div className="services-section-header-clean">
            <span className="section-eyebrow-dark">PRODUCTION EQUIPMENT</span>
            <h2 className="services-band-heading">
              In House Machinery &amp; Specialized Systems
            </h2>
            <p className="services-band-sub">
              Every project is fabricated directly on our own fiber laser beds, CO2 laser systems, rotary CNC routers, 3D printers, and resin casting stations in Nedumangad.
            </p>
          </div>

          {isMobile ? (
            <AutoCarousel
              items={MACHINERY_FLEET}
              intervalMs={3200}
              ariaLabel="In House Machinery and Specialized Systems"
              itemClassName="carousel-slide-machinery"
              renderItem={(m) => (
                <article className="machinery-carousel-card services-machinery-card carousel-card-fill">
                  <div className="machinery-card-media">
                    <img
                      src={m.img}
                      srcSet={getResponsiveSrcSet(m.img)}
                      sizes="82vw"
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
                    <h3 className="machinery-card-title">{m.title}</h3>
                    <p className="machinery-card-desc">{m.desc}</p>
                    <div className="machinery-specs-box">
                      <span className="machinery-specs-heading">KEY SPECIFICATIONS</span>
                      <ul className="machinery-specs-list">
                        {m.specs.map((spec, sIdx) => (
                          <li key={sIdx}>
                            <span className="spec-check" aria-hidden="true">✓</span>
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              )}
            />
          ) : (
            <div className="services-machinery-grid">
              {MACHINERY_FLEET.map((m) => (
                <article key={m.id} className="machinery-carousel-card services-machinery-card">
                  <div className="machinery-card-media">
                    <img
                      src={m.img}
                      srcSet={getResponsiveSrcSet(m.img)}
                      sizes="(max-width: 1080px) 46vw, 380px"
                      width="640"
                      height="400"
                      alt={m.title}
                      loading="lazy"
                      decoding="async"
                      className="machinery-card-img"
                    />
                  </div>
                  <div className="machinery-card-body">
                    <h3 className="machinery-card-title">{m.title}</h3>
                    <p className="machinery-card-desc">{m.desc}</p>
                    <div className="machinery-specs-box">
                      <span className="machinery-specs-heading">KEY SPECIFICATIONS</span>
                      <ul className="machinery-specs-list">
                        {m.specs.map((spec, sIdx) => (
                          <li key={sIdx}>
                            <span className="spec-check" aria-hidden="true">✓</span>
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Interactive 7-Division Detailed Services Breakdown */}
      <section className="services-divisions-section">
        <div className="container">
          <div className="services-divisions-top">
            <div>
              <span className="section-eyebrow-dark">DETAILED SPECIFICATIONS</span>
              <h2 className="services-band-heading">
                Service Divisions &amp; Technical Scope
              </h2>
            </div>

            <div className="services-filter-tabs" role="tablist" aria-label="Filter service divisions">
              <button
                type="button"
                role="tab"
                aria-selected={activeDivision === 'all'}
                className={`category-pill-btn ${activeDivision === 'all' ? 'active' : ''}`}
                onClick={(e) => {
                  setActiveDivision('all');
                  e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                }}
              >
                <span>All Divisions (7)</span>
              </button>
              {detailedServices.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  role="tab"
                  aria-selected={activeDivision === srv.id}
                  className={`category-pill-btn ${activeDivision === srv.id ? 'active' : ''}`}
                  onClick={(e) => {
                    setActiveDivision(srv.id);
                    e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                  }}
                >
                  <span className="pill-badge">{srv.num}</span>
                  <span>{srv.shortLabel}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="services-detail-stack">
            {visibleServices.map((srv, index) => (
              <article
                key={srv.id}
                id={srv.id}
                className={`service-detail-card ${index % 2 === 0 ? 'even-row' : 'odd-row'}`}
              >
                <div className="service-detail-info">
                  <div className="service-detail-kicker">
                    <span className="service-detail-num">{srv.num}</span>
                    <span className="service-detail-spec-label">ALLIANCE SERVICE SPECIFICATION</span>
                  </div>

                  <h3 className="service-detail-title">{srv.title}</h3>
                  <p className="service-detail-tagline">{srv.tagline}</p>
                  <p className="service-detail-desc">{srv.desc}</p>

                  <div className="service-detail-block">
                    <span className="service-detail-subhead">COMPATIBLE MATERIALS &amp; SUBSTRATES</span>
                    <div className="service-detail-chips">
                      {srv.substrates.map((sub, sIdx) => (
                        <span key={sIdx} className="service-substrate-pill">{sub}</span>
                      ))}
                    </div>
                  </div>

                  <div className="service-detail-block">
                    <span className="service-detail-subhead">COMMON ARCHITECTURAL APPLICATIONS</span>
                    <ul className="service-detail-apps">
                      {srv.applications.map((app, aIdx) => (
                        <li key={aIdx}>
                          <span className="spec-check" aria-hidden="true">✓</span>
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="service-detail-actions">
                    <button type="button" className="btn btn-pill-sage" onClick={onNavigateToContact}>
                      <span>Get Quote</span>
                      <span className="arrow-icon" aria-hidden="true">➔</span>
                    </button>
                    <a
                      href={`https://wa.me/918891790094?text=Hello%20Alliance,%20I%20am%20interested%20in%20${encodeURIComponent(srv.title)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-pill-dark"
                    >
                      <i className="fa-brands fa-whatsapp" style={{ color: '#25D366' }} aria-hidden="true"></i>
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="service-detail-media">
                  <div className="service-detail-photo-wrap">
                    <img
                      src={srv.img}
                      srcSet={getResponsiveSrcSet(srv.img)}
                      sizes="(max-width: 992px) 94vw, 540px"
                      width="640"
                      height="400"
                      alt={srv.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="machinery-specs-box">
                    <span className="machinery-specs-heading">MACHINERY CAPABILITIES &amp; METRICS</span>
                    <ul className="machinery-specs-list">
                      {srv.specs.map((sp, spIdx) => (
                        <li key={spIdx}>
                          <span className="spec-check" aria-hidden="true">•</span>
                          <span>{sp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Complete Substrate & Tolerance Reference Matrix */}
      <MaterialsTicker onNavigateToContact={onNavigateToContact} />

      {/* 6. Bottom CTA Banner */}
      <section className="about-page-cta-band">
        <div className="container about-page-cta-inner">
          <h2 className="about-page-cta-title">
            Need Material Advice or Custom Machining Quotes?
          </h2>
          <p className="about-page-cta-sub">
            Send your CAD drawings or concept sketches for direct engineering review and factory pricing.
          </p>
          <div className="about-page-cta-actions">
            <button type="button" className="btn btn-pill-sage" onClick={onNavigateToContact}>
              <span>Request Quote</span>
              <span className="arrow-icon" aria-hidden="true">➔</span>
            </button>
            <button type="button" className="btn btn-pill-dark" onClick={onBackToHome}>
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

