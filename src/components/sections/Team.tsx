import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

interface ChromaItem {
  image: string;
  title: string;
  subtitle: string;
  borderColor: string;
  gradient: string;
  description: string;
  specialties: string[];
}

const attorneys: ChromaItem[] = [
  {
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop',
    title: 'Николета Йовчева',
    subtitle: 'Адвокат',
    borderColor: '#812c30',
    gradient: 'linear-gradient(160deg, #1a0c0d 0%, #2e1012 60%, #1a0c0d 100%)',
    description: 'Специализира в корпоративно, търговско и семейно право. Повече от 10 години опит в правната защита на физически и юридически лица.',
    specialties: ['Корпоративно право', 'Семейно право', 'Търговско право'],
  },
  {
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop',
    title: 'Албена Ангелова',
    subtitle: 'Адвокат',
    borderColor: '#812c30',
    gradient: 'linear-gradient(160deg, #120c0d 0%, #2a1014 60%, #120c0d 100%)',
    description: 'Специализира в административно, данъчно и трудово право. Опитен правен консултант с фокус върху правата на работниците и служителите.',
    specialties: ['Данъчно право', 'Трудово право', 'Административно право'],
  },
];

// ─── Desktop ChromaGrid ──────────────────────────────────────────────────────

const ChromaGrid = ({ items }: { items: ChromaItem[] }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const setX = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const setY = useRef<any>(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    setX.current = gsap.quickSetter(el, '--x', 'px');
    setY.current = gsap.quickSetter(el, '--y', 'px');
    const { width, height } = el.getBoundingClientRect();
    pos.current = { x: width / 2, y: height / 2 };
    setX.current?.(pos.current.x);
    setY.current?.(pos.current.y);
  }, []);

  const moveTo = (x: number, y: number) => {
    gsap.to(pos.current, {
      x, y, duration: 0.45, ease: 'power3.out',
      onUpdate: () => { setX.current?.(pos.current.x); setY.current?.(pos.current.y); },
      overwrite: true,
    });
  };

  const handleMove = (e: React.PointerEvent) => {
    const r = rootRef.current!.getBoundingClientRect();
    moveTo(e.clientX - r.left, e.clientY - r.top);
    gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true });
  };
  const handleLeave = () => gsap.to(fadeRef.current, { opacity: 1, duration: 0.6, overwrite: true });
  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={rootRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative w-full flex justify-center items-stretch gap-8"
      style={{ '--r': '350px', '--x': '50%', '--y': '50%' } as React.CSSProperties}
    >
      {items.map((c, i) => (
        <motion.article
          key={i}
          onMouseMove={handleCardMove}
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.15 }}
          className="group relative flex flex-col flex-1 max-w-sm rounded-3xl overflow-hidden border-2 transition-all duration-300 cursor-default hover:scale-[1.02]"
          style={{ background: c.gradient, borderColor: `${c.borderColor}50` } as React.CSSProperties}
        >
          {/* Spotlight on hover */}
          <div
            className="absolute inset-0 pointer-events-none z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: 'radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(129,44,48,0.25), transparent 60%)' }}
          />
          {/* Photo */}
          <div className="relative z-10 p-4 shrink-0">
            <img src={c.image} alt={c.title} loading="lazy"
              className="w-full h-72 object-cover object-top rounded-2xl" />
          </div>
          {/* Info — flex-1 so both cards stretch to same bottom */}
          <footer className="relative z-10 flex flex-col flex-1 p-6 text-white">
            <div className="flex items-start justify-between gap-2 mb-3">
              <h3 className="text-xl font-bold leading-tight">{c.title}</h3>
              <span className="shrink-0 text-xs text-[#c9585c] border border-[#812c30]/50 px-2 py-0.5 rounded-full uppercase tracking-wider">
                {c.subtitle}
              </span>
            </div>
            <p className="text-white/65 text-sm leading-relaxed mb-4">{c.description}</p>
            {/* Specialties tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {c.specialties.map((s) => (
                <span key={s} className="text-[10px] text-white/50 border border-white/15 px-2 py-0.5 rounded-full tracking-wide">
                  {s}
                </span>
              ))}
            </div>
            {/* CTA pinned to bottom */}
            <div className="mt-auto pt-4 border-t border-white/10">
              <a
                href="#contacts"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contacts')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="text-xs text-[#c9585c] hover:text-white transition-colors tracking-wider uppercase"
              >
                Свържете се →
              </a>
            </div>
          </footer>
        </motion.article>
      ))}

      {/* ChromaGrid spotlight overlays */}
      <div className="absolute inset-0 pointer-events-none z-30" style={{
        backdropFilter: 'grayscale(0.4) brightness(0.92)',
        background: 'rgba(0,0,0,0.001)',
        maskImage: 'radial-gradient(circle var(--r) at var(--x) var(--y),transparent 0%,transparent 15%,rgba(0,0,0,0.08)30%,rgba(0,0,0,0.20)45%,rgba(0,0,0,0.35)60%,rgba(0,0,0,0.52)75%,rgba(0,0,0,0.70)88%,white 100%)',
        WebkitMaskImage: 'radial-gradient(circle var(--r) at var(--x) var(--y),transparent 0%,transparent 15%,rgba(0,0,0,0.08)30%,rgba(0,0,0,0.20)45%,rgba(0,0,0,0.35)60%,rgba(0,0,0,0.52)75%,rgba(0,0,0,0.70)88%,white 100%)',
      } as React.CSSProperties} />
      <div ref={fadeRef} className="absolute inset-0 pointer-events-none z-40" style={{
        backdropFilter: 'grayscale(0.4) brightness(0.92)',
        background: 'rgba(0,0,0,0.001)',
        maskImage: 'radial-gradient(circle var(--r) at var(--x) var(--y),white 0%,white 15%,rgba(255,255,255,0.88)30%,rgba(255,255,255,0.75)45%,rgba(255,255,255,0.60)60%,rgba(255,255,255,0.42)75%,rgba(255,255,255,0.22)88%,transparent 100%)',
        WebkitMaskImage: 'radial-gradient(circle var(--r) at var(--x) var(--y),white 0%,white 15%,rgba(255,255,255,0.88)30%,rgba(255,255,255,0.75)45%,rgba(255,255,255,0.60)60%,rgba(255,255,255,0.42)75%,rgba(255,255,255,0.22)88%,transparent 100%)',
        opacity: 1,
      } as React.CSSProperties} />
    </div>
  );
};

