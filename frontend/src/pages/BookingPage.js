import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function BookingPage() {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    booking_type: 'lesson',
    lesson_type: 'beginner',
    equipment_type: 'skis',
    group_size: 'private'
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const payload = {
        ...formData,
        language,
        lesson_type: formData.booking_type === 'lesson' ? formData.lesson_type : null,
        equipment_type: formData.booking_type === 'rental' ? formData.equipment_type : null,
        group_size: formData.booking_type === 'lesson' ? formData.group_size : null
      };
      
      await axios.post(`${API}/booking`, payload);
      setStatus({ type: 'success', message: t('booking.success') });
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        booking_type: 'lesson',
        lesson_type: 'beginner',
        equipment_type: 'skis',
        group_size: 'private'
      });
    } catch (error) {
      setStatus({ type: 'error', message: t('booking.error') });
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
    <div className="bg-white" data-testid="booking-page">
      {/* Header */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary via-blue-600 to-secondary relative overflow-hidden" data-testid="booking-header">
        <div className="absolute inset-0 bg-accent/10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading text-5xl md:text-7xl font-black uppercase tracking-tight text-white mb-6 drop-shadow-lg"
            data-testid="booking-title"
          >
            {t('booking.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-body text-xl md:text-2xl font-bold text-white/95"
            data-testid="booking-subtitle"
          >
            {t('booking.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 md:py-32" data-testid="booking-form-section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white border-2 border-slate-200 p-8 md:p-12"
          >
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="booking-form">
              {/* Name */}
              <div>
                <label className="font-heading uppercase text-slate-500 text-sm mb-2 block" htmlFor="name">
                  {t('booking.name')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-none border-2 border-slate-200 focus:border-primary bg-slate-50 p-4 font-body focus:ring-0 focus:outline-none transition-colors"
                  data-testid="booking-name-input"
                />
              </div>

              {/* Email */}
              <div>
                <label className="font-heading uppercase text-slate-500 text-sm mb-2 block" htmlFor="email">
                  {t('booking.email')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-none border-2 border-slate-200 focus:border-primary bg-slate-50 p-4 font-body focus:ring-0 focus:outline-none transition-colors"
                  data-testid="booking-email-input"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="font-heading uppercase text-slate-500 text-sm mb-2 block" htmlFor="phone">
                  {t('booking.phone')}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-none border-2 border-slate-200 focus:border-primary bg-slate-50 p-4 font-body focus:ring-0 focus:outline-none transition-colors"
                  data-testid="booking-phone-input"
                />
              </div>

              {/* Date */}
              <div>
                <label className="font-heading uppercase text-slate-500 text-sm mb-2 block" htmlFor="date">
                  {t('booking.date')}
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full rounded-none border-2 border-slate-200 focus:border-primary bg-slate-50 p-4 font-body focus:ring-0 focus:outline-none transition-colors"
                  data-testid="booking-date-input"
                />
              </div>

              {/* Booking Type */}
              <div>
                <label className="font-heading uppercase text-slate-500 text-sm mb-2 block" htmlFor="booking_type">
                  {t('booking.bookingType')}
                </label>
                <select
                  id="booking_type"
                  name="booking_type"
                  value={formData.booking_type}
                  onChange={handleChange}
                  className="w-full rounded-none border-2 border-slate-200 focus:border-primary bg-slate-50 p-4 font-body focus:ring-0 focus:outline-none transition-colors"
                  data-testid="booking-type-select"
                >
                  <option value="lesson">{t('booking.lesson')}</option>
                  <option value="rental">{t('booking.rental')}</option>
                </select>
              </div>

              {/* Conditional Fields for Lesson */}
              {formData.booking_type === 'lesson' && (
                <>
                  <div>
                    <label className="font-heading uppercase text-slate-500 text-sm mb-2 block" htmlFor="lesson_type">
                      {t('booking.lessonType')}
                    </label>
                    <select
                      id="lesson_type"
                      name="lesson_type"
                      value={formData.lesson_type}
                      onChange={handleChange}
                      className="w-full rounded-none border-2 border-slate-200 focus:border-primary bg-slate-50 p-4 font-body focus:ring-0 focus:outline-none transition-colors"
                      data-testid="lesson-type-select"
                    >
                      <option value="beginner">{t('booking.beginner')}</option>
                      <option value="intermediate">{t('booking.intermediate')}</option>
                      <option value="advanced">{t('booking.advanced')}</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-heading uppercase text-slate-500 text-sm mb-2 block" htmlFor="group_size">
                      {t('booking.groupSize')}
                    </label>
                    <select
                      id="group_size"
                      name="group_size"
                      value={formData.group_size}
                      onChange={handleChange}
                      className="w-full rounded-none border-2 border-slate-200 focus:border-primary bg-slate-50 p-4 font-body focus:ring-0 focus:outline-none transition-colors"
                      data-testid="group-size-select"
                    >
                      <option value="private">{t('booking.private')}</option>
                      <option value="small">{t('booking.small')}</option>
                      <option value="large">{t('booking.large')}</option>
                    </select>
                  </div>
                </>
              )}

              {/* Conditional Fields for Rental */}
              {formData.booking_type === 'rental' && (
                <div>
                  <label className="font-heading uppercase text-slate-500 text-sm mb-2 block" htmlFor="equipment_type">
                    {t('booking.equipmentType')}
                  </label>
                  <select
                    id="equipment_type"
                    name="equipment_type"
                    value={formData.equipment_type}
                    onChange={handleChange}
                    className="w-full rounded-none border-2 border-slate-200 focus:border-primary bg-slate-50 p-4 font-body focus:ring-0 focus:outline-none transition-colors"
                    data-testid="equipment-type-select"
                  >
                    <option value="skis">{t('booking.skis')}</option>
                    <option value="snowboard">{t('booking.snowboard')}</option>
                    <option value="full_package">{t('booking.fullPackage')}</option>
                  </select>
                </div>
              )}

              {/* Status Message */}
              {status.message && (
                <div
                  className={`p-4 border-2 font-body text-sm ${
                    status.type === 'success'
                      ? 'bg-green-50 border-green-200 text-green-800'
                      : 'bg-red-50 border-red-200 text-red-800'
                  }`}
                  data-testid="booking-status-message"
                >
                  {status.message}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white hover:bg-blue-600 rounded-none transform skew-x-[-10deg] px-8 py-4 font-heading text-lg font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-[4px_4px_0px_0px_rgba(10,25,47,1)] disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="booking-submit-btn"
              >
                <span className="block transform skew-x-[10deg]">
                  {loading ? (language === 'en' ? 'Submitting...' : 'Изпращане...') : t('booking.submit')}
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}