import React, { useRef, useState, useEffect, useCallback } from 'react';

export default function AutoCarousel({
  items = [],
  renderItem,
  speed = 32,
  ariaLabel = 'Showcase Carousel',
  className = '',
  itemClassName = '',
  showArrows = true
}) {
  const shellRef = useRef(null);
  const trackRef = useRef(null);
  const resumeTimerRef = useRef(null);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScroll: 0,
    didDrag: false
  });

  const [isManual, setIsManual] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isOffscreen, setIsOffscreen] = useState(false);

  // Repeat base items enough times per half so 50% width always exceeds ultra-wide screens (1920px+)
  const baseHalf = items.length <= 4 ? [...items, ...items] : items;
  const fullLoop = [...baseHalf, ...baseHalf];
  const durationSeconds = Math.max(18, Math.round((baseHalf.length * 420) / Math.max(speed, 16)));

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell || typeof IntersectionObserver === 'undefined') return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsOffscreen(!entry?.isIntersecting);
      },
      { rootMargin: '150px 0px' }
    );
    io.observe(shell);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const enterManualMode = useCallback(() => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsManual(true);
  }, []);

  const scheduleAutoResume = useCallback((ms = 3200) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      if (trackRef.current) {
        trackRef.current.scrollLeft = 0;
      }
      setIsManual(false);
    }, ms);
  }, []);

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;

    enterManualMode();
    dragStateRef.current = {
      active: true,
      startX: e.pageX,
      startScroll: track.scrollLeft,
      didDrag: false
    };
    setIsDragging(true);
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
    };

    const handleWindowMouseUp = () => {
      if (!dragStateRef.current.active) return;
      dragStateRef.current.active = false;
      setIsDragging(false);
      scheduleAutoResume(2800);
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
  }, [scheduleAutoResume]);

  const handleClickCapture = (e) => {
    if (dragStateRef.current.didDrag) {
      e.preventDefault();
      e.stopPropagation();
      dragStateRef.current.didDrag = false;
    }
  };

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    enterManualMode();

    requestAnimationFrame(() => {
      const mover = track.firstElementChild;
      const firstCard = mover && mover.firstElementChild;
      const stepSize = firstCard ? firstCard.getBoundingClientRect().width + 20 : 340;
      const maxScroll = track.scrollWidth - track.clientWidth;

      if (direction < 0 && track.scrollLeft <= 12) {
        track.scrollTo({ left: maxScroll * 0.5, behavior: 'smooth' });
      } else if (direction > 0 && track.scrollLeft >= maxScroll - 12) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: direction * stepSize, behavior: 'smooth' });
      }
      scheduleAutoResume(3600);
    });
  };

  if (!items || items.length === 0) return null;

  return (
    <div
      ref={shellRef}
      className={`auto-carousel-shell ${isManual ? 'is-manual' : ''} ${isOffscreen ? 'is-offscreen' : ''} ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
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
        onTouchStart={enterManualMode}
        onTouchEnd={() => scheduleAutoResume(3200)}
      >
        <div
          className="auto-carousel-mover"
          style={{ '--carousel-duration': `${durationSeconds}s` }}
        >
          {fullLoop.map((item, idx) => {
            const isClone = idx >= baseHalf.length;
            return (
              <div
                key={`${idx}-${item?.id || idx}`}
                className={`auto-carousel-slide ${itemClassName}`}
                aria-hidden={isClone}
              >
                {renderItem(item, idx % items.length, { isClone })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
