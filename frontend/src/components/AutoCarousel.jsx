import React, { useRef, useState, useEffect, useCallback } from 'react';

export default function AutoCarousel({
  items = [],
  renderItem,
  intervalMs = 2800,
  ariaLabel = 'Showcase Carousel',
  className = '',
  itemClassName = '',
  showArrows = true
}) {
  const shellRef = useRef(null);
  const trackRef = useRef(null);
  const moverRef = useRef(null);
  const snapTimerRef = useRef(null);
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
  const [isOffscreen, setIsOffscreen] = useState(true);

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
    const shell = shellRef.current;
    if (!shell || typeof IntersectionObserver === 'undefined') {
      setIsOffscreen(false);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        setIsOffscreen(!entries[0]?.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(shell);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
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
            }, 720);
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

  // Automatic card-by-card timer when visible & idle
  useEffect(() => {
    if (isOffscreen || isHovered || isDragging || items.length <= 1) {
      return undefined;
    }
    const id = window.setInterval(() => {
      stepBy(1);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isOffscreen, isHovered, isDragging, items.length, intervalMs, stepBy]);

  const jumpToLogicalIndex = (targetIdx) => {
    if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    measureStepWidth();
    setAnimateTransition(true);
    setStepIndex(targetIdx % loopLength);
  };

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

  const finishDrag = () => {
    const d = dragRef.current;
    if (!d.active) return;
    const dx = d.deltaX;
    d.active = false;
    setIsDragging(false);
    setDragOffset(0);
    setAnimateTransition(true);

    if (dx < -42) {
      stepBy(1);
    } else if (dx > 42) {
      stepBy(-1);
    }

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

  const activeLogical = stepIndex % logicalCount;
  const translateX = -(stepIndex * stepWidth) + dragOffset;

  return (
    <div
      ref={shellRef}
      className={`auto-carousel-shell ${isOffscreen ? 'is-offscreen' : ''} ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="auto-carousel-header-bar">
        <div className="auto-carousel-dots" aria-label="Slide indicators">
          {items.map((item, idx) => (
            <button
              key={item?.id || idx}
              type="button"
              className={`auto-carousel-dot ${activeLogical === idx ? 'is-active' : ''}`}
              onClick={() => jumpToLogicalIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={activeLogical === idx ? 'true' : undefined}
            />
          ))}
        </div>

        {showArrows && (
          <div className="auto-carousel-controls" aria-label={`${ariaLabel} controls`}>
            <button
              type="button"
              className="auto-carousel-arrow prev"
              onClick={() => stepBy(-1)}
              aria-label="Previous slide"
            >
              <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
            </button>
            <button
              type="button"
              className="auto-carousel-arrow next"
              onClick={() => stepBy(1)}
              aria-label="Next slide"
            >
              <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
            </button>
          </div>
        )}
      </div>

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
    </div>
  );
}
