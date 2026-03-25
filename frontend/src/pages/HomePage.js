import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mountain, Users, Award } from 'lucide-react';

export default function HomePage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <div className="bg-white" data-testid="home-page">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
        <motion.div
          style={{ y }}
          className="absolute inset-0 z-0"
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(rgba(10, 25, 47, 0.4), rgba(10, 25, 47, 0.4)), url('https://images.unsplash.com/photo-1708516607353-5b206d7198f4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxzbm93Ym9hcmRlciUyMGp1bXBpbmclMjBtb3VudGFpbiUyMGJsdWUlMjBza3l8ZW58MHx8fHwxNzc0NDQ5NTU4fDA&ixlib=rb-4.1.0&q=85')`
            }}
          />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-6xl md:text-8xl font-bold uppercase tracking-tighter leading-none text-white mb-6"
            data-testid="hero-title"
          >
            {t('home.heroTitle')}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-body text-base md:text-lg font-medium text-white/90 mb-12 max-w-2xl mx-auto"
            data-testid="hero-subtitle"
          >
            {t('home.heroSubtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <button
              onClick={() => navigate('/booking')}
              className="bg-primary text-white hover:bg-blue-600 rounded-none transform skew-x-[-10deg] px-8 py-4 font-heading text-lg font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-[4px_4px_0px_0px_rgba(46,154,255,1)]"
              data-testid="hero-book-lesson-btn"
            >
              <span className="block transform skew-x-[10deg]">{t('home.bookLesson')}</span>
            </button>
            <button
              onClick={() => navigate('/rental')}
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-secondary rounded-none transform skew-x-[-10deg] px-8 py-4 font-heading text-lg font-bold uppercase tracking-wider transition-all duration-300"
              data-testid="hero-rent-equipment-btn"
            >
              <span className="block transform skew-x-[10deg]">{t('home.rentEquipment')}</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary via-blue-500 to-accent relative overflow-hidden" data-testid="stats-section">
        <div className="absolute inset-0 bg-secondary/10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center bg-white/95 backdrop-blur-sm p-8 border-2 border-white shadow-xl"
              data-testid="stat-years"
            >
              <Mountain className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="font-accent text-7xl font-bold text-secondary mb-2">15+</h3>
              <p className="font-body text-lg font-bold text-secondary uppercase tracking-wide">{t('home.yearsExp')}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center bg-white/95 backdrop-blur-sm p-8 border-2 border-white shadow-xl"
              data-testid="stat-students"
            >
              <Users className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="font-accent text-7xl font-bold text-secondary mb-2">5000+</h3>
              <p className="font-body text-lg font-bold text-secondary uppercase tracking-wide">{t('home.happyStudents')}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center bg-white/95 backdrop-blur-sm p-8 border-2 border-white shadow-xl"
              data-testid="stat-instructors"
            >
              <Award className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="font-accent text-7xl font-bold text-secondary mb-2">25+</h3>
              <p className="font-body text-lg font-bold text-secondary uppercase tracking-wide">{t('home.professionalInstructors')}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Lessons Preview */}
      <section className="py-20 md:py-32" data-testid="featured-lessons-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-5xl md:text-7xl font-black uppercase tracking-tight text-secondary mb-6" data-testid="featured-lessons-title">
              {t('school.title')}
            </h2>
            <p className="font-body text-lg md:text-xl font-semibold text-primary" data-testid="featured-lessons-subtitle">
              {t('school.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { img: 'https://images.unsplash.com/photo-1631779202803-7f1415c87a9d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHNraSUyMGxlc3NvbiUyMGdyb3VwJTIwc25vd3xlbnwwfHx8fDE3NzQ0NDk1NjJ8MA&ixlib=rb-4.1.0&q=85', type: 'beginner' },
              { img: 'https://images.unsplash.com/photo-1702299116663-10551462ff79?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODh8MHwxfHNlYXJjaHw0fHxza2llciUyMGNhcnZpbmclMjBzbm93JTIwc2xvcGV8ZW58MHx8fHwxNzc0NDQ5NTYxfDA&ixlib=rb-4.1.0&q=85', type: 'intermediate' },
              { img: 'https://images.unsplash.com/photo-1771271949592-e5506041a88f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxzbm93Ym9hcmRlciUyMGp1bXBpbmclMjBtb3VudGFpbiUyMGJsdWUlMjBza3l8ZW58MHx8fHwxNzc0NDQ5NTU4fDA&ixlib=rb-4.1.0&q=85', type: 'advanced' }
            ].map((lesson, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white border-2 border-slate-100 overflow-hidden group cursor-pointer hover:border-primary transition-colors duration-300"
                onClick={() => navigate('/school')}
                data-testid={`lesson-card-${lesson.type}`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={lesson.img}
                    alt={t(`school.${lesson.type}`)}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="font-heading text-3xl md:text-4xl font-black uppercase tracking-tight text-secondary mb-4">
                    {t(`school.${lesson.type}`)}
                  </h3>
                  <p className="font-body text-base font-medium text-slate-700 leading-relaxed">
                    {t(`school.${lesson.type}Desc`)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              onClick={() => navigate('/school')}
              className="bg-secondary text-white hover:bg-primary rounded-none transform skew-x-[-10deg] px-8 py-4 font-heading text-lg font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105"
              data-testid="view-all-lessons-btn"
            >
              <span className="block transform skew-x-[10deg]">{t('nav.school')}</span>
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}