import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PerspectiveMarquee } from '@/components/ui/perspective-marquee';

const IMG_PADDING = 12;

const StickyImage = ({ imgUrl }: { imgUrl: string }) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['end end', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <motion.div
      style={{
        backgroundImage: `url(${imgUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: `calc(100vh - ${IMG_PADDING * 2}px)`,
        top: IMG_PADDING,
        scale,
      }}
      ref={targetRef}
      className="sticky z-0 overflow-hidden rounded-3xl"
    >
      <motion.div className="absolute inset-0 bg-neutral-950/60" style={{ opacity }} />
    </motion.div>
  );
};

const OverlayCopy = ({ subheading, heading }: { subheading: string; heading: string }) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [250, -250]);
  const opacity = useTransform(scrollYProgress, [0.25, 0.5, 0.75], [0, 1, 0]);

  return (
    <motion.div
      style={{ y, opacity }}
      ref={targetRef}
      className="absolute left-0 top-0 flex h-screen w-full flex-col items-center justify-center text-white"
    >
      <p className="mb-2 text-center text-lg md:mb-4 md:text-2xl text-[#812c30] tracking-widest uppercase font-semibold">
        {subheading}
      </p>
      <p className="text-center text-4xl md:text-6xl font-bold uppercase tracking-wider">{heading}</p>
    </motion.div>
  );
};

const TextParallaxContent = ({
  imgUrl,
  subheading,
  heading,
  children,
}: {
  imgUrl: string;
  subheading: string;
  heading: string;
  children: React.ReactNode;
}) => (
  <div style={{ paddingLeft: IMG_PADDING, paddingRight: IMG_PADDING }}>
    <div className="relative h-[150vh]">
      <StickyImage imgUrl={imgUrl} />
      <OverlayCopy heading={heading} subheading={subheading} />
    </div>
    {children}
  </div>
);

const partners = [
  'Варненски окръжен съд',
  'Районен съд — Варна',
  'Апелативен съд — Варна',
  'Агенция по вписванията',
  'Национална агенция за приходите',
  'Агенция по заетостта',
  'Камара на адвокатите — Варна',
];

const SectionContent = ({
  heading,
  text,
  cta,
}: {
  heading: string;
  text: string;
  cta: string;
}) => (
  <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 pb-24 pt-12 md:grid-cols-12">
    <h2 className="col-span-1 text-2xl font-bold md:col-span-4 text-[#1a1a1a] uppercase tracking-wider">
      {heading}
    </h2>
    <div className="col-span-1 md:col-span-8">
      <p className="mb-6 text-lg text-gray-600 leading-relaxed">{text}</p>
      <a
        href="#contacts"
        onClick={(e) => { e.preventDefault(); document.querySelector('#contacts')?.scrollIntoView({ behavior: 'smooth' }); }}
        className="inline-flex items-center gap-2 px-8 py-3 bg-[#1a1a1a] text-white font-semibold tracking-widest uppercase text-sm hover:bg-[#812c30] transition-colors duration-300"
      >
        {cta} →
      </a>
    </div>
  </div>
);

export default function Clients() {
  return (
    <section id="clients" className="bg-[#f8f5f0]">
      <div className="text-center pt-20 pb-8">
        <div className="text-[#812c30] text-xs tracking-[0.4em] uppercase font-semibold mb-3">
          ЧАСТ ОТ НАШИТЕ ПАРТНЬОРИ
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] tracking-wide uppercase mb-4">
          НАШИ КЛИЕНТИ
        </h2>
        <div className="w-16 h-0.5 bg-[#812c30] mx-auto" />
      </div>

      {/* Partners marquee strip */}
      <PerspectiveMarquee
        items={partners}
        background="#f8f5f0"
        fadeColor="#f8f5f0"
        color="#1a1a1a"
        fontSize={22}
        fontWeight={600}
        speed={45}
        rotateY={-18}
        rotateX={6}
        className="w-full h-36"
      />

      {/* Parallax content blocks */}
      <TextParallaxContent
        imgUrl="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2069&auto=format&fit=crop"
        subheading="Корпоративни клиенти"
        heading="БИЗНЕС ПРАВО"
      >
        <SectionContent
          heading="Правна защита за бизнеса"
          text="Предлагаме пълно правно обслужване на търговски дружества — от учредяване и регистрация до търговски договори, трудовоправни отношения и представителство при спорове. Работим с малки и средни предприятия от Варна и региона."
          cta="Свържете се"
        />
      </TextParallaxContent>

      <TextParallaxContent
        imgUrl="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop"
        subheading="Физически лица"
        heading="ЛИЧНА ЗАЩИТА"
      >
        <SectionContent
          heading="Правна помощ за граждани"
          text="Защитаваме правата и интересите на физически лица в семейни, наследствени, трудови, имуществени и административни дела. Консултираме и представляваме клиентите си с максимална грижа и ангажираност."
          cta="Заявете консултация"
        />
      </TextParallaxContent>
    </section>
  );
}
