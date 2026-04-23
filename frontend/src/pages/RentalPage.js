import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function RentalPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();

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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-white border-2 border-slate-200 overflow-x-auto"
            data-testid="pricing-table"
          >
            {/* Table */}
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="bg-secondary text-white">
                  <th className="p-4 text-left font-heading text-lg md:text-xl font-black uppercase tracking-tight border-r border-slate-600">
                    {t('rental.services')}
                  </th>
                  <th colSpan="4" className="p-4 text-center font-heading text-lg md:text-xl font-black uppercase tracking-tight border-r border-slate-600">
                    {t('rental.adults')}
                  </th>
                  <th colSpan="4" className="p-4 text-center font-heading text-lg md:text-xl font-black uppercase tracking-tight">
                    {t('rental.children')}
                  </th>
                </tr>
                <tr className="bg-slate-700 text-white">
                  <th className="p-3 text-left font-body text-sm font-bold border-r border-slate-600"></th>
                  <th className="p-3 text-center font-body text-sm font-bold border-r border-slate-500">{t('rental.day1')}</th>
                  <th className="p-3 text-center font-body text-sm font-bold border-r border-slate-500">{t('rental.days2')}</th>
                  <th className="p-3 text-center font-body text-sm font-bold border-r border-slate-500">{t('rental.days3')}</th>
                  <th className="p-3 text-center font-body text-sm font-bold border-r border-slate-600">{t('rental.days6')}</th>
                  <th className="p-3 text-center font-body text-sm font-bold border-r border-slate-500">{t('rental.day1')}</th>
                  <th className="p-3 text-center font-body text-sm font-bold border-r border-slate-500">{t('rental.days2')}</th>
                  <th className="p-3 text-center font-body text-sm font-bold border-r border-slate-500">{t('rental.days3')}</th>
                  <th className="p-3 text-center font-body text-sm font-bold">{t('rental.days6')}</th>
                </tr>
              </thead>
              <tbody>
                {/* Carving Skis */}
                <tr className="border-b border-slate-200 hover:bg-slate-50">
                  <td className="p-4 font-body text-base font-bold text-secondary border-r border-slate-200">{t('rental.carvingSkis')}</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">15 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">28 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">40 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-200">75 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">13 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">25 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">35 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary">65 €</td>
                </tr>
                {/* Ski Boots */}
                <tr className="border-b border-slate-200 bg-slate-50 hover:bg-slate-100">
                  <td className="p-4 font-body text-base font-bold text-secondary border-r border-slate-200">{t('rental.skiBoots')}</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">8 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">15 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">20 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-200">35 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">7 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">13 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">19 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary">30 €</td>
                </tr>
                {/* Poles */}
                <tr className="border-b border-slate-200 hover:bg-slate-50">
                  <td className="p-4 font-body text-base font-bold text-secondary border-r border-slate-200">{t('rental.poles')}</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">5 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">8 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">12 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-200">23 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">5 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">8 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">12 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary">23 €</td>
                </tr>
                {/* Ski Package */}
                <tr className="border-b border-slate-200 bg-blue-50 hover:bg-blue-100">
                  <td className="p-4 font-body text-base font-black text-secondary border-r border-slate-200">
                    {t('rental.skiPackage')}<br/>
                    <span className="text-sm font-normal text-slate-600">{t('rental.skiPackageDesc')}</span>
                  </td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">20 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">40 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">55 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-200">100 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">18 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">35 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">45 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary">85 €</td>
                </tr>
                {/* Snowboard */}
                <tr className="border-b border-slate-200 hover:bg-slate-50">
                  <td className="p-4 font-body text-base font-bold text-secondary border-r border-slate-200">{t('rental.snowboard')}</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">15 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">28 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">40 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-200">75 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">13 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">25 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">35 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary">65 €</td>
                </tr>
                {/* Boots (Soft) */}
                <tr className="border-b border-slate-200 bg-slate-50 hover:bg-slate-100">
                  <td className="p-4 font-body text-base font-bold text-secondary border-r border-slate-200">{t('rental.bootsSoft')}</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">8 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">15 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">20 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-200">35 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">8 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">15 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">20 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary">35 €</td>
                </tr>
                {/* Snowboard Package */}
                <tr className="border-b border-slate-200 bg-blue-50 hover:bg-blue-100">
                  <td className="p-4 font-body text-base font-black text-secondary border-r border-slate-200">
                    {t('rental.snowboardPackage')}<br/>
                    <span className="text-sm font-normal text-slate-600">{t('rental.snowboardPackageDesc')}</span>
                  </td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">20 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">40 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">55 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-200">100 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">18 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">35 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">45 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary">85 €</td>
                </tr>
                {/* Premium Ski */}
                <tr className="border-b border-slate-200 bg-slate-100 hover:bg-slate-200">
                  <td className="p-4 font-body text-base font-black text-secondary border-r border-slate-200">{t('rental.premiumSki')}</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">30 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">50 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-100">70 €</td>
                  <td className="p-4 text-center font-accent text-2xl font-bold text-primary border-r border-slate-200">135 €</td>
                  <td className="p-4 text-center text-slate-400 border-r border-slate-100">-</td>
                  <td className="p-4 text-center text-slate-400 border-r border-slate-100">-</td>
                  <td className="p-4 text-center text-slate-400 border-r border-slate-100">-</td>
                  <td className="p-4 text-center text-slate-400">-</td>
                </tr>
              </tbody>
            </table>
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
