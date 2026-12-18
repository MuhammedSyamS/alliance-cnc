import React from 'react';
import AutoCarousel from './AutoCarousel';
import useIsMobile from '../utils/useIsMobile';

export default function TrustPillars() {
  const isMobile = useIsMobile(767);
  const pillars = [
    {
      id: 'cnc-cutting',
      title: 'Industrial CNC Cutting',
      desc: 'Heavy duty CNC sheet cutting, routing & precision sizing'
    },
    {
      id: 'cutting-engraving',
      title: 'Cutting & Engraving',
      desc: 'Wood, Acrylic, ACP, MDF, Plywood, WPC, PVC, Metal, GI, Foam & Mirror'
    },
    {
      id: 'engraving-only',
      title: 'Engraving Only',
      desc: 'Precision surface engraving only for Glass (no glass cutting)'
    },
    {
      id: 'turnkey-design',
      title: 'Turnkey Architectural Design',
      desc: 'CAD drafting, bespoke interior fitouts & site assembly'
    }
  ];

  const renderCard = (item) => (
    <div key={item.id} className="trust-pillar-card carousel-card-fill">
      <div className="pillar-text">
        <h4 className="pillar-title">{item.title}</h4>
        <p className="pillar-desc">{item.desc}</p>
      </div>
    </div>
  );

  return (
    <section className="trust-pillars-section" aria-label="Key Capabilities and Guarantees">
      <div className="container">
        {isMobile ? (
          <AutoCarousel
            items={pillars}
            intervalMs={1750}
            showArrows={false}
            ariaLabel="Key Capabilities Carousel"
            itemClassName="carousel-slide-service"
            renderItem={(item) => renderCard(item)}
          />
        ) : (
          <div className="trust-pillars-grid">
            {pillars.map((item) => renderCard(item))}
          </div>
        )}
      </div>
    </section>
  );
}