// ─── Mobile Slider ───────────────────────────────────────────────────────────

const MobileSlider = ({ items }: { items: ChromaItem[] }) => {
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState<'left' | 'right' | null>(null);
  const [animating, setAnimating] = useState(false);
  const touchStartX = useRef(0);

  const go = (next: number, direction: 'left' | 'right') => {
    if (animating) return;
    setDir(direction);
    setAnimating(true);
    setTimeout(() => {
      setCurrent(next);
      setDir(null);
      setAnimating(false);
    }, 320);
  };

  const prev = () => go((current - 1 + items.length) % items.length, 'right');
  const next = () => go((current + 1) % items.length, 'left');

  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { if (diff > 0) next(); else prev(); }
  };

  const c = items[current];

  // slide-out classes based on direction
  const slideOut = dir === 'left'
    ? '-translate-x-12 opacity-0'
    : dir === 'right'
    ? 'translate-x-12 opacity-0'
    : '';

  return (
    <div className="w-full px-4">
      {/* Card */}
      <div
        className="overflow-hidden"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className={`transition-all duration-300 ${slideOut}`}>
          <article
            className="rounded-3xl overflow-hidden border-2 flex flex-col"
            style={{ background: c.gradient, borderColor: `${c.borderColor}50` }}
          >
            <div className="p-4">
              <img src={c.image} alt={c.title} className="w-full h-64 object-cover object-top rounded-2xl" />
            </div>
            <div className="flex flex-col flex-1 p-6 text-white">
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="text-xl font-bold">{c.title}</h3>
                <span className="shrink-0 text-xs text-[#c9585c] border border-[#812c30]/50 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {c.subtitle}
                </span>
              </div>
              <p className="text-white/65 text-sm leading-relaxed mb-4">{c.description}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {c.specialties.map((s) => (
                  <span key={s} className="text-[10px] text-white/50 border border-white/15 px-2 py-0.5 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
              <div className="pt-4 border-t border-white/10">
                <a
                  href="#contacts"
                  onClick={(e) => { e.preventDefault(); document.querySelector('#contacts')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="text-xs text-[#c9585c] tracking-wider uppercase"
                >
                  Свържете се →
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mt-6 px-2">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#812c30] hover:text-[#c9585c] transition-colors"
          aria-label="Previous"
        >
          ←
        </button>

        {/* Dots */}
        <div className="flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i, i > current ? 'left' : 'right')}
              className="h-1 rounded-full transition-all duration-300"
              style={{
                width: i === current ? '2rem' : '0.5rem',
                backgroundColor: i === current ? '#812c30' : 'rgba(255,255,255,0.25)',
              }}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#812c30] hover:text-[#c9585c] transition-colors"
          aria-label="Next"
        >
          →
        </button>
      </div>
    </div>
  );
};

// ─── Section ─────────────────────────────────────────────────────────────────

export default function Team() {
  return (
    <section
      id="team"
      className="py-24 relative"
      style={{ background: 'linear-gradient(135deg, #0d0d0d 0%, #1a0c0d 50%, #0d0d0d 100%)' }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="text-[#812c30] text-xs tracking-[0.4em] uppercase font-semibold mb-3">
            НАЙ ДОБРИТЕ
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-wide uppercase mb-4">
            ЕКИП
          </h2>
          <div className="w-16 h-0.5 bg-[#812c30] mx-auto mb-6" />
          <p className="text-white/50 max-w-md mx-auto text-sm leading-relaxed">
            Кантонала е основана от двама опитни адвокати с дългогодишен опит в правната защита на клиенти от Варна и страната.
          </p>
        </div>

        {/* Desktop — ChromaGrid, equal-height stretch */}
        <div className="hidden md:block">
          <ChromaGrid items={attorneys} />
        </div>

        {/* Mobile — slide carousel with swipe + arrows */}
        <div className="md:hidden">
          <MobileSlider items={attorneys} />
        </div>
      </div>
    </section>
  );
}
