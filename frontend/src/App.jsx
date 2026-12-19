import React, { useState, useEffect, lazy, Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustPillars from './components/TrustPillars';
import ServicesGrid from './components/ServicesGrid';
import ClientLogoMarquee from './components/ClientLogoMarquee';
import Portfolio from './components/Portfolio';
import About from './components/About';
import QuoteContact from './components/QuoteContact';
import MaterialsTicker from './components/MaterialsTicker';
import Footer from './components/Footer';

// Code-split modals & dedicated secondary routes to minimize initial bundle size
const ServiceModal = lazy(() => import('./components/ServiceModal'));
const AboutModal = lazy(() => import('./components/AboutModal'));
const CncEdgeModal = lazy(() => import('./components/CncEdgeModal'));

const AboutPage = lazy(() => import('./components/AboutPage'));
const ServicesPage = lazy(() => import('./components/ServicesPage'));
const PortfolioPage = lazy(() => import('./components/PortfolioPage'));
const ClientTestimonialsPage = lazy(() => import('./components/ClientTestimonialsPage'));
const ContactPage = lazy(() => import('./components/ContactPage'));

const PAGE_TITLES = {
  home: 'ALLIANCE | Industrial CNC Cutting, Fiber Laser Machining & Architectural Design',
  about: 'About Us | ALLIANCE CNC & Laser Facility, Nedumangad, Trivandrum',
  services: 'Services & Capabilities | ALLIANCE Industrial CNC Cutting & Engraving',
  work: 'Portfolio & Projects | ALLIANCE CNC Works & Turnkey Spatial Fitouts',
  testimonials: 'Clients & Testimonials | ALLIANCE 20+ Enterprise Partnerships',
  contact: 'Contact & CNC Quote | ALLIANCE Factory Desk, Nedumangad, Trivandrum'
};

function RouteFallback() {
  return (
    <div className="route-loading-fallback" role="status" aria-live="polite">
      <div className="container">Loading section...</div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [activeServiceModal, setActiveServiceModal] = useState(null);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isCncEdgeModalOpen, setIsCncEdgeModalOpen] = useState(false);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage] || PAGE_TITLES.home;
  }, [currentPage]);

  useEffect(() => {
    const handleHash = () => {
      const hash = (window.location.hash || '').toLowerCase();
      if (hash === '#about' || hash === '#about-page') {
        setCurrentPage('about');
      } else if (hash === '#services' || hash === '#services-page') {
        setCurrentPage('services');
      } else if (hash === '#work' || hash === '#portfolio' || hash === '#portfolio-page') {
        setCurrentPage('work');
      } else if (hash === '#testimonials' || hash === '#clients' || hash === '#clients-page') {
        setCurrentPage('testimonials');
      } else if (hash === '#contact' || hash === '#contact-page') {
        setCurrentPage('contact');
      } else {
        setCurrentPage('home');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigateTo = (page, anchor) => {
    if (page === 'home') {
      window.location.hash = anchor || '';
      setCurrentPage('home');
      if (anchor) {
        setTimeout(() => {
          const target = document.querySelector(anchor);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.location.hash = `#${page}`;
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="craft-app-wrapper">
      <a href="#main-content" className="skip-to-content">Skip to main content</a>
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onNavigateToHome={() => navigateTo('home')}
        onNavigateToTestimonials={() => navigateTo('testimonials')}
      />

      {currentPage !== 'home' && (
        <main id="main-content">
          <Suspense fallback={<RouteFallback />}>
            {currentPage === 'about' && (
              <AboutPage
                onBackToHome={() => navigateTo('home', '#about-precision')}
                onNavigateToContact={() => navigateTo('contact')}
              />
            )}

            {currentPage === 'services' && (
              <ServicesPage
                onBackToHome={() => navigateTo('home', '#services-overview')}
                onNavigateToContact={() => navigateTo('contact')}
                onSelectServiceModal={(key) => setActiveServiceModal(key)}
              />
            )}

            {currentPage === 'work' && (
              <PortfolioPage
                onBackToHome={() => navigateTo('home', '#our-work')}
                onNavigateToContact={() => navigateTo('contact')}
              />
            )}

            {currentPage === 'testimonials' && (
              <ClientTestimonialsPage
                onBackToHome={() => navigateTo('home', '#testimonials')}
              />
            )}

            {currentPage === 'contact' && (
              <ContactPage
                onBackToHome={() => navigateTo('home', '#contact')}
              />
            )}
          </Suspense>
        </main>
      )}

      {currentPage === 'home' && (
        <main id="main-content">
          <Hero onNavigate={navigateTo} />

          <ClientLogoMarquee
            onNavigateToTestimonials={() => navigateTo('testimonials')}
          />

          <About
            onNavigate={navigateTo}
            onOpenAboutDetails={() => setIsAboutModalOpen(true)}
            onNavigateToAbout={() => navigateTo('about')}
          />

          <TrustPillars />

          <ServicesGrid
            onSelectService={(key) => setActiveServiceModal(key)}
            onNavigateToServices={() => navigateTo('services')}
          />

          <Portfolio
            onNavigateToPortfolio={() => navigateTo('work')}
          />

          <MaterialsTicker
            summaryOnly
            onNavigateToServices={() => navigateTo('services')}
          />

          <QuoteContact
            onNavigateToContact={() => navigateTo('contact')}
          />
        </main>
      )}

      <Footer
        onNavigate={navigateTo}
        onNavigateToTestimonials={() => navigateTo('testimonials')}
      />

      <Suspense fallback={null}>
        {isAboutModalOpen && (
          <AboutModal
            isOpen={isAboutModalOpen}
            onClose={() => setIsAboutModalOpen(false)}
          />
        )}
        {isCncEdgeModalOpen && (
          <CncEdgeModal
            isOpen={isCncEdgeModalOpen}
            onClose={() => setIsCncEdgeModalOpen(false)}
          />
        )}
        {activeServiceModal && (
          <ServiceModal
            serviceKey={activeServiceModal}
            onClose={() => setActiveServiceModal(null)}
            onRequestQuote={() => navigateTo('contact')}
          />
        )}
      </Suspense>
    </div>
  );
}
