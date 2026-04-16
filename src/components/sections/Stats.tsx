import { useInView, useMotionValue, useSpring } from 'motion/react';
import { useCallback, useEffect, useRef } from 'react';

function CountUp({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 2,
  className = '',
  separator = '',
}: {
  to: number;
  from?: number;
  direction?: 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
  separator?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(direction === 'down' ? to : from);
  const damping = 20 + 40 * (1 / duration);
  const stiffness = 100 * (1 / duration);
  const springValue = useSpring(motionValue, { damping, stiffness });
  const isInView = useInView(ref, { once: true, margin: '0px' });

  const getDecimalPlaces = (num: number) => {
    const str = num.toString();
    if (str.includes('.')) {
      const decimals = str.split('.')[1];
      if (parseInt(decimals) !== 0) return decimals.length;
    }
    return 0;
  };

  const maxDecimals = Math.max(getDecimalPlaces(from), getDecimalPlaces(to));

  const formatValue = useCallback((latest: number) => {
    const options = {
      useGrouping: !!separator,
      minimumFractionDigits: maxDecimals > 0 ? maxDecimals : 0,
      maximumFractionDigits: maxDecimals > 0 ? maxDecimals : 0,
    };
    const formattedNumber = Intl.NumberFormat('en-US', options).format(latest);
    return separator ? formattedNumber.replace(/,/g, separator) : formattedNumber;
  }, [maxDecimals, separator]);

  useEffect(() => {
    if (ref.current) ref.current.textContent = formatValue(direction === 'down' ? to : from);
  }, [from, to, direction, formatValue]);

  useEffect(() => {
    if (isInView) {
      const timeoutId = setTimeout(() => {
        motionValue.set(direction === 'down' ? from : to);
      }, delay * 1000);
      return () => clearTimeout(timeoutId);
    }
  }, [isInView, motionValue, direction, from, to, delay]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) ref.current.textContent = formatValue(latest);
    });
    return () => unsubscribe();
  }, [springValue, formatValue]);

  return <span className={className} ref={ref} />;
}

const stats = [
  { value: 2220, label: 'РЕШЕНИ СЛУЧАИ', suffix: '+', icon: '⚖️', desc: 'успешно приключили дела' },
  { value: 2, label: 'ПРОФЕСИОНАЛИСТИ', suffix: '', icon: '👩‍⚖️', desc: 'опитни адвокати' },
  { value: 1, label: 'ОФИС', suffix: '', icon: '🏛️', desc: 'ул. Неофит Бозвели 13, Варна' },
];

export default function Stats() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a0c0d 0%, #2e1012 50%, #1a0c0d 100%)',
        backgroundImage: `linear-gradient(135deg, #1a0c0d 0%, #2e1012 50%, #1a0c0d 100%), url("https://images.unsplash.com/photo-1568992688065-536aad8a12f6?q=80&w=2070&auto=format&fit=crop")`,
        backgroundBlendMode: 'multiply',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Decorative overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/30 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="w-16 h-0.5 bg-[#812c30] mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-widest uppercase">
            НА КРАТКО ЗА Y&A
          </h2>
          <div className="w-16 h-0.5 bg-[#812c30] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="relative inline-block mb-6">
                <div className="w-20 h-20 rounded-full border-2 border-[#812c30]/40 flex items-center justify-center text-3xl mx-auto group-hover:border-[#812c30] transition-colors duration-300">
                  {stat.icon}
                </div>
                <div className="absolute inset-0 rounded-full bg-[#812c30]/5 group-hover:bg-[#812c30]/10 transition-colors duration-300" />
              </div>
              <div className="text-5xl md:text-6xl font-bold text-white mb-2 flex items-baseline justify-center gap-1">
                <CountUp
                  from={0}
                  to={stat.value}
                  duration={2.5}
                  delay={i * 0.2}
                  separator=","
                  className="tabular-nums"
                />
                <span className="text-[#812c30]">{stat.suffix}</span>
              </div>
              <div className="text-[#812c30] font-bold tracking-[0.2em] uppercase text-sm mb-2">
                {stat.label}
              </div>
              <div className="text-white/50 text-sm">{stat.desc}</div>
            </div>
          ))}
        </div>

        {/* About text block */}
        <div className="mt-20 max-w-3xl mx-auto text-center">
          <blockquote className="text-xl md:text-2xl text-white/80 italic leading-relaxed border-l-4 border-[#812c30] pl-6 text-left">
            "Адвокатска кантора Йовчева и Ангелова предлага пълно правно обслужване — от консултации до представителство пред съд. Нашият екип вярва в силата на закона и отстоява правата на своите клиенти с компетентност и всеотдайност."
          </blockquote>
          <div className="mt-6 text-[#812c30] text-sm tracking-widest uppercase font-semibold">
            — Yovcheva & Angelova Law Firm
          </div>
        </div>
      </div>
    </section>
  );
}
