import React, { useRef, useState, useEffect, useCallback } from 'react';
import useIsMobile from '../utils/useIsMobile';

export default function AutoCarousel({
  items = [],
  renderItem,
  intervalMs = 2800,
  ariaLabel = 'Showcase Carousel',
  className = '',
  itemClassName = '',
  showArrows = true,
  respectReducedMotion = true
}) {
  const isMobile = useIsMobile(767);
  const shellRef = useRef(null);
  const trackRef = useRef(null);
  const moverRef = useRef(null);
  const snapTimerRef = useRef(null);
  const resumeTimerRef = useRef(null);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    deltaX: 0,
    lockedAxis: null,
    didDrag: false
  });

  // Ensure enough items so 2+ cards stay visible smoothly on wide viewports when wrapping
  const baseHalf = items.length <= 4 ? [...items, ...items] : items;
  const fullLoop = [...baseHalf, ...baseHalf];
  const logicalCount = items.length || 1;
  const loopLength = baseHalf.length || 1;

  const [stepWidth, setStepWidth] = useState(360);
  const [stepIndex, setStepIndex] = useState(0);
  const [animateTransition, setAnimateTransition] = useState(true);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInteractionPaused, setIsInteractionPaused] = useState(false);
  const [isOffscreen, setIsOffscreen] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const pauseBrieflyAfterInteraction = useCallback(() => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsInteractionPaused(true);
    resumeTimerRef.current = setTimeout(() => {
      setIsInteractionPaused(false);
    }, 3800);
  }, []);

  const measureStepWidth = useCallback(() => {
    const mover = moverRef.current;
    if (!mover || mover.children.length === 0) return;
    const first = mover.children[0];
    const second = mover.children[1];
    let nextWidth = 0;
    if (first && second) {
      nextWidth = second.offsetLeft - first.offsetLeft;
    } else if (first) {
      nextWidth = first.getBoundingClientRect().width + 16;
    }
    if (nextWidth > 40) {
      setStepWidth((prev) => (Math.abs(prev - nextWidth) > 0.5 ? nextWidth : prev));
    }
  }, []);

  useEffect(() => {
    measureStepWidth();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measureStepWidth, { passive: true });
      return () => window.removeEventListener('resize', measureStepWidth);
    }
    const ro = new ResizeObserver(() => measureStepWidth());
    ro.observe(track);
    return () => ro.disconnect();
  }, [measureStepWidth, items.length]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    setPrefersReducedMotion(mql.matches);
    if (mql.addEventListener) {
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    }
    mql.addListener(onChange);
    return () => mql.removeListener(onChange);
  }, []);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return undefined;

    const updateVisibility = () => {
      const rect = shell.getBoundingClientRect();
      const vh = Math.max(window.innerHeight || 0, document.documentElement.clientHeight || 0, 800);
      const visible = rect.height > 0 && rect.bottom >= -200 && rect.top <= vh + 200;
      setIsOffscreen(!visible);
      if (visible) {
        setHasEntered(true);
        measureStepWidth();
      }
    };

    updateVisibility();

    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateVisibility();
      });
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    let io;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        () => {
          updateVisibility();
        },
        { rootMargin: '200px 0px' }
      );
      io.observe(shell);
    }

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (io) io.disconnect();
    };
  }, [measureStepWidth]);

  useEffect(() => {
    setStepIndex(0);
  }, [items.length]);

  useEffect(() => {
    return () => {
      if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const stepBy = useCallback(
    (delta) => {
      measureStepWidth();
      if (snapTimerRef.current) clearTimeout(snapTimerRef.current);

      if (delta > 0) {
        setAnimateTransition(true);
        setStepIndex((prev) => {
          const next = prev + 1;
          if (next >= loopLength) {
            snapTimerRef.current = setTimeout(() => {
              setAnimateTransition(false);
              setStepIndex(0);
              requestAnimationFrame(() => {
                requestAnimationFrame(() => setAnimateTransition(true));
              });
            }, 570);
            return loopLength;
          }
          return next;
        });
      } else {
        setStepIndex((prev) => {
          if (prev <= 0) {
            setAnimateTransition(false);
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                setAnimateTransition(true);
                setStepIndex(loopLength - 1);
              });
            });
            return loopLength;
          }
          setAnimateTransition(true);
          return prev - 1;
        });
      }
    },
    [loopLength, measureStepWidth]
  );

  // Automatic card-by-card right-to-left timer when visible, idle, and motion is allowed
  useEffect(() => {
    if (
      (respectReducedMotion && prefersReducedMotion) ||
      isOffscreen ||
      isHovered ||
      isFocused ||
      isDragging ||
      isInteractionPaused ||
      items.length <= 1
    ) {
      return undefined;
    }
    const id = window.setInterval(() => {
      stepBy(1);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [respectReducedMotion, prefersReducedMotion, isOffscreen, isHovered, isFocused, isDragging, isInteractionPaused, items.length, intervalMs, stepBy]);

  // Pointer & touch swipe handlers (one-by-one snap on release)
  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    measureStepWidth();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      deltaX: 0,
      lockedAxis: null,
      didDrag: false
    };
    setAnimateTransition(false);
    setIsDragging(true);
  };

  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (!d.active) return;

    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;

    if (!d.lockedAxis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      d.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      if (d.lockedAxis === 'x') {
        try {
          e.currentTarget.setPointerCapture?.(e.pointerId);
        } catch {}
      }
    }

    if (d.lockedAxis === 'y') {
      d.active = false;
      setIsDragging(false);
      setAnimateTransition(true);
      setDragOffset(0);
      return;
    }

    if (Math.abs(dx) > 6) {
      d.didDrag = true;
    }
    d.deltaX = dx;
    setDragOffset(dx);
  };

  const finishDrag = (e) => {
    const d = dragRef.current;
    if (!d.active) return;
    try {
      if (e?.pointerId !== undefined && e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {}
    const dx = d.deltaX;
    d.active = false;
    setIsDragging(false);
    setDragOffset(0);
    setAnimateTransition(true);

    if (dx < -30) {
      stepBy(1);
    } else if (dx > 30) {
      stepBy(-1);
    }
    pauseBrieflyAfterInteraction();

    setTimeout(() => {
      d.didDrag = false;
    }, 50);
  };

  const handleClickCapture = (e) => {
    if (dragRef.current.didDrag) {
      e.preventDefault();
      e.stopPropagation();
      dragRef.current.didDrag = false;
    }
  };

  if (!items || items.length === 0) return null;

  const translateX = -(stepIndex * stepWidth) + dragOffset;
  const displayArrows = showArrows && !isMobile && items.length > 1;

  return (
    <div
      ref={shellRef}
      className={`auto-carousel-shell ${isOffscreen ? 'is-offscreen' : ''} ${hasEntered ? 'has-entered' : ''} ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsFocused(false);
        }
      }}
    >
      {displayArrows && (
        <button
          type="button"
          className="auto-carousel-arrow prev"
          onClick={() => {
            stepBy(-1);
            pauseBrieflyAfterInteraction();
          }}
          aria-label="Previous slide"
        >
          <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
        </button>
      )}

      <div
        ref={trackRef}
        className={`auto-carousel-track ${isDragging ? 'is-dragging' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onClickCapture={handleClickCapture}
      >
        <div
          ref={moverRef}
          className={`auto-carousel-mover ${animateTransition ? 'is-animated' : ''}`}
          style={{ transform: `translate3d(${translateX}px, 0, 0)` }}
        >
          {fullLoop.map((item, idx) => {
            const isClone = idx >= loopLength;
            const isFocused = idx === stepIndex;
            return (
              <div
                key={`${idx}-${item?.id || idx}`}
                className={`auto-carousel-slide ${itemClassName} ${isFocused ? 'is-focused-slide' : ''}`}
                aria-hidden={isClone}
              >
                {renderItem(item, idx % logicalCount, { isClone, isFocused })}
              </div>
            );
          })}
        </div>
      </div>

      {displayArrows && (
        <button
          type="button"
          className="auto-carousel-arrow next"
          onClick={() => {
            stepBy(1);
            pauseBrieflyAfterInteraction();
          }}
          aria-label="Next slide"
        >
          <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </button>
      )}
    </div>
  );
}
