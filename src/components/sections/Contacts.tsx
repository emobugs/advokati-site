import React from 'react';
import { cn } from '@/lib/utils';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

function CopyButton({ text, className }: { text: string; className?: string }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn('relative h-7 w-7 text-[#812c30] hover:text-[#9e3539] hover:bg-[#812c30]/10', className)}
      onClick={handleCopy}
      aria-label={copied ? 'Копирано' : 'Копирай'}
      disabled={copied}
    >
      <div className={cn('transition-all', copied ? 'scale-100 opacity-100' : 'scale-0 opacity-0')}>
        <Check className="size-3.5 stroke-green-500" />
      </div>
      <div className={cn('absolute transition-all', copied ? 'scale-0 opacity-0' : 'scale-100 opacity-100')}>
        <Copy className="size-3.5" />
      </div>
    </Button>
  );
}

const contactItems = [
  {
    icon: MapPin,
    title: 'АДРЕС',
    value: 'ул. "Неофит Бозвели" 13, гр. Варна',
    href: 'https://maps.google.com/?q=ул.Неофит+Бозвели+13+Варна',
    copyable: false,
    desc: 'Посетете ни лично в офиса ни',
  },
  {
    icon: Phone,
    title: 'ТЕЛЕФОНИ',
    lines: [
      { label: 'Офис:', value: '+359 52 750 177', copyText: '+35952750177' },
      { label: 'Николета Йовчева:', value: '+359 896 836 918', copyText: '+359896836918' },
      { label: 'Албена Ангелова:', value: '+359 893 469 310', copyText: '+359893469310' },
    ],
    desc: 'Пон–Пет 9:00–18:00',
  },
  {
    icon: Mail,
    title: 'ИМЕЙЛ',
    lines: [
      { label: 'Офис:', value: 'office@ya-legal.com', copyText: 'office@ya-legal.com', isEmail: true },
      { label: 'Николета:', value: 'n.yovcheva@ya-legal.com', copyText: 'n.yovcheva@ya-legal.com', isEmail: true },
      { label: 'Албена:', value: 'a.angelova@ya-legal.com', copyText: 'a.angelova@ya-legal.com', isEmail: true },
    ],
    desc: 'Отговаряме в рамките на 24 часа',
  },
];

export default function Contacts() {
  return (
    <section id="contacts" className="bg-[#1a1a1a] py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-[#812c30] text-xs tracking-[0.4em] uppercase font-semibold mb-3">
            ПИШЕТЕ НИ
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-wide uppercase mb-4">
            КОНТАКТИ
          </h2>
          <div className="w-16 h-0.5 bg-[#812c30] mx-auto mb-6" />
          <p className="text-white/50 max-w-xl mx-auto text-sm">
            Свържете се с нас за правна консултация. Нашият екип е готов да ви помогне.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {contactItems.map((item, i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#812c30]/40 transition-colors duration-300"
            >
              {/* Card header */}
              <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10 bg-white/3">
                <item.icon className="text-[#812c30] h-5 w-5" strokeWidth={1.5} />
                <h3 className="text-white font-bold text-sm tracking-widest uppercase">{item.title}</h3>
              </div>

              {/* Card body */}
              <div className="px-6 py-8 flex-1">
                {'lines' in item ? (
                  <div className="space-y-3">
                    {item.lines?.map((line, j) => (
                      <div key={j} className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-white/40 text-xs mb-0.5">{line.label}</div>
                          <a
                            href={'isEmail' in line && line.isEmail ? `mailto:${line.value}` : `tel:${line.copyText}`}
                            className="text-white text-sm hover:text-[#812c30] transition-colors font-mono"
                          >
                            {line.value}
                          </a>
                        </div>
                        <CopyButton text={line.copyText} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-sm hover:text-[#812c30] transition-colors font-mono"
                  >
                    {item.value}
                  </a>
                )}
              </div>

              {/* Card footer */}
              <div className="px-6 py-3 border-t border-white/10">
                <p className="text-white/30 text-xs">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Map embed placeholder + dotted background */}
        <div className="relative rounded-2xl overflow-hidden h-64 mb-16 border border-white/10">
          <div
            className={cn(
              'absolute inset-0 size-full',
              'bg-[radial-gradient(rgba(184,150,62,0.15)_1px,transparent_1px)]',
              'bg-[size:24px_24px]',
              '[mask-image:radial-gradient(ellipse_at_center,rgba(0,0,0,0.8)_30%,transparent)]',
            )}
          />
          <div className="relative z-10 h-full flex flex-col items-center justify-center gap-4">
            <div className="text-5xl">📍</div>
            <div className="text-center">
              <p className="text-white font-bold tracking-wider uppercase text-sm">ул. "Неофит Бозвели" 13</p>
              <p className="text-white/50 text-xs mt-1">гр. Варна, България</p>
            </div>
            <a
              href="https://maps.google.com/?q=ул.Неофит+Бозвели+13+Варна"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 px-6 py-2 border border-[#812c30] text-[#812c30] text-xs uppercase tracking-widest hover:bg-[#812c30] hover:text-white transition-colors"
            >
              Отвори в Google Maps
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="grid md:grid-cols-4 gap-8 pt-12 border-t border-white/10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#812c30] flex items-center justify-center rounded text-white font-bold text-sm">Y&A</div>
              <span className="text-white font-bold text-sm tracking-wider uppercase">Law Firm</span>
            </div>
            <p className="text-white/40 text-xs leading-relaxed">
              Адвокатска кантора "Йовчева и Ангелова" — правна защита с опит и всеотдайност от Варна.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h4 className="text-[#812c30] text-xs tracking-widest uppercase font-bold mb-4">За нас</h4>
            <ul className="space-y-2">
              {['Начало', 'Екип', 'Услуги', 'Мнения'].map(item => (
                <li key={item}>
                  <a href="#" className="text-white/40 text-xs hover:text-[#812c30] transition-colors uppercase tracking-wider">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[#812c30] text-xs tracking-widest uppercase font-bold mb-4">Практики</h4>
            <ul className="space-y-2">
              {['Корпоративно право', 'Семейно право', 'Данъчно право', 'Трудово право', 'Вещно право'].map(item => (
                <li key={item}>
                  <a href="#" className="text-white/40 text-xs hover:text-[#812c30] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Working hours */}
          <div>
            <h4 className="text-[#812c30] text-xs tracking-widest uppercase font-bold mb-4">Работно Време</h4>
            <div className="space-y-2 text-xs text-white/40">
              <div className="flex justify-between">
                <span>Пон – Пет</span>
                <span className="text-white/60">9:00 – 18:00</span>
              </div>
              <div className="flex justify-between">
                <span>Събота</span>
                <span>По заявка</span>
              </div>
              <div className="flex justify-between">
                <span>Неделя</span>
                <span>Почивен ден</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/25">
          <span>© 2026 Yovcheva & Angelova | Law Firm. Всички права запазени.</span>
          <span>гр. Варна, България</span>
        </div>
      </div>
    </section>
  );
}
