import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function ContactPage() {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      await axios.post(`${API}/contact`, {
        ...formData,
        language
      });
      setStatus({ type: 'success', message: language === 'en' ? 'Message sent successfully! We\'ll get back to you soon.' : 'Съобщението е изпратено успешно!' });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', message: language === 'en' ? 'Failed to send message. Please try again.' : 'Грешка при изпращане.' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-white" data-testid="contact-page">
      {/* Header */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-accent to-primary relative overflow-hidden" data-testid="contact-header">
        <div className="absolute inset-0 bg-secondary/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading text-5xl md:text-7xl font-black uppercase tracking-tight text-white mb-6 drop-shadow-lg"
            data-testid="contact-title"
          >
            {t('contact.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-body text-xl md:text-2xl font-bold text-white/95"
            data-testid="contact-subtitle"
          >
            {t('contact.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 md:py-32" data-testid="contact-content">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              data-testid="contact-info"
            >
              <h2 className="font-heading text-3xl md:text-4xl font-black uppercase tracking-tight text-secondary mb-8">
                {t('contact.address')}
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4" data-testid="contact-phone-item">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-slate-500 mb-1">{t('contact.phone')}</h3>
                    <p className="font-body text-lg font-bold text-secondary">+359 888 123 456</p>
                  </div>
                </div>

                <div className="flex items-start gap-4" data-testid="contact-email-item">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-slate-500 mb-1">{t('contact.email')}</h3>
                    <p className="font-body text-lg font-bold text-secondary">info@heroski.bg</p>
                  </div>
                </div>

                <div className="flex items-start gap-4" data-testid="contact-location-item">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-slate-500 mb-1">{t('contact.address')}</h3>
                    <p className="font-body text-lg font-bold text-secondary">{t('contact.locationText')}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              data-testid="contact-form-container"
            >
              <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                <div>
                  <label className="font-heading uppercase text-slate-500 text-sm mb-2 block" htmlFor="name">
                    {t('contact.name')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-none border-2 border-slate-200 focus:border-primary bg-slate-50 p-4 font-body focus:ring-0 focus:outline-none transition-colors"
                    data-testid="contact-name-input"
                  />
                </div>

                <div>
                  <label className="font-heading uppercase text-slate-500 text-sm mb-2 block" htmlFor="email">
                    {t('contact.email')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-none border-2 border-slate-200 focus:border-primary bg-slate-50 p-4 font-body focus:ring-0 focus:outline-none transition-colors"
                    data-testid="contact-email-input"
                  />
                </div>

                <div>
                  <label className="font-heading uppercase text-slate-500 text-sm mb-2 block" htmlFor="message">
                    {t('contact.message')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full rounded-none border-2 border-slate-200 focus:border-primary bg-slate-50 p-4 font-body focus:ring-0 focus:outline-none resize-none transition-colors"
                    data-testid="contact-message-input"
                  />
                </div>

                {status.message && (
                  <div
                    className={`p-4 border-2 font-body text-sm ${
                      status.type === 'success'
                        ? 'bg-green-50 border-green-200 text-green-800'
                        : 'bg-red-50 border-red-200 text-red-800'
                    }`}
                    data-testid="contact-status-message"
                  >
                    {status.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white hover:bg-blue-600 rounded-none transform skew-x-[-10deg] px-8 py-4 font-heading text-lg font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-[4px_4px_0px_0px_rgba(10,25,47,1)] disabled:opacity-50 disabled:cursor-not-allowed"
                  data-testid="contact-submit-btn"
                >
                  <span className="block transform skew-x-[10deg]">
                    {loading ? (language === 'en' ? 'Sending...' : 'Изпращане...') : t('contact.send')}
                  </span>
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}