import React from 'react';

export default function TrustPillars() {
  const pillars = [
    {
      title: 'Industrial CNC Cutting',
      desc: 'Heavy duty CNC sheet cutting, routing & precision sizing'
    },
    {
      title: 'Cutting & Engraving',
      desc: 'Wood, Acrylic, ACP, MDF, Plywood, WPC, PVC, Metal, GI, Foam & Mirror'
    },
    {
      title: 'Engraving Only',
      desc: 'Precision surface engraving only for Glass (no glass cutting)'
    },
    {
      title: 'Turnkey Architectural Design',
      desc: 'CAD drafting, bespoke interior fitouts & site assembly'
    }
  ];

  return (
    <section className="trust-pillars-section" aria-label="Key Capabilities and Guarantees">
      <div className="container">
        <div className="trust-pillars-grid">
          {pillars.map((item, idx) => (
            <div key={idx} className="trust-pillar-card">
              <div className="pillar-text">
                <h4 className="pillar-title">{item.title}</h4>
                <p className="pillar-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
