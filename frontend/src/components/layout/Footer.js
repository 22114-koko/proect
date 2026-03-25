import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-secondary text-white py-20" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-5xl font-black italic tracking-tighter text-primary mb-4" data-testid="footer-logo">
              HERO
            </h3>
            <p className="font-body text-slate-300 leading-relaxed" data-testid="footer-tagline">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-xl font-bold uppercase tracking-tight mb-6" data-testid="footer-contact-title">
              {t('contact.title')}
            </h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-primary" />
                <span className="font-body text-slate-300" data-testid="footer-phone">+359 888 123 456</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-primary" />
                <span className="font-body text-slate-300" data-testid="footer-email">info@heroski.bg</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-primary" />
                <span className="font-body text-slate-300" data-testid="footer-address">{t('contact.locationText')}</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-heading text-xl font-bold uppercase tracking-tight mb-6" data-testid="footer-social-title">
              {t('footer.followUs')}
            </h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 hover:bg-primary flex items-center justify-center transition-colors"
                data-testid="footer-instagram-link"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 hover:bg-primary flex items-center justify-center transition-colors"
                data-testid="footer-facebook-link"
              >
                <Facebook size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-700 text-center">
          <p className="font-body text-sm text-slate-400" data-testid="footer-copyright">
            © {new Date().getFullYear()} Hero Ski & Snowboard School. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};