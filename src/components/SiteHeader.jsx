import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { whatsappUrl } from './ContactCTA.jsx';

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/work' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-paper/95 backdrop-blur-md">
      <div className="page-wrap flex min-h-[76px] items-center justify-between gap-5">
        <Link to="/" onClick={closeMenu} className="group flex shrink-0 items-center gap-3" aria-label="Ogunbanjo Oladayo Ayomide home">
          <span className="flex h-10 w-10 items-center justify-center border border-ink/20 font-display text-xs font-bold tracking-[-0.08em] transition group-hover:border-coral group-hover:text-coral">OA</span>
          <span className="hidden text-[11px] font-bold uppercase leading-4 tracking-[0.13em] sm:block">Ogunbanjo<br />Oladayo Ayomide</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `relative py-2 text-xs font-semibold transition hover:text-coral ${isActive ? 'text-coral' : 'text-ink/70'}`}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-ink px-4 py-3 text-xs font-semibold text-white transition hover:bg-coral md:inline-flex">
          Let’s talk <ArrowUpRight size={14} aria-hidden="true" />
        </a>

        <button type="button" className="flex h-11 w-11 items-center justify-center border border-ink/15 text-ink md:hidden" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-ink/10 bg-paper px-5 pb-5 pt-3 md:hidden">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={closeMenu} className={({ isActive }) => `block border-b border-ink/10 py-3 text-sm font-semibold ${isActive ? 'text-coral' : 'text-ink'}`}>
              {link.label}
            </NavLink>
          ))}
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-coral" onClick={closeMenu}>
            Message me on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
