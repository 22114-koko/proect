import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { Menu, X } from 'lucide-react';

export const Header = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/school', label: t('nav.school') },
    { path: '/rental', label: t('nav.rental') },
    { path: '/gallery', label: t('nav.gallery') },
    { path: '/faq', label: t('nav.faq') },
    { path: '/contact', label: t('nav.contact') }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 h-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-heading text-4xl font-black italic tracking-tighter text-secondary hover:text-primary transition-colors" data-testid="logo-link">
          HERO
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" data-testid="desktop-nav">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="font-body text-sm font-semibold uppercase tracking-wide text-secondary hover:text-primary transition-colors"
              data-testid={`nav-link-${link.path.slice(1) || 'home'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-none font-body font-bold text-sm text-secondary hover:bg-slate-200 transition-colors"
            data-testid="language-toggle"
          >
            <span className={language === 'en' ? 'text-primary' : 'text-muted-foreground'}>EN</span>
            <span className="text-slate-300">|</span>
            <span className={language === 'bg' ? 'text-primary' : 'text-muted-foreground'}>BG</span>
          </button>

          {/* Book Now Button */}
          <button
            onClick={() => navigate('/booking')}
            className="hidden md:block bg-primary text-white hover:bg-blue-600 rounded-none transform skew-x-[-10deg] px-8 py-3 font-heading text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-[4px_4px_0px_0px_rgba(10,25,47,1)]"
            data-testid="book-now-header-btn"
          >
            <span className="block transform skew-x-[10deg]">{t('nav.bookNow')}</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-secondary p-2"
            data-testid="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-slate-200 shadow-lg" data-testid="mobile-menu">
          <nav className="flex flex-col p-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 font-body text-sm font-semibold uppercase tracking-wide text-secondary hover:text-primary transition-colors border-b border-slate-100"
                data-testid={`mobile-nav-link-${link.path.slice(1) || 'home'}`}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => {
                navigate('/booking');
                setMobileMenuOpen(false);
              }}
              className="mt-4 bg-primary text-white hover:bg-blue-600 rounded-none transform skew-x-[-10deg] px-8 py-3 font-heading text-sm font-bold uppercase tracking-wider transition-all"
              data-testid="book-now-mobile-btn"
            >
              <span className="block transform skew-x-[10deg]">{t('nav.bookNow')}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};