import React, { useState, useEffect, useRef } from 'react';
import { getResponsiveSrcSet } from '../utils/responsiveImage';

const MOBILE_VIDEO_QUERY = '(max-width: 1024px) and (orientation: portrait), (max-width: 520px)';
const LANDSCAPE_VIDEO_SRC = '/assets/video/Alliance-video.mp4?v=2';
const MOBILE_VIDEO_SRC = '/assets/video/Alliance-video-mobile.mp4?v=2';
const HERO_POSTER_URL = '/images/craft/hero_laser_sparks.webp';

export default function Hero({ onNavigate }) {
  const [isScrolledDown, setIsScrolledDown] = useState(false);
  const [enableVideo, setEnableVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [isMobileVideo, setIsMobileVideo] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(MOBILE_VIDEO_QUERY).matches;
  });
  const videoRef = useRef(null);
  const videoSrc = isMobileVideo ? MOBILE_VIDEO_SRC : LANDSCAPE_VIDEO_SRC;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    const mql = window.matchMedia(MOBILE_VIDEO_QUERY);
    const updateVideoSource = (e) => {
      setIsMobileVideo(e.matches);
      setVideoReady(false);
    };

    setIsMobileVideo(mql.matches);
    if (mql.addEventListener) {
      mql.addEventListener('change', updateVideoSource);
      return () => mql.removeEventListener('change', updateVideoSource);
    }
    mql.addListener(updateVideoSource);
    return () => mql.removeListener(updateVideoSource);
  }, []);

  // Defer video mount briefly past first paint so WebP poster paints LCP immediately, then start playback
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const timerId = window.setTimeout(() => {
      setEnableVideo(true);
    }, 150);

    return () => {
      window.clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!enableVideo || !vid) return;
    vid.muted = true;
    vid.defaultMuted = true;
    if (window.scrollY <= 40) {
      vid.play().catch(() => {});
    }
  }, [enableVideo, videoSrc]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 40;
      setIsScrolledDown(scrolled);
      if (videoRef.current) {
        if (scrolled) {
          if (!videoRef.current.paused) {
            videoRef.current.pause();
          }
        } else if (enableVideo && videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    if (window.scrollY > 40) setIsScrolledDown(true);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMobileVideo, enableVideo]);

  const baselineSpecs = [
    { tag: 'PRIORITY CAPABILITY', detail: 'CNC Cutting (Primary Priority)' },
    { tag: 'CUTTING & ENGRAVING', detail: 'Wood • Acrylic • ACP • MDF • Plywood • WPC • Metal' },
    { tag: 'ENGRAVING ONLY', detail: 'Mirror & Glass (No Glass Cutting)' },
    { tag: 'FACILITY', detail: 'Nedumangad, Trivandrum (Factory Direct)' }
  ];

  return (
    <section className="minimal-hero" id="hero">
      {/* Cinematic Machine & Craft Backdrop (Instant WebP Poster + Deferred Video ONLY on 1st screen) */}
      <div className={`minimal-hero-bg ${isScrolledDown ? 'is-scrolled-hidden' : ''}`}>
        <img
          src={HERO_POSTER_URL}
          srcSet={getResponsiveSrcSet(HERO_POSTER_URL)}
          sizes="100vw"
          width="1280"
          height="714"
          fetchPriority="high"
          decoding="async"
          alt=""
          aria-hidden="true"
          className={`minimal-hero-video minimal-hero-poster ${videoReady ? 'is-hidden' : ''}`}
        />
        {enableVideo && (
          <video
            key={videoSrc}
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedData={(e) => {
              setVideoReady(true);
              if (window.scrollY <= 40) e.currentTarget.play().catch(() => {});
            }}
            onCanPlay={(e) => {
              setVideoReady(true);
              if (window.scrollY <= 40) e.currentTarget.play().catch(() => {});
            }}
            onPlaying={() => setVideoReady(true)}
            className={`minimal-hero-video minimal-hero-video-stream ${videoReady ? 'is-ready' : ''}`}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        )}
      </div>

      <div className="container minimal-hero-container">
        {/* Main Editorial Content */}
        <div className="minimal-hero-body">
          <h1 className="minimal-hero-title">
            Industrial CNC Cutting &amp; <br />
            <span className="minimal-hero-accent">Precision Engraving</span>
          </h1>

          <p className="minimal-hero-lead">
            <span className="hero-lead-desktop">
              Priority heavy-duty CNC cutting and high-accuracy engraving across Wood, Acrylic, ACP, MDF, Plywood, WPC, PVC, Gypsum board, Stainless Steel, Metal, GI sheet, Foam board, and Forex sheet, plus engraving only on Mirror and Glass (no glass cutting). Manufactured factory direct in Nedumangad, Trivandrum.
            </span>
            <span className="hero-lead-mobile">
              Priority CNC cutting &amp; engraving across Wood, Acrylic, ACP, Metal, WPC &amp; GI sheet, plus Mirror &amp; Glass engraving only (no cutting). Nedumangad, Trivandrum.
            </span>
          </p>

          <div className="minimal-hero-cta-group">
            <a
              href="#work"
              className="minimal-hero-btn-solid"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('work');
                }
              }}
            >
              <span>Explore CNC Works</span>
              <span className="cta-arrow" aria-hidden="true">→</span>
            </a>
            <a
              href="#contact"
              className="minimal-hero-btn-ghost"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('contact');
                }
              }}
            >
              <span>Request CNC Quote</span>
              <span className="cta-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Quiet Minimalist Editorial Baseline (Auto-scrolling carousel on mobile) */}
        <div className="minimal-hero-baseline-wrapper">
          <div className="minimal-hero-baseline">
            <div className="baseline-track">
              {baselineSpecs.map((spec, i) => (
                <React.Fragment key={`orig-${i}`}>
                  <div className="baseline-cell">
                    <span className="baseline-tag">{spec.tag}</span>
                    <span className="baseline-detail">{spec.detail}</span>
                  </div>
                  <div className="baseline-divider"></div>
                </React.Fragment>
              ))}
            </div>

            <div className="baseline-track baseline-track-clone" aria-hidden="true">
              {baselineSpecs.map((spec, i) => (
                <React.Fragment key={`clone-${i}`}>
                  <div className="baseline-cell">
                    <span className="baseline-tag">{spec.tag}</span>
                    <span className="baseline-detail">{spec.detail}</span>
                  </div>
                  <div className="baseline-divider"></div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
