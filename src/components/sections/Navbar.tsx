import { useState, useEffect } from 'react';

const menuItems = [
  { label: 'НАЧАЛО', href: '#home' },
  { label: 'УСЛУГИ', href: '#services' },
  { label: 'ЕКИП', href: '#team' },
  { label: 'МНЕНИЯ', href: '#testimonials' },
  { label: 'РЕЗЕРВАЦИЯ', href: '#booking' },
  { label: 'КОНТАКТИ', href: '#contacts' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    /* Fixed wrapper — utility bar + nav glued together, never shifts page */
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top utility bar */}
      <div className="w-full bg-[#1a1a1a] text-[#c9585c] text-xs py-1.5 px-6 flex items-center justify-between">
        <span className="hidden sm:block font-semibold tracking-widest uppercase">
          НИЕ СМЕ ТУК ЗА ДА ВИ ПОМОГНЕМ
        </span>
        <div className="flex items-center gap-6 ml-auto">
          <span className="flex items-center gap-1.5">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
            </svg>
            +359 52 75 01 77
          </span>
          <span className="hidden md:block text-white/40">Пон–Пет 9:00–18:00</span>
        </div>
      </div>

      {/* Main nav */}
      <nav className={`w-full transition-all duration-300 ${scrolled ? 'bg-[#111]/95 backdrop-blur-md shadow-xl' : 'bg-[#1a1a1a]'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-14">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
            className="flex items-center gap-2.5 shrink-0"
          >
            <div className="w-9 h-9 bg-[#812c30] flex items-center justify-center rounded font-bold text-white text-sm tracking-tight">
              Y&A
            </div>
            <div className="hidden sm:block leading-none">
              <div className="text-white font-bold text-xs tracking-widest uppercase">Yovcheva & Angelova</div>
              <div className="text-[#812c30] text-[10px] tracking-widest uppercase mt-0.5">Law Firm</div>
            </div>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {menuItems.map((item) => (
              <li key={item.label} className="list-none">
                <a
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                  className="relative group block uppercase text-white text-[11px] font-semibold tracking-wider px-3 py-2 hover:text-[#c9585c] transition-colors duration-200"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-3 right-3 h-px bg-[#812c30] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile burger */}
          <button
            onClick={() => setIsMenuOpen((v) => !v)}
            className="md:hidden p-2 flex flex-col justify-center gap-1.5"
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-px bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-px bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-px bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile dropdown */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-80' : 'max-h-0'}`}>
          <ul className="flex flex-col border-t border-[#812c30]/20 bg-[#111]">
            {menuItems.map((item) => (
              <li key={item.label} className="list-none border-b border-white/5">
                <a
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                  className="block px-6 py-3 text-white text-xs tracking-widest uppercase hover:text-[#c9585c] hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
