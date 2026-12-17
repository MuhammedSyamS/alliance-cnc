import React, { useRef, useState, useEffect, useCallback } from 'react';

export default function AutoCarousel({
  items = [],
  renderItem,
  speed = 34,
  ariaLabel = 'Showcase Carousel',
  className = '',
  itemClassName = '',
  showArrows = true
}) {
  const trackRef = useRef(null);
  const floatScrollRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isInteractingRef = useRef(false);
  const resumeTimerRef = useRef(null);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScroll: 0,
    didDrag: false
  });

  const [isDragging, setIsDragging] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const repeatCount = items.length <= 5 ? 3 : 2;
  const repeatedItems = [];
  for (let r = 0; r < repeatCount; r++) {
    for (let i = 0; i < items.length; i++) {
      repeatedItems.push({
        item: items[i],
        origIndex: i,
        loopIndex: r,
        key: `${r}-${i}-${items[i]?.id || i}`
      });
    }
  }

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = (e) => setPrefersReducedMotion(e.matches);
    setPrefersReducedMotion(mql.matches);
    if (mql.addEventListener) {
      mql.addEventListener('change', update);
      return () => mql.removeEventListener('change', update);
    }
    mql.addListener(update);
    return () => mql.removeListener(update);
  }, []);

  const getOneSetWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    return track.scrollWidth / repeatCount;
  }, [repeatCount]);

  // Keep native scrollLeft normalized inside [0, oneSetWidth * 2) during manual swipe/drag
  const normalizeScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const oneSet = getOneSetWidth();
    if (oneSet <= 0) return;

    if (track.scrollLeft >= oneSet * 2) {
      track.scrollLeft -= oneSet;
      floatScrollRef.current = track.scrollLeft;
    } else if (track.scrollLeft <= 2 && repeatCount >= 3) {
      track.scrollLeft += oneSet;
      floatScrollRef.current = track.scrollLeft;
    } else {
      floatScrollRef.current = track.scrollLeft;
    }
  }, [getOneSetWidth, repeatCount]);

  // Initialize scroll position at middle set when repeatCount >= 3 so left-scroll also wraps seamlessly
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const oneSet = getOneSetWidth();
    if (oneSet > 0 && repeatCount >= 3) {
      track.scrollLeft = oneSet;
      floatScrollRef.current = oneSet;
    }
  }, [getOneSetWidth, repeatCount, items.length]);

  // Continuous smooth requestAnimationFrame loop
  useEffect(() => {
    if (prefersReducedMotion || items.length === 0) return undefined;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      const track = trackRef.current;
      if (
        track &&
        !isHoveredRef.current &&
        !isInteractingRef.current &&
        !dragStateRef.current.active
      ) {
        const oneSet = track.scrollWidth / repeatCount;
        if (oneSet > 0) {
          floatScrollRef.current += speed * dt;
          if (floatScrollRef.current >= oneSet * (repeatCount - 1)) {
            floatScrollRef.current -= oneSet;
          }
          track.scrollLeft = floatScrollRef.current;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, items.length, repeatCount, speed]);

  // Cleanup resume timer
  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const pauseTemporarily = useCallback((ms = 1400) => {
    isInteractingRef.current = true;
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      const track = trackRef.current;
      if (track) floatScrollRef.current = track.scrollLeft;
      isInteractingRef.current = false;
    }, ms);
  }, []);

  // Mouse Drag Handlers
  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;

    dragStateRef.current = {
      active: true,
      startX: e.pageX,
      startScroll: track.scrollLeft,
      didDrag: false
    };
    setIsDragging(true);
    isInteractingRef.current = true;
  };

  useEffect(() => {
    const handleWindowMouseMove = (e) => {
      if (!dragStateRef.current.active) return;
      const track = trackRef.current;
      if (!track) return;

      const delta = e.pageX - dragStateRef.current.startX;
      if (Math.abs(delta) > 6) {
        dragStateRef.current.didDrag = true;
      }
      track.scrollLeft = dragStateRef.current.startScroll - delta;
      normalizeScroll();
    };

    const handleWindowMouseUp = () => {
      if (!dragStateRef.current.active) return;
      dragStateRef.current.active = false;
      setIsDragging(false);
      pauseTemporarily(600);
      setTimeout(() => {
        dragStateRef.current.didDrag = false;
      }, 40);
    };

    window.addEventListener('mousemove', handleWindowMouseMove);
    window.addEventListener('mouseup', handleWindowMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleWindowMouseUp);
    };
  }, [normalizeScroll, pauseTemporarily]);

  const handleClickCapture = (e) => {
    if (dragStateRef.current.didDrag) {
      e.preventDefault();
      e.stopPropagation();
      dragStateRef.current.didDrag = false;
    }
  };

  // Arrow Navigation
  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    pauseTemporarily(1800);

    const firstCard = track.firstElementChild;
    const stepSize = firstCard ? firstCard.getBoundingClientRect().width + 20 : 340;
    const oneSet = getOneSetWidth();

    if (oneSet > 0) {
      if (direction < 0 && track.scrollLeft < stepSize + 10) {
        track.scrollLeft += oneSet;
      } else if (direction > 0 && track.scrollLeft > oneSet * (repeatCount - 1) - stepSize) {
        track.scrollLeft -= oneSet;
      }
    }

    track.scrollBy({
      left: direction * stepSize,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  };

  if (!items || items.length === 0) return null;

  return (
    <div
      className={`auto-carousel-shell ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        const track = trackRef.current;
        if (track) floatScrollRef.current = track.scrollLeft;
        isHoveredRef.current = false;
      }}
      onFocus={() => {
        isHoveredRef.current = true;
      }}
      onBlur={() => {
        const track = trackRef.current;
        if (track) floatScrollRef.current = track.scrollLeft;
        isHoveredRef.current = false;
      }}
    >
      {showArrows && (
        <div className="auto-carousel-controls" aria-label={`${ariaLabel} controls`}>
          <button
            type="button"
            className="auto-carousel-arrow prev"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous slide"
          >
            <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
          </button>
          <button
            type="button"
            className="auto-carousel-arrow next"
            onClick={() => scrollByCard(1)}
            aria-label="Next slide"
          >
            <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
      )}

      <div
        ref={trackRef}
        className={`auto-carousel-track ${isDragging ? 'is-dragging' : ''}`}
        onMouseDown={handleMouseDown}
        onClickCapture={handleClickCapture}
        onTouchStart={() => pauseTemporarily(2200)}
        onTouchEnd={() => pauseTemporarily(1200)}
        onScroll={normalizeScroll}
      >
        {repeatedItems.map(({ item, origIndex, loopIndex, key }) => (
          <div
            key={key}
            className={`auto-carousel-slide ${itemClassName}`}
            aria-hidden={loopIndex !== (repeatCount >= 3 ? 1 : 0)}
          >
            {renderItem(item, origIndex, { isClone: loopIndex !== (repeatCount >= 3 ? 1 : 0) })}
          </div>
        ))}
      </div>
    </div>
  );
}
