'use client';

import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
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

export const Navbar: React.FC<NavbarProps> = ({ onOpenContributeModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');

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
        isScrolled ? 'py-2.5 shadow-2xl' : 'py-3.5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Logo - shrink-0 prevents overlap */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="group flex items-center gap-3 shrink-0"
        >
          <Logo />
        </a>

        {/* Desktop Nav - moved to xl: (1280px+) so 7 items fit comfortably */}
        <nav className="hidden xl:flex items-center gap-0.5 bg-[#281C16]/80 px-2.5 py-1.5 rounded-full border border-[#D4AF37]/30 shrink-0">
          {navLinks.map((link) => {
            const Icon = link.icon;

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap text-[#F9F4EE]/90 hover:text-[#D4AF37] hover:bg-[#1A100C] transition-all duration-200"
              >
                <Icon className="w-3.5 h-3.5 text-[#A8452C] shrink-0" />
                <span>{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls Group */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Search Input */}
          <form
            onSubmit={runSearch}
            className="hidden md:flex items-center bg-[#281C16] rounded-full border border-[#D4AF37]/30 px-3 py-1.5 focus-within:border-[#D4AF37] transition-colors"
          >
            <button
              type="submit"
              aria-label="Search"
              className="flex items-center shrink-0"
            >
              <Search className="w-3.5 h-3.5 text-[#D4AF37]" />
            </button>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search heritage..."
              aria-label="Search heritage"
              className="bg-transparent text-xs text-[#F9F4EE] placeholder:text-[#F9F4EE]/50 outline-none ml-2 w-28 2xl:w-36"
            />
          </form>

          {/* CTA Buttons */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              onClick={onOpenContributeModal}
              className="relative group overflow-hidden flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap bg-gradient-to-r from-[#A8452C] via-[#D86C4E] to-[#9A3B1B] text-[#FAF4EE] transition-all duration-300 shadow-md hover:shadow-[0_0_20px_rgba(194,89,63,0.4)] hover:scale-[1.02] active:scale-95 border border-[#D4AF37]/40 shrink-0"
            >
              <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
              <PlusCircle className="w-3.5 h-3.5 text-[#F3E5AB] shrink-0 group-hover:rotate-90 transition-transform duration-300" />
              <span>Add Story</span>
            </button>

            <button
              onClick={handleStartJourney}
              className="relative group overflow-hidden flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37] text-[#1A100C] transition-all duration-300 shadow-md hover:shadow-[0_0_20px_rgba(212,175,55,0.5)] hover:scale-[1.02] active:scale-95 border border-[#FFF8DC]/60 shrink-0"
            >
              <span className="absolute inset-0 w-full h-full bg-white/30 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
              <Sparkles className="w-3.5 h-3.5 text-[#1A100C] shrink-0 group-hover:rotate-45 transition-transform duration-300" />
              <span>Start Journey</span>
            </button>
          </div>

          {/* Mobile / Tablet Hamburger Toggle (visible below xl:) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg bg-[#281C16] text-[#F9F4EE] border border-[#D4AF37]/40 hover:border-[#D4AF37] focus:outline-none shrink-0"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Drawer for Mobile & Laptop Screens (< 1280px) */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#1A100C] border-t border-[#D4AF37]/30 px-4 pt-4 pb-6 mt-3 space-y-3 shadow-2xl">
          <form
            onSubmit={runSearch}
            className="flex md:hidden items-center bg-[#281C16] rounded-lg border border-[#D4AF37]/30 px-3 py-2"
          >
            <Search className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search heritage..."
              aria-label="Search heritage"
              className="bg-transparent text-sm text-[#F9F4EE] placeholder:text-[#F9F4EE]/50 outline-none ml-2 w-full"
            />
          </form>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center gap-2.5 p-2.5 rounded-lg text-xs font-semibold text-[#F9F4EE] bg-[#281C16] hover:bg-[#D4AF37]/10 hover:text-[#D4AF37] border border-[#D4AF37]/20 uppercase tracking-wider transition-colors"
                >
                  <Icon className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>

          <div className="pt-2 flex sm:hidden flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContributeModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#A8452C] text-[#FAF4EE] border border-[#D4AF37]/30"
            >
              <PlusCircle className="w-4 h-4 text-[#F3E5AB]" />
              <span>Add Story</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleStartJourney();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#D4AF37] text-[#1A100C]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Start Journey</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};