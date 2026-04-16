import { useRef, useEffect } from 'react';

export interface PerspectiveMarqueeProps {
  items: string[];
  /** px per second */
  speed?: number;
  rotateY?: number;
  rotateX?: number;
  perspective?: number;
  color?: string;
  fontSize?: number;
  fontWeight?: number;
  background?: string;
  fadeColor?: string;
  className?: string;
}

export function PerspectiveMarquee({
  items,
  speed = 60,
  rotateY = -28,
  rotateX = 8,
  perspective = 1200,
  color = '#fafafa',
  fontSize = 28,
  fontWeight = 700,
  background = '#0d0d0d',
  fadeColor = '#0d0d0d',
  className = '',
}: PerspectiveMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | undefined>(undefined);

  // Replicate items 3× so the loop is seamless
  const rendered = [...items, ...items, ...items];
  const itemGap = fontSize * 2.5;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // measure a single "cycle" width (1× items)
    const cycle = (track.scrollWidth / 3);

    const tick = (ts: number) => {
      if (lastTimeRef.current === null) lastTimeRef.current = ts;
      const dt = (ts - lastTimeRef.current) / 1000;
      lastTimeRef.current = ts;

      offsetRef.current = (offsetRef.current + speed * dt) % cycle;
      track.style.transform = `translateX(-${offsetRef.current}px)`;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [speed]);

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: `${perspective}px`,
      }}
    >
      {/* 3-D tilt wrapper */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Scrolling track */}
        <div
          ref={trackRef}
          style={{
            display: 'flex',
            whiteSpace: 'nowrap',
            willChange: 'transform',
          }}
        >
          {rendered.map((item, i) => (
            <span
              key={i}
              style={{
                display: 'inline-block',
                fontFamily: 'Georgia, "Times New Roman", serif',
                fontSize,
                fontWeight,
                color,
                letterSpacing: '-0.01em',
                paddingRight: itemGap,
                opacity: 0.85,
              }}
            >
              {item}
              <span style={{ color: '#812c30', paddingLeft: itemGap * 0.4, opacity: 0.6 }}>◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* Left/right edge fade */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `linear-gradient(90deg, ${fadeColor} 0%, transparent 18%, transparent 82%, ${fadeColor} 100%)`,
      }} />
      {/* Top/bottom edge fade */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `linear-gradient(180deg, ${fadeColor} 0%, transparent 30%, transparent 70%, ${fadeColor} 100%)`,
      }} />
    </div>
  );
}
