import React from 'react';

const serviceModalData = {
  'cnc-engraving': {
    title: 'CNC Cutting & 3D Routing (Priority #1)',
    desc: 'Heavy-duty multi-axis CNC sheet cutting, sizing, 3D relief carving, and deep architectural fluting executed factory direct in Nedumangad, Trivandrum.',
    specs: [
      'Substrates: Wood, Acrylic, ACP, MDF, Plywood, WPC, PVC, Gypsum Board, Foam Board & Forex Sheet',
      'Bed Working Area: 2500mm x 1300mm x 300mm Z-clearance with vacuum hold-down',
      '24,000 RPM liquid-cooled spindle with repeatable +/-0.05mm precision',
      'Optimized sheet nesting for minimal material wastage and fast turnaround'
    ]
  },
  'laser-cutting': {
    title: 'Fiber Laser Metal Cutting',
    desc: 'High-output industrial fiber laser slicing for Stainless Steel, GI sheet, brass, and structural metals with clean, burr-free edges.',
    specs: [
      'Substrates: Stainless Steel (SS 304 / SS 316), GI Sheet, Metal, Brass & Aluminum',
      'High-purity nitrogen assist gas for oxide-free, mirror-clean cut faces',
      'Ultra-narrow beam kerf for crisp geometric perforations and jali metalwork',
      'Zero manual grinding required before powder coating or assembly'
    ]
  },
  'laser-printing': {
    title: 'Precision Engraving (Mirror, Glass & Rigid Substrates)',
    desc: 'Dedicated high-detail surface engraving only for Mirror and Glass panels (no glass or mirror cutting), plus precision surface engraving on Wood, Acrylic, and metals.',
    specs: [
      'Engraving Only (No Cutting): Architectural Mirrors & Frosted/Clear Glass Panels',
      'Cutting & Engraving: Deep relief logos, signage, and inlays on Wood, Acrylic & Metals',
      'High-accuracy optical alignment for corporate branding, awards & luxury interiors',
      'Permanent moisture-resistant and scratch-resistant surface marking'
    ]
  },
  'custom-projects': {
    title: 'Custom Architectural & Interior Execution',
    desc: 'Turnkey fabrication and installation combining CNC-machined components, decorative jali screens, commercial retail fixtures, and exterior ACP facades.',
    specs: [
      'Parametric 3D ceilings, deep-fluted wall panels & jali partition screens',
      'Commercial retail shopfronts, cash-wrap islands & branded display units',
      'Weatherproof exterior PVDF ACP building facades & solar shading louvers',
      '100% factory trial assembly before delivery and on-site installation'
    ]
  },
  residential: {
    title: 'Residential Interior Fabrication',
    desc: 'Complete CNC-machined wall backdrops, pooja room jalis, modular cabinetry, and bespoke residential millwork.',
    specs: [
      '3D CAD drafting and custom architectural wall paneling',
      'Waterproof WPC and Marine Plywood built for Kerala humidity',
      'Intricate jali partitions and backlit ceiling features'
    ]
  },
  commercial: {
    title: 'Commercial & Retail Fit-outs',
    desc: 'High-impact retail shopfronts, flagship boutiques, and corporate office interiors engineered with factory precision.',
    specs: [
      'Parametric louvered CNC wooden ceiling ribs and acoustic baffles',
      'Custom cash counters with brass and acrylic accents',
      'Durable commercial polyurethane finishes'
    ]
  },
  jali: {
    title: 'Custom CNC Jali Screens & 3D Relief Panels',
    desc: 'Architectural partition screens and relief wall panels milled on industrial multi-axis routers.',
    specs: [
      'Geometric, Islamic, floral, and parametric CAD pattern libraries',
      'Thickness options from 6mm up to 50mm solid stock',
      'Seamless interlocking joints for large spans'
    ]
  },
  facade: {
    title: 'Architectural Exterior Facades & Ceilings',
    desc: 'Weatherproof exterior ACP perforated building envelopes, sunshades, and backlit ceiling panels.',
    specs: [
      'PVDF coated exterior-grade ACP and aluminum sheets',
      'Laser-guided perforations for thermal and light control',
      'Coastal wind-load and monsoon-resilient hardware'
    ]
  }
};

export default function ServiceModal({ serviceKey, onClose, onRequestQuote }) {
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (serviceKey) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [serviceKey, onClose]);

  if (!serviceKey) return null;
  const data = serviceModalData[serviceKey];
  if (!data) return null;

  const handleQuoteClick = (e) => {
    e.preventDefault();
    onClose();
    if (onRequestQuote) {
      onRequestQuote();
    } else {
      window.location.hash = '#contact';
    }
  };

  return (
    <div className="modal active" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="service-modal-title">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>
        <h3 id="service-modal-title" className="heading-sm text-crimson">{data.title}</h3>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', lineHeight: '1.6' }}>{data.desc}</p>

        <div style={{ marginTop: '1.25rem', background: 'var(--bg-base)', padding: '1.2rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-muted)' }}>
          <h4 style={{ fontSize: '0.92rem', fontWeight: '700', marginBottom: '0.6rem', color: 'var(--text-main)' }}>
            Technical Capabilities &amp; Materials
          </h4>
          <ul style={{ color: 'var(--text-main)', fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {data.specs.map((item, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <i className="fa-solid fa-check text-crimson" aria-hidden="true" style={{ marginTop: '3px' }}></i>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a
            href={`https://wa.me/918891790094?text=${encodeURIComponent(`Hello Alliance Team, I would like to inquire about ${data.title}.`)}`}
            target="_blank"
            rel="noreferrer"
            className="btn-pill-dark"
            style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.65rem 1.2rem', fontSize: '0.84rem' }}
          >
            <i className="fa-brands fa-whatsapp" style={{ color: '#25D366' }} aria-hidden="true"></i>
            <span>WhatsApp Desk</span>
          </a>
          <button
            type="button"
            className="btn btn-pill-sage"
            onClick={handleQuoteClick}
            style={{ padding: '0.65rem 1.4rem', fontSize: '0.84rem' }}
          >
            <span>Request Quote</span>
            <span className="arrow-icon" aria-hidden="true">➔</span>
          </button>
        </div>
      </div>
    </div>
  );
}
