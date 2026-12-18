import React from 'react';

export default function MaterialsTicker({
  onNavigateToContact,
  onNavigateToServices,
  summaryOnly = false
}) {
  const cuttingAndEngraving = [
    'Wood',
    'Acrylic',
    'ACP',
    'MDF',
    'Plywood',
    'WPC',
    'PVC',
    'Gypsum Board',
    'Stainless Steel',
    'Metal',
    'GI Sheet',
    'Foam Board',
    'Forex Sheet'
  ];

  const engravingOnly = ['Mirror', 'Glass'];

  if (summaryOnly) {
    return (
      <section className="materials-summary-section" id="materials" aria-label="Materials and Capabilities Summary">
        <div className="container">
          <div className="materials-summary-header">
            <div>
              <div className="section-subtitle-red">
                <span>MATERIALS &amp; CAPABILITIES</span>
              </div>
              <h2 className="materials-section-title">
                Substrates &amp; Processes We Execute
              </h2>
              <p className="materials-section-sub">
                CNC cutting is our primary priority across architectural, commercial, and industrial sheet substrates.
              </p>
            </div>
            {onNavigateToServices && (
              <button
                type="button"
                className="btn btn-pill-sage"
                onClick={onNavigateToServices}
              >
                <span>Explore Full Materials &amp; Services</span>
                <span className="arrow-icon" aria-hidden="true">➔</span>
              </button>
            )}
          </div>

          <div className="materials-summary-grid">
            <article className="materials-summary-card">
              <div className="materials-summary-card-top">
                <h3 className="materials-summary-card-title">Cutting &amp; Engraving</h3>
                <span className="group-count-badge">13 Substrates</span>
              </div>
              <p className="materials-summary-card-list">
                {cuttingAndEngraving.join(' · ')}
              </p>
              <span className="materials-summary-card-note">
                2D/3D CNC cutting, routing &amp; high-accuracy laser surface engraving
              </span>
            </article>

            <article className="materials-summary-card is-specialty">
              <div className="materials-summary-card-top">
                <h3 className="materials-summary-card-title">Engraving Only</h3>
                <span className="group-count-badge gold">2 Substrates</span>
              </div>
              <p className="materials-summary-card-list">
                {engravingOnly.join(' · ')}
              </p>
              <span className="materials-summary-card-note">
                Precision frosted surface etching &amp; monogramming (no cutting)
              </span>
            </article>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="materials-ticker-section" id="materials" aria-label="Materials and Capabilities">
      <div className="container">
        
        {/* Section Header */}
        <div className="materials-section-header">
          <div className="section-subtitle-red">
            <span>MATERIALS &amp; CAPABILITIES</span>
          </div>
          
          <div className="materials-title-row">
            <div>
              <h2 className="materials-section-title">
                Substrates &amp; Processes We Execute
              </h2>
              <p className="materials-section-sub">
                Factory-direct fabrication in Nedumangad, Trivandrum. Precision tooling calibrated for ±0.05mm CNC routing and ±0.03mm fiber laser kerf.
              </p>
            </div>
            
            <div className="cnc-priority-badge">
              <span className="priority-pulse-dot"></span>
              <span className="priority-badge-text">CNC Cutting is Our Primary Priority</span>
            </div>
          </div>
        </div>

        {/* Group 1: Cutting & Engraving (13 Substrates) */}
        <div className="materials-group-block">
          <div className="materials-group-header">
            <div className="group-header-left">
              <h3 className="materials-group-title">
                Cutting &amp; Engraving
                <span className="group-count-badge">13 Substrates</span>
              </h3>
            </div>
            <span className="materials-group-note">
              2D/3D CNC cutting, sizing, routing, and high-accuracy laser surface engraving
            </span>
          </div>

          <div className="materials-chips-wrap">
            {cuttingAndEngraving.map((name, i) => (
              <div key={i} className="material-substrate-chip">
                <div className="substrate-meta">
                  <span className="substrate-name">{name}</span>
                  <span className="substrate-capability">Cutting &amp; Engraving</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Group 2: Engraving Only (Mirror & Glass) */}
        <div className="materials-group-block engraving-only-block">
          <div className="materials-group-header">
            <div className="group-header-left">
              <h3 className="materials-group-title">
                Engraving Only
                <span className="group-count-badge gold">2 Substrates</span>
              </h3>
            </div>
            <span className="materials-group-note">
              Precision surface engraving, monogramming, and frosted relief etching (no glass or mirror cutting)
            </span>
          </div>

          <div className="materials-chips-wrap">
            {engravingOnly.map((name, i) => (
              <div key={i} className="material-substrate-chip specialty-chip">
                <div className="substrate-meta">
                  <span className="substrate-name">{name}</span>
                  <span className="substrate-capability engraving-tag">Engraving Only</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="turning-ideas-banner">
          <div className="turning-ideas-text">
            <h4 className="turning-ideas-title">Have Custom Substrates or CAD Drawings?</h4>
            <p className="turning-ideas-sub">
              Direct factory engineering in Nedumangad, Trivandrum. Fast CAD reviews &amp; itemized estimates.
            </p>
          </div>
          {onNavigateToContact ? (
            <button type="button" onClick={onNavigateToContact} className="btn btn-pill-sage">
              <span>Request CNC Quote</span>
              <span className="arrow-icon" aria-hidden="true">➔</span>
            </button>
          ) : (
            <a href="#contact" className="btn btn-pill-sage">
              <span>Request CNC Quote</span>
              <span className="arrow-icon" aria-hidden="true">➔</span>
            </a>
          )}
        </div>

      </div>
    </section>
  );
}
