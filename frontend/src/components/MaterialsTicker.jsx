import React from 'react';

export default function MaterialsTicker({ onNavigateToContact }) {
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

  return (
    <section className="materials-ticker-section" id="materials" aria-label="Materials and Capabilities">
      <div className="container">
        
        {/* Section Header */}
        <div className="materials-section-header">
          <div className="section-subtitle-red">
            <span>MATERIALS & CAPABILITIES</span>
          </div>
          
          <div className="materials-title-row">
            <div>
              <h2 className="materials-section-title">
                Substrates & Processes We Execute
              </h2>
              <p className="materials-section-sub">
                Factory-direct fabrication in Nedumangad, Trivandrum. Precision tooling calibrated for every material.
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
              <span className="materials-group-tag">PROCESS 01</span>
              <h3 className="materials-group-title">
                Cutting & Engraving
                <span className="group-count-badge">13 Substrates</span>
              </h3>
            </div>
            <span className="materials-group-note">
              Full 2D/3D CNC cutting, sizing, routing, and high-accuracy laser surface engraving
            </span>
          </div>

          <div className="materials-chips-wrap">
            {cuttingAndEngraving.map((name, i) => (
              <div key={i} className="material-substrate-chip">
                <div className="substrate-meta">
                  <span className="substrate-name">{name}</span>
                  <span className="substrate-capability">Cutting & Engraving</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Group 2: Engraving Only (Mirror & Glass) */}
        <div className="materials-group-block engraving-only-block">
          <div className="materials-group-header">
            <div className="group-header-left">
              <span className="materials-group-tag specialty-tag">PROCESS 02</span>
              <h3 className="materials-group-title">
                Engraving Only
                <span className="group-count-badge gold">No Cutting</span>
              </h3>
            </div>
            <span className="materials-group-note">
              Surface engraving, monogramming, and frosted relief etching only (no glass or mirror cutting)
            </span>
          </div>

          <div className="materials-chips-wrap">
            {engravingOnly.map((name, i) => (
              <div key={i} className="material-substrate-chip specialty-chip">
                <div className="substrate-meta">
                  <span className="substrate-name">{name}</span>
                  <span className="substrate-capability engraving-tag">Engraving Only (No Cutting)</span>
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
              Direct factory engineering in Nedumangad, Trivandrum. Fast CAD reviews & itemized estimates.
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
