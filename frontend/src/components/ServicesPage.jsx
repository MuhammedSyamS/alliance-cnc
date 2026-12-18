import React from 'react';
import AutoCarousel from './AutoCarousel';
import MaterialsTicker from './MaterialsTicker';
import { getResponsiveSrcSet } from '../utils/responsiveImage';
import { MACHINERY_FLEET } from '../data/machineryData';

export default function ServicesPage({ onBackToHome, onNavigateToContact }) {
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

  return (
    <div className="dedicated-page-wrapper">
      
      {/* Engineering Dark Top Banner */}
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
                Multi axis CNC routing, high output fiber laser metal cutting, mirror cutting &amp; engraving, glass surface engraving, and turnkey interior and exterior execution from Nedumangad, Trivandrum.
              </p>
            </div>

            <div className="subpage-dark-metrics">
              <div className="subpage-dark-metric-box">
                <span className="subpage-dark-metric-val">7</span>
                <span className="subpage-dark-metric-lbl">Core Divisions</span>
              </div>
              <div className="subpage-dark-metric-box">
                <span className="subpage-dark-metric-val">±0.05mm</span>
                <span className="subpage-dark-metric-lbl">Spindle Tolerance</span>
              </div>
              <div className="subpage-dark-metric-box">
                <span className="subpage-dark-metric-val">12mm</span>
                <span className="subpage-dark-metric-lbl">Laser Metal Cut</span>
              </div>
              <div className="subpage-dark-metric-box">
                <span className="subpage-dark-metric-val">Direct</span>
                <span className="subpage-dark-metric-lbl">Factory Pricing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Division Quick-Jump & Overview Strip */}
      <div className="services-quickjump-bar">
        <div className="container">
          <div className="category-pills-scroll" aria-label="Jump to service division">
            {detailedServices.map((srv) => (
              <button
                key={srv.id}
                type="button"
                className="category-pill-btn"
                onClick={() => {
                  const target = document.getElementById(srv.id);
                  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                <span className="pill-badge">{srv.num}</span>
                <span>{srv.title.split('(')[0].trim()}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Horizontal Capabilities Overview Carousel */}
      <section className="services-capabilities-carousel-section">
        <div className="container">
          <div style={{ marginBottom: '1.5rem' }}>
            <span className="section-eyebrow-dark">AT A GLANCE</span>
            <h2 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.8rem)', fontWeight: 800, color: '#1d1f1d', fontFamily: 'var(--font-heading)', margin: '0.25rem 0 0' }}>
              Core Machining &amp; Fabrication Matrix
            </h2>
          </div>

          <AutoCarousel
            items={capabilityHighlights}
            speed={30}
            ariaLabel="Machining and Fabrication Matrix"
            itemClassName="carousel-slide-capability"
            renderItem={(cap) => (
              <article className="capability-carousel-card carousel-card-fill">
                <div className="capability-card-media">
                  <img
                    src={cap.img}
                    srcSet={getResponsiveSrcSet(cap.img)}
                    sizes="(max-width: 680px) 84vw, (max-width: 1080px) 46vw, 440px"
                    width="640"
                    height="400"
                    alt={cap.title}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />
                  <span className="capability-card-tag">{cap.tag}</span>
                </div>
                <div className="capability-card-body">
                  <h3>{cap.title}</h3>
                  <p>{cap.desc}</p>
                </div>
              </article>
            )}
          />
        </div>
      </section>

      {/* Detailed Services Breakdown */}
      <section style={{ padding: 'clamp(3rem, 5vw, 5rem) 0', background: '#FFFFFF', color: '#1d1f1d' }}>
        <div className="container">
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            {detailedServices.map((srv, index) => (
              <article 
                key={srv.id} 
                id={srv.id}
                className={`service-detail-card ${index % 2 === 0 ? 'even-row' : 'odd-row'}`}
              >
                {/* Information Column */}
                <div className="service-detail-info">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '1.75rem', fontWeight: 900, color: '#b9d6b1', fontFamily: 'var(--font-heading)' }}>
                      {srv.num}
                    </span>
                    <span style={{ fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.12em', color: '#60685f', textTransform: 'uppercase' }}>
                      ALLIANCE SERVICE SPECIFICATION
                    </span>
                  </div>

                  <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', fontWeight: 800, color: '#1d1f1d', marginBottom: '0.75rem', lineHeight: 1.2 }}>
                    {srv.title}
                  </h2>

                  <p style={{ fontSize: '1rem', fontWeight: 600, color: '#556254', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                    {srv.tagline}
                  </p>

                  <p style={{ fontSize: '0.96rem', color: '#353834', lineHeight: 1.7, marginBottom: '2rem' }}>
                    {srv.desc}
                  </p>

                  {/* Substrates Pill Grid */}
                  <div style={{ marginBottom: '1.75rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.08em', color: '#1d1f1d', display: 'block', marginBottom: '0.6rem', textTransform: 'uppercase' }}>
                      COMPATIBLE MATERIALS & SUBSTRATES:
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                      {srv.substrates.map((sub, sIdx) => (
                        <span key={sIdx} style={{ background: '#edf1ea', border: '1px solid #dbe5d8', color: '#1d1f1d', fontSize: '0.76rem', fontWeight: 600, padding: '4px 10px', borderRadius: '6px' }}>
                          • {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Applications */}
                  <div style={{ marginBottom: '2rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.08em', color: '#1d1f1d', display: 'block', marginBottom: '0.6rem', textTransform: 'uppercase' }}>
                      COMMON ARCHITECTURAL APPLICATIONS:
                    </span>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {srv.applications.map((app, aIdx) => (
                        <li key={aIdx} style={{ fontSize: '0.86rem', color: '#353834', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ color: '#258b29', fontWeight: 900 }}>✓</span>
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <button 
                      className="btn btn-pill-sage"
                      onClick={onNavigateToContact}
                    >
                      <span>Inquire for {srv.title}</span>
                      <span className="arrow-icon">➔</span>
                    </button>
                    <a 
                      href={`https://wa.me/918891790094?text=Hello%20Alliance,%20I%20am%20interested%20in%20${encodeURIComponent(srv.title)}`}
                      target="_blank" 
                      rel="noreferrer" 
                      className="btn-pill-dark"
                      style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      <i className="fa-brands fa-whatsapp" style={{ color: '#25D366' }}></i>
                      <span>WhatsApp Inquiry</span>
                    </a>
                  </div>
                </div>

                {/* Image & Machine Specs Column */}
                <div className="service-detail-media">
                  <div style={{ borderRadius: '18px', overflow: 'hidden', boxShadow: '0 12px 35px rgba(0,0,0,0.1)', border: '1px solid #dbe5d8', marginBottom: '1.5rem', maxHeight: '340px' }}>
                    <img
                      src={srv.img}
                      srcSet={getResponsiveSrcSet(srv.img)}
                      sizes="(max-width: 992px) 94vw, 560px"
                      width="640"
                      height="340"
                      alt={srv.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div style={{ background: '#edf1ea', borderRadius: '14px', padding: '1.25rem 1.5rem', border: '1px solid #dbe5d8' }}>
                    <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#1d1f1d', display: 'block', marginBottom: '0.65rem', textTransform: 'uppercase' }}>
                      MACHINERY CAPABILITIES & METRICS:
                    </span>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                      {srv.specs.map((sp, spIdx) => (
                        <li key={spIdx} style={{ fontSize: '0.82rem', color: '#353834', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                          <span style={{ color: '#60685f', fontWeight: 800 }}>•</span>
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

      {/* In-House Machinery Fleet & Production Systems */}
      <section className="services-machinery-section" id="services-machinery">
        <div className="container">
          <div style={{ maxWidth: '720px', marginBottom: '2rem' }}>
            <div className="section-subtitle-red">
              <span>PRODUCTION EQUIPMENT</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.65rem, 3vw, 2.35rem)', fontWeight: 800, color: '#1d1f1d', fontFamily: 'var(--font-heading)', margin: '0.35rem 0 0.65rem' }}>
              In House Machinery &amp; Specialized Systems
            </h2>
            <p style={{ color: '#353834', fontSize: '0.98rem', lineHeight: 1.65, margin: 0 }}>
              Every service is backed by our industrial fiber laser beds, CO2 laser stations, rotary CNC routers, 3D printers, and epoxy resin workshop in Nedumangad.
            </p>
          </div>

          <AutoCarousel
            items={MACHINERY_FLEET}
            speed={30}
            ariaLabel="Alliance Services Machinery Fleet"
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
        </div>
      </section>

      {/* Complete Substrate & Tolerance Reference Matrix */}
      <MaterialsTicker onNavigateToContact={onNavigateToContact} />

      {/* Bottom CTA Banner */}
      <section style={{ padding: '4.5rem 0', background: '#1d1f1d', color: '#f2f7f0', borderTop: '1px solid rgba(207,227,200,0.15)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, marginBottom: '1.25rem', fontFamily: 'var(--font-heading)' }}>
            Need Custom Specification or Material Feasibility Advice?
          </h2>
          <p style={{ color: '#c8d8c6', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
            Our engineering desk reviews architectural drawings, recommends optimal substrates, and provides rapid cost estimation.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-pill-sage" onClick={onNavigateToContact}>
              <span>Request a Technical Quote</span>
              <span className="arrow-icon">➔</span>
            </button>
            <button className="btn-pill-dark" onClick={onBackToHome}>
              <span>Return to Home Overview</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

