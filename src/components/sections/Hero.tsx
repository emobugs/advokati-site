import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const contentVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.35 } },
};
const EASE = [0.22, 1, 0.36, 1] as const;
const itemVariants = {
  hidden: { y: 28, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.75, ease: EASE } },
};

const slides = [
  {
    bg: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop',
    tag: 'ТРУДОВО • СЕМЕЙНО • ВЕЩНО ПРАВО',
    heading: 'НИЕ ВЯРВАМЕ В ЗАКОНА',
    sub: 'Yovcheva & Angelova Law Firm — Варна',
  },
  {
    bg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop',
    tag: 'КОРПОРАТИВНО • ДАНЪЧНО • АДМИНИСТРАТИВНО',
    heading: 'ВАШИЯТ ПРАВЕН ПАРТНЬОР',
    sub: 'Над 2220 успешно решени случая',
  },
  {
    bg: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=2070&auto=format&fit=crop',
    tag: 'НАСЛЕДСТВЕНО • ОБЛИГАЦИОННО • ТЪРГОВСКО',
    heading: 'ОПИТ. ДОВЕРИЕ. РЕЗУЛТАТИ.',
    sub: 'Правна защита за физически и юридически лица',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const startInterval = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 5500);
  };

  useEffect(() => {
    startInterval();
    return () => clearInterval(intervalRef.current);
  }, []);

  const goTo = (idx: number) => {
    setCurrent(idx);
    startInterval();
  };

  const slide = slides[current];

  return (
    <section id="home" className="relative w-full h-[92vh] min-h-140 overflow-hidden">
      {/* Background slides */}
      {slides.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-6000"
            style={{
              backgroundImage: `url(${s.bg})`,
              transform: i === current ? 'scale(1)' : 'scale(1.06)',
            }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/65 via-black/40 to-black/75" />
        </div>
      ))}

      {/* Single content layer — animated on mount */}
      <motion.div
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
        variants={contentVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          variants={itemVariants}
          className="inline-block border border-[#812c30] text-[#c9585c] text-xs tracking-[0.3em] uppercase px-4 py-1 mb-6"
        >
          {slide.tag}
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-wider uppercase mb-6 leading-tight max-w-4xl"
        >
          {slide.heading}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-white/80 tracking-widest uppercase mb-10"
        >
          {slide.sub}
        </motion.p>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
          <a
            href="#contacts"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contacts')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="px-8 py-3 bg-[#812c30] text-white font-bold tracking-widest uppercase text-sm hover:bg-[#9e3539] transition-colors duration-300"
          >
            ПИШЕТЕ НИ
          </a>
          <a
            href="#services"
            onClick={(e) => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="px-8 py-3 border-2 border-white text-white font-bold tracking-widest uppercase text-sm hover:bg-white hover:text-[#1a1a1a] transition-colors duration-300"
          >
            НАШИТЕ УСЛУГИ
          </a>
        </motion.div>
      </motion.div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="h-0.5 transition-all duration-300"
            style={{
              width: i === current ? '3rem' : '2rem',
              backgroundColor: i === current ? '#812c30' : 'rgba(255,255,255,0.4)',
            }}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 right-8 z-20 hidden md:flex flex-col items-center gap-2 text-white/50">
        <div className="w-px h-12 bg-white/30 relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-4 bg-[#812c30] animate-bounce" />
        </div>
        <span className="text-xs tracking-widest uppercase rotate-90 origin-center mt-4">Scroll</span>
      </div>
    </section>
  );
}
