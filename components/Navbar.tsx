'use client';

import React, { useState, useEffect } from 'react';
import {
  Compass,
  MapPin,
  Share2,
  BarChart2,
  Gamepad2,
  PlusCircle,
  Menu,
  X,
  Sparkles,
  History,
  Search,
} from 'lucide-react';

interface NavbarProps {
  onOpenContributeModal: () => void;
}

// CHANGED (navbar layout fix):
// - Enlarged logo to h-12 (48px) and added "GULZAMEEN" brand title beside it.
// - Full menu only from 1280px wide (xl). Below that, a menu button is shown, so nothing is squeezed.
// - Links never wrap onto two lines, and the logo + brand title never shrink or get covered by the menu.
// - Link icons appear from 1536px (2xl); the "Start Journey" button only on very wide screens.
export const Navbar: React.FC<NavbarProps> = ({ onOpenContributeModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');

  // Sends the search text to the Regions section and scrolls to it
  const runSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    document.querySelector('#regions')?.scrollIntoView({ behavior: 'smooth' });
    window.dispatchEvent(new CustomEvent('gz-search', { detail: query.trim() }));
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Explore', href: '#explore', icon: Compass },
    { name: 'History', href: '#history', icon: History },
    { name: 'Regions', href: '#regions', icon: MapPin },
    { name: 'Cultural Web', href: '#network', icon: Share2 },
    { name: 'Analytics', href: '#analytics', icon: BarChart2 },
    { name: 'Games', href: '#games', icon: Gamepad2 },
    { name: 'Contribute', href: '#contribute', icon: PlusCircle },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const target = document.querySelector(href);

    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartJourney = () => {
    const heroElem = document.querySelector('#hero');

    if (heroElem) {
      heroElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#1A100C] border-b-4 border-[#D4AF37] ${
        isScrolled ? 'py-2 shadow-2xl' : 'py-2.5'
      }`}
    >
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3 2xl:gap-4">
        {/* Logo + Brand Name: never shrinks, so the menu can never cover it */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="group flex items-center gap-3 shrink-0"
        >
          <img
            src="/logo.png"
            alt="Gulzameen"
            className="h-11 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.14em] uppercase text-[#F9F4EE] group-hover:text-[#D4AF37] transition-colors duration-200">
            GULZAMEEN
          </span>
        </a>

        {/* Menu: only on wide screens (1280px and up) */}
        <nav className="hidden xl:flex flex-1 min-w-0 justify-center">
          <div className="flex items-center gap-0.5 bg-[#281C16]/80 px-2 py-1.5 rounded-full border border-[#D4AF37]/30">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center gap-1.5 px-1.5 2xl:px-3 py-1.5 rounded-full text-[11px] 2xl:text-xs uppercase tracking-wider font-semibold whitespace-nowrap text-[#F9F4EE]/90 hover:text-[#D4AF37] hover:bg-[#1A100C] transition-all duration-200"
                >
                  <Icon className="hidden 2xl:block w-3.5 h-3.5 text-[#A8452C]" />
                  {link.name}
                </a>
              );
            })}
          </div>
        </nav>

        {/* Right side: search, Add Story, (Start Journey on very wide screens), menu button */}
        <div className="ml-auto xl:ml-0 flex items-center gap-2.5 2xl:gap-3 shrink-0">
          <form
            onSubmit={runSearch}
            className="hidden md:flex items-center bg-[#281C16] rounded-full border border-[#D4AF37]/30 px-3 py-1.5"
          >
            <button type="submit" aria-label="Search" className="flex items-center">
              <Search className="w-3.5 h-3.5 text-[#D4AF37]" />
            </button>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search..."
              aria-label="Search heritage"
              className="bg-transparent text-xs text-[#F9F4EE] placeholder:text-[#F9F4EE]/50 outline-none ml-2 w-24 xl:w-20 2xl:w-40"
            />
          </form>

          <button
            onClick={onOpenContributeModal}
            className="hidden sm:flex relative group overflow-hidden items-center gap-2 px-3.5 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider whitespace-nowrap bg-gradient-to-r from-[#A8452C] via-[#D86C4E] to-[#9A3B1B] text-[#FAF4EE] transition-all duration-300 shadow-md hover:shadow-[0_0_20px_rgba(194,89,63,0.4)] hover:scale-[1.02] active:scale-95 border border-[#D4AF37]/40"
          >
            <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            <PlusCircle className="w-4 h-4 text-[#F3E5AB] group-hover:rotate-90 transition-transform duration-300" />
            <span>Add Story</span>
          </button>

          <button
            onClick={handleStartJourney}
            className="hidden min-[1800px]:flex relative group overflow-hidden items-center gap-2 px-3.5 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider whitespace-nowrap bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] text-[#1A100C] transition-all duration-300 shadow-md hover:shadow-[0_0_20px_rgba(212,175,55,0.5)] hover:scale-[1.02] active:scale-95 border border-[#FFF8DC]/60"
          >
            <span className="absolute inset-0 w-full h-full bg-white/30 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            <Sparkles className="w-3.5 h-3.5 text-[#1A100C] group-hover:rotate-45 transition-transform duration-300" />
            <span>Start Journey</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded bg-[#281C16] text-[#F9F4EE] border border-[#D4AF37]/40 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#1A100C] border-b-2 border-[#D4AF37] px-4 pt-4 pb-6 mt-3 space-y-3 max-h-[80vh] overflow-y-auto">
          <form
            onSubmit={runSearch}
            className="flex items-center bg-[#281C16] rounded-lg border border-[#D4AF37]/30 px-3 py-2"
          >
            <Search className="w-4 h-4 text-[#D4AF37]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search heritage..."
              aria-label="Search heritage"
              className="bg-transparent text-sm text-[#F9F4EE] placeholder:text-[#F9F4EE]/50 outline-none ml-2 w-full"
            />
          </form>

          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center gap-2.5 p-2.5 rounded text-xs font-semibold text-[#F9F4EE] bg-[#281C16] hover:bg-[#1A100C] border border-[#D4AF37]/20 uppercase tracking-wider"
                >
                  <Icon className="w-4 h-4 text-[#D4AF37]" />
                  {link.name}
                </a>
              );
            })}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContributeModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded text-xs font-semibold bg-[#A8452C] text-[#FAF4EE] border border-[#D4AF37]/30"
            >
              <PlusCircle className="w-4 h-4 text-[#F3E5AB]" />
              Contribute Your Story
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleStartJourney();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded text-xs font-bold uppercase tracking-wider bg-[#D4AF37] text-[#1A100C]"
            >
              <Sparkles className="w-4 h-4" />
              Start Journey
            </button>
          </div>
        </div>
      )}
    </header>
  );
};