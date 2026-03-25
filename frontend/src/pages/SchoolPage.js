import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function SchoolPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const lessonTypes = [
    {
      type: 'beginner',
      img: 'https://images.unsplash.com/photo-1631779202803-7f1415c87a9d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHNraSUyMGxlc3NvbiUyMGdyb3VwJTIwc25vd3xlbnwwfHx8fDE3NzQ0NDk1NjJ8MA&ixlib=rb-4.1.0&q=85'
    },
    {
      type: 'intermediate',
      img: 'https://images.unsplash.com/photo-1702299116663-10551462ff79?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODh8MHwxfHNlYXJjaHw0fHxza2llciUyMGNhcnZpbmclMjBzbm93JTIwc2xvcGV8ZW58MHx8fHwxNzc0NDQ5NTYxfDA&ixlib=rb-4.1.0&q=85'
    },
    {
      type: 'advanced',
      img: 'https://images.unsplash.com/photo-1771271949592-e5506041a88f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxzbm93Ym9hcmRlciUyMGp1bXBpbmclMjBtb3VudGFpbiUyMGJsdWUlMjBza3l8ZW58MHx8fHwxNzc0NDQ5NTU4fDA&ixlib=rb-4.1.0&q=85'
    }
  ];

  return (
    <div className="bg-white" data-testid="school-page">
      {/* Header */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-primary to-accent relative overflow-hidden" data-testid="school-header">
        <div className="absolute inset-0 bg-secondary/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading text-5xl md:text-7xl font-black uppercase tracking-tight text-white mb-6 drop-shadow-lg"
            data-testid="school-title"
          >
            {t('school.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-body text-xl md:text-2xl font-bold text-white/95"
            data-testid="school-subtitle"
          >
            {t('school.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Lesson Types */}
      <section className="py-20 md:py-32" data-testid="lesson-types-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {lessonTypes.map((lesson, idx) => (
              <motion.div
                key={lesson.type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white border-2 border-slate-100 p-8 hover:border-primary transition-colors duration-300 relative overflow-hidden group"
                data-testid={`lesson-type-${lesson.type}`}
              >
                <div className="relative h-48 mb-6 overflow-hidden -mx-8 -mt-8">
                  <img
                    src={lesson.img}
                    alt={t(`school.${lesson.type}`)}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-heading text-3xl md:text-4xl font-black uppercase tracking-tight text-secondary mb-4">
                  {t(`school.${lesson.type}`)}
                </h3>
                <p className="font-body text-base font-semibold text-slate-700 leading-relaxed mb-6">
                  {t(`school.${lesson.type}Desc`)}
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm font-body text-secondary">
                    <Check size={16} className="text-primary" />
                    <span>{t('school.private')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-body text-secondary">
                    <Check size={16} className="text-primary" />
                    <span>{t('school.group')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-body text-secondary">
                    <Check size={16} className="text-primary" />
                    <span>{t('school.ski')} & {t('school.snowboard')}</span>
                  </div>
                </div>
                <button
                  onClick={() => navigate('/booking')}
                  className="w-full bg-primary text-white hover:bg-blue-600 rounded-none px-6 py-3 font-heading text-sm font-bold uppercase tracking-wider transition-colors"
                  data-testid={`book-${lesson.type}-btn`}
                >
                  {t('nav.bookNow')}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}