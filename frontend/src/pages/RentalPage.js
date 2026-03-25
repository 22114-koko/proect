import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function RentalPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const rentalItems = [
    { name: t('rental.skis'), priceAdult: '25', priceKid: '15' },
    { name: t('rental.snowboards'), priceAdult: '25', priceKid: '15' },
    { name: t('rental.boots'), priceAdult: '10', priceKid: '8' },
    { name: t('rental.helmets'), priceAdult: '8', priceKid: '5' },
    { name: t('rental.fullPackage'), priceAdult: '45', priceKid: '30' }
  ];

  const whyRentReasons = [
    { icon: Check, text: t('rental.waxed') },
    { icon: Check, text: t('rental.topBrands') },
    { icon: Check, text: t('rental.quickFitting') }
  ];

  return (
    <div className="bg-white" data-testid="rental-page">
      {/* Header */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-accent via-primary to-blue-600 relative overflow-hidden" data-testid="rental-header">
        <div className="absolute inset-0 bg-secondary/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading text-5xl md:text-7xl font-black uppercase tracking-tight text-white mb-6 drop-shadow-lg"
            data-testid="rental-title"
          >
            {t('rental.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-body text-xl md:text-2xl font-bold text-white/95"
            data-testid="rental-subtitle"
          >
            {t('rental.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Why Rent With Us */}
      <section className="py-20 bg-secondary" data-testid="why-rent-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="font-heading text-3xl md:text-5xl font-bold uppercase tracking-tight text-white text-center mb-12"
            data-testid="why-rent-title"
          >
            {t('rental.whyRent')}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyRentReasons.map((reason, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
                data-testid={`why-rent-item-${idx}`}
              >
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <reason.icon className="text-white" size={32} />
                </div>
                <p className="font-body text-lg font-bold text-white">{reason.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-20 md:py-32" data-testid="pricing-section">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-white border-2 border-slate-200 overflow-hidden"
            data-testid="pricing-table"
          >
            {/* Table Header */}
            <div className="grid grid-cols-3 bg-secondary text-white p-6">
              <div className="font-heading text-xl md:text-2xl font-black uppercase tracking-tight" data-testid="pricing-header-equipment">Equipment</div>
              <div className="font-heading text-xl md:text-2xl font-black uppercase tracking-tight text-center" data-testid="pricing-header-adults">{t('rental.adults')}</div>
              <div className="font-heading text-xl md:text-2xl font-black uppercase tracking-tight text-center" data-testid="pricing-header-kids">{t('rental.kids')}</div>
            </div>

            {/* Table Rows */}
            {rentalItems.map((item, idx) => (
              <div
                key={idx}
                className={`grid grid-cols-3 p-6 border-b border-slate-200 last:border-0 ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}
                data-testid={`pricing-row-${idx}`}
              >
                <div className="font-body text-lg font-bold text-secondary">{item.name}</div>
                <div className="font-body text-base text-secondary text-center">
                  <span className="font-accent text-3xl font-bold text-primary">€{item.priceAdult}</span>
                  <span className="text-sm font-bold text-slate-600 ml-1">{t('rental.perDay')}</span>
                </div>
                <div className="font-body text-base text-secondary text-center">
                  <span className="font-accent text-3xl font-bold text-primary">€{item.priceKid}</span>
                  <span className="text-sm font-bold text-slate-600 ml-1">{t('rental.perDay')}</span>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              onClick={() => navigate('/booking')}
              className="bg-primary text-white hover:bg-blue-600 rounded-none transform skew-x-[-10deg] px-8 py-4 font-heading text-lg font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-[4px_4px_0px_0px_rgba(10,25,47,1)]"
              data-testid="book-rental-btn"
            >
              <span className="block transform skew-x-[10deg]">{t('nav.bookNow')}</span>
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}