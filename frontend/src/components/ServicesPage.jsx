import React from 'react';
import AutoCarousel from './AutoCarousel';
import { getResponsiveSrcSet } from '../utils/responsiveImage';

export default function ServicesPage({ onBackToHome, onNavigateToContact }) {
  const capabilityHighlights = [
    {
      id: 'cap-cnc',
      tag: 'PRIORITY #1',
      title: 'CNC Sheet Cutting',
      desc: 'Wood, Acrylic, ACP, MDF, Plywood, WPC, PVC, Gypsum Board, Foam Board & Forex Sheet',
      img: '/assets/images/cnc_machinery.webp'
    },
    {
      id: 'cap-laser',
      tag: 'FIBER LASER',
      title: 'Metal Sheet Slicing',
      desc: 'Stainless Steel, GI Sheet, Brass & Aluminum with clean burr-free edges',
      img: '/images/craft/hero_laser_sparks.webp'
    },
    {
      id: 'cap-engrave',
      tag: 'ENGRAVING ONLY',
      title: 'Mirror & Glass Etching',
      desc: 'High-detail surface engraving only for Mirror and Glass (no glass cutting)',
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
      title: 'Industrial CNC Cutting & 3D Routing (Priority #1)',
      tagline: 'Primary Heavy-Duty CNC Cutting, Sizing & High-Accuracy 3D Routing',
      desc: 'CNC cutting is our primary facility priority. Our industrial CNC machining systems execute precision sizing, sheet nesting, multi-depth relief carving, parametric wave contours, and intricate jali fretwork across all architectural flat sheets.',
      img: '/images/craft/laser_wood_plaque.webp',
      substrates: ['Wood (Solid & Engineered)', 'Acrylic Sheets', 'ACP (Aluminium Composite)', 'MDF & Plywood', 'WPC & PVC Boards', 'Gypsum Board', 'Foam Board & Forex Sheet'],
      applications: [
        '3D Parametric Wall & Ceiling Acoustic Baffles',
        'Deep-Fluted Wall Paneling for Luxury Retail & Boutiques',
        'Intricate Architectural Jali Lattice Screens',
        'Custom Curvilinear Joinery & Cash-Wrap Counter Substructures'
      ],
      specs: [
        'Bed Working Area: 2500mm × 1300mm × 300mm Z-clearance',
        'Spindle: 24,000 RPM Liquid-Cooled Ceramic Bearings',
        'Tooling: Ball-nose, V-groove, flat end-mills, dovetail cutters',
        'Tolerances: Repeatable to ±0.05mm across entire panel'
      ]
    },
    {
      id: 'laser-cutting',
      num: '02',
      title: 'Precision Fiber Laser Metal Cutting',
      tagline: 'High-Output Sheet Metal, GI Sheet & Stainless Steel Slicing',
      desc: 'Utilizing state-of-the-art fiber laser cutting technology with high-purity nitrogen assist gas, Alliance cuts sheet metals with zero thermal distortion, razor-sharp geometric corners, and burr-free edges ready for immediate assembly.',
      img: '/images/craft/hero_laser_sparks.webp',
      substrates: ['Stainless Steel (SS 304 / SS 316)', 'GI Sheet (Galvanised Iron)', 'Industrial Metal & Carbon Steel', 'Architectural Brass & Bronze'],
      applications: [
        'Luxury Villa Main Entry Doors & Ornate Metal Gates',
        'Perforated Architectural Facade Envelopes & Sunshades',
        'Custom Brass Inlay Strips for Floors & Cabinetry',
        'Laser-Cut Decorative Ceiling Light Grilles'
      ],
      specs: [
        'Cutting Thickness: Up to 12mm in Brass & Stainless Steel',
        'Beam Spot: Ultra-focused micro-kerf for fine filigree details',
        'Assist Gas: High-pressure Nitrogen for oxide-free cut face',
        'Edge Quality: Eliminates manual grinding or deburring'
      ]
    },
    {
      id: 'laser-printing',
      num: '03',
      title: 'Precision Engraving (Mirror, Glass & Rigid Substrates)',
      tagline: 'Surface Engraving Only on Glass & Mirror (No Glass Cutting)',
      desc: 'Specializing in surface engraving only for Glass and Mirror panels (we do not offer glass or mirror cutting), along with high-definition deep relief engraving across Wood, Acrylic, and metals.',
      img: '/images/craft/laser_metal_ornate.webp',
      substrates: ['Mirror (Engraving Only, No Cutting)', 'Glass (Engraving Only, No Cutting)', 'Clear & Frosted Acrylic', 'Natural Wood & Veneer', 'Stainless Steel & Metals'],
      applications: [
        'Flagship Retail Visual Merchandising Panels',
        'Backlit Acrylic Lightbox Displays & Wayfinding Signage',
        'Custom Printed Acoustic Baffles & Decorative Panels',
        'Corporate Identity Logos & Embossed Brand Walls'
      ],
      specs: [
        'Print Resolution: Up to 1440 × 1440 DPI micro-piezo tech',
        'Ink Configuration: CMYK + High-Opacity White + Clear Gloss',
        'Embossing: Multi-pass layered ink for 3D tactile textures',
        'Durability: Outdoor UV-rated for 5+ years without fading'
      ]
    },
    {
      id: 'custom-projects',
      num: '04',
      title: 'Turnkey Luxury Interior Fit-Outs & Custom Millwork',
      tagline: 'End-to-End Architectural Execution for Flagships & Luxury Residences',
      desc: 'Alliance engineers complete turnkey interior spatial packages. We combine our in-house CNC and laser manufacturing with experienced Kerala joinery masters to fabricate display islands, acoustic ceilings, and luxury architectural fitouts.',
      img: '/assets/images/commercial_fitout.webp',
      substrates: ['Mixed Media: Hardwood + Brass + Acrylic + Glass', 'Corian Curved Solid Surface', 'High-Pressure Laminates', 'Powder-Coated Structural Steel'],
      applications: [
        'International Retail Boutiques (Adidas, Bain de Mer, Artdeco, Reebok)',
        'Executive Corporate Boardrooms & Reception Feature Walls',
        'High-End Residential Master Suites & Private Home Theaters',
        'Luxury Hotel Lobbies & Bespoke Hospitality Lounges'
      ],
      specs: [
        'Handover: Fully modular ready-to-assemble shop drawings',
        'Hardware: Soft-close Austrian/German engineered hardware',
        'Wiring: Integrated recessed LED channels and driver pockets',
        'Quality: 100% factory trial assembly before on-site delivery'
      ]
    },
    {
      id: 'architectural-facades',
      num: '05',
      title: 'Architectural Exterior Facades & Ceilings',
      tagline: 'Engineered Weather-Proof Building Envelopes & Parametric Coffered Ceilings',
      desc: 'We engineer large-format exterior perforated ACP envelopes, climate-resilient sunscreens, and 3D interlocking coffered ceiling matrices designed to withstand wind loads, monsoon humidity, and thermal expansion.',
      img: '/images/Works Done/20220428_111750.webp',
      substrates: ['Exterior Grade PVDF-Coated ACP', 'Structural Aluminum Sub-Framing', 'Monsoon-Treated Marine Timber', 'High-Density Compact Laminates'],
      applications: [
        'Commercial Building Exterior Facades & Louver Screens',
        'Perforated Solar Shading & Climate Regulation Screens',
        '3D Parametric Coffered Timber Ceilings',
        'Architectural Entrance Portals & Canopy Soffits'
      ],
      specs: [
        'Wind Load: Engineered to coastal aerodynamic standards',
        'Coating: 20-Year Warranty PVDF exterior grade finish',
        'Fasteners: Stainless Steel 316 marine-grade hardware',
        'Thermal: Calculated expansion gaps for hot/humid climates'
      ]
    },
    {
      id: 'rotary-wood-carving',
      num: '06',
      title: '4-Axis Rotary Wood Carving & Column Milling',
      tagline: 'Cylindrical Pillars, Turned Balusters & Temple Architectural Profiles',
      desc: 'Equipped with an industrial inline 4th-axis rotary attachment on our heavy-duty ANNAI A-1525 CNC platform, we carve continuous 360° fluted hardwood columns, classical balusters, stair newel posts, and traditional Kerala timber pillars.',
      img: '/images/machines/wood-rotary-v2.webp',
      substrates: ['Teak & Mahogany Hardwood', 'Acacia & Rubberwood Posts', 'Engineered Glulam Beams', 'High-Density Timber'],
      applications: [
        'Fluted Cylindrical Verandah Columns & Pillars',
        'Carved Temple & Heritage Interior Pillars',
        'Custom Staircase Newel Posts & Turnings',
        '360° Sculptural Wood Relief Artworks'
      ],
      specs: [
        'Rotary Axis: 360° synchronized A-axis stepper spindle',
        'Max Diameter: Supports heavy cylindrical timber stock',
        'Bed: Dual-spindle ANNAI A-1525 heavy steel frame',
        'Surface Quality: Fine ball-nose finish ready for PU coat'
      ]
    },
    {
      id: 'prototyping-resin-works',
      num: '07',
      title: '3D Printing & Epoxy Resin Inlay Works',
      tagline: 'Additive Architectural Prototypes & Vacuum-Degassed Resin Slabs',
      desc: 'Combining large-format industrial 3D printing for rapid architectural models, custom fixtures, and signage letters with our climate-controlled deep-pour epoxy resin and hardwood inlay workshop.',
      img: '/images/machines/resin-works-machine.webp',
      substrates: ['Engineering 3D Filaments (PLA / PETG / ABS)', 'Optical Crystal-Clear Epoxy Resin', 'Live-Edge Teak & Walnut Slabs', 'Metallic & Pearl Pigments'],
      applications: [
        'Architectural Scale Models & 3D Lattice Prototypes',
        'Custom Epoxy River Tables & Reception Conference Slabs',
        'CNC-Milled Wood Pocket & Brass Resin Inlays',
        'Backlit Translucent Resin Wall Feature Panels'
      ],
      specs: [
        'Degassing: Industrial vacuum chamber for bubble-free clarity',
        '3D Build: Large-volume gantry for structural mockups',
        'UV Stability: Non-yellowing marine-grade epoxy topcoat',
        'Finish: Multi-stage progressive wet sanding & mirror buff'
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
                Multi-axis CNC routing, high-output fiber laser metal cutting, precision surface engraving on mirror and glass, and turnkey interior-exterior execution from Nedumangad, Trivandrum.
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

      {/* Complete Substrate & Tolerance Reference Matrix */}
      <section style={{ padding: 'clamp(3rem, 5vw, 4.5rem) 0', background: '#edf1ea', color: '#1d1f1d', borderTop: '1px solid #dbe5d8' }}>
        <div className="container">
          <div style={{ marginBottom: '2rem', maxWidth: '760px' }}>
            <div className="section-subtitle-red">
              <span>TECHNICAL SUBSTRATE GUIDE</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', fontWeight: 800, color: '#1d1f1d', fontFamily: 'var(--font-heading)', margin: '0.35rem 0 0.65rem' }}>
              Full Material Process Breakdown
            </h2>
            <p style={{ color: '#353834', fontSize: '0.96rem', lineHeight: 1.6, margin: 0 }}>
              CNC cutting is our #1 priority. Review which substrates support full 2D/3D cutting &amp; engraving versus surface engraving only.
            </p>
          </div>

          <div className="about-story-grid" style={{ gap: '1.5rem' }}>
            <div style={{ background: '#FFFFFF', border: '1px solid #dbe5d8', borderRadius: '16px', padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1d1f1d', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
                1. Full Cutting &amp; Engraving (13 Substrates)
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#4f584e', marginBottom: '1rem', lineHeight: 1.55 }}>
                Executed on our 2500×1300mm CNC routers, CO2 laser cutters, and high-power fiber laser beds:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {['Wood', 'Acrylic', 'ACP', 'MDF', 'Plywood', 'WPC', 'PVC', 'Gypsum Board', 'Stainless Steel', 'Metal', 'GI Sheet', 'Foam Board', 'Forex Sheet'].map((mat) => (
                  <span key={mat} style={{ background: '#f7faf5', border: '1px solid #dbe5d8', borderRadius: '6px', padding: '4px 10px', fontSize: '0.78rem', fontWeight: 700, color: '#1d1f1d' }}>
                    {mat}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ background: '#FFFFFF', border: '1px solid #dbe5d8', borderRadius: '16px', padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1d1f1d', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
                2. Surface Engraving Only (Mirror &amp; Glass)
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#4f584e', marginBottom: '1rem', lineHeight: 1.55 }}>
                Precision frosted surface etching, architectural patterns, logos, and monogramming only — glass &amp; mirror cutting is not offered:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1rem' }}>
                {['Mirror (Engraving Only)', 'Glass (Engraving Only)'].map((mat) => (
                  <span key={mat} style={{ background: '#edf1ea', border: '1px solid #cfe3c8', borderRadius: '6px', padding: '4px 10px', fontSize: '0.78rem', fontWeight: 700, color: '#1d1f1d' }}>
                    {mat}
                  </span>
                ))}
              </div>
              <p style={{ fontSize: '0.82rem', color: '#353834', margin: 0, lineHeight: 1.5 }}>
                <strong>Bed &amp; Tolerance Reference:</strong> ±0.05mm CNC routing • ±0.03mm Fiber Laser • Up to 12mm Brass/SS metal cut.
              </p>
            </div>
          </div>
        </div>
      </section>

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

