import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function GalleryPage() {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    'https://images.unsplash.com/photo-1768469242608-4a4c48b9941b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHw0fHx3aW50ZXIlMjBtb3VudGFpbiUyMHNjZW5pYyUyMHZpZXclMjBsYW5kc2NhcGV8ZW58MHx8fHwxNzc0NDQ5NTYzfDA&ixlib=rb-4.1.0&q=85',
    'https://images.pexels.com/photos/36561754/pexels-photo-36561754.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    'https://images.unsplash.com/photo-1703885879371-2c9b43cda9ae?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODh8MHwxfHNlYXJjaHwzfHxza2llciUyMGNhcnZpbmclMjBzbm93JTIwc2xvcGV8ZW58MHx8fHwxNzc0NDQ5NTYwfDA&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1742238861378-26a1839441a1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHw0fHxoYXBweSUyMHNraSUyMGxlc3NvbiUyMGdyb3VwJTIwc25vd3xlbnwwfHx8fDE3NzQ0NDk1NjJ8MA&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1708516607353-5b206d7198f4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxzbm93Ym9hcmRlciUyMGp1bXBpbmclMjBtb3VudGFpbiUyMGJsdWUlMjBza3l8ZW58MHx8fHwxNzc0NDQ5NTU4fDA&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1631779202803-7f1415c87a9d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHNraSUyMGxlc3NvbiUyMGdyb3VwJTIwc25vd3xlbnwwfHx8fDE3NzQ0NDk1NjJ8MA&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1702299116663-10551462ff79?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODh8MHwxfHNlYXJjaHw0fHxza2llciUyMGNhcnZpbmclMjBzbm93JTIwc2xvcGV8ZW58MHx8fHwxNzc0NDQ5NTYxfDA&ixlib=rb-4.1.0&q=85',
    'https://images.unsplash.com/photo-1771271949592-e5506041a88f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxzbm93Ym9hcmRlciUyMGp1bXBpbmclMjBtb3VudGFpbiUyMGJsdWUlMjBza3l8ZW58MHx8fHwxNzc0NDQ5NTU4fDA&ixlib=rb-4.1.0&q=85'
  ];

  return (
    <div className="bg-white" data-testid="gallery-page">
      {/* Header */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-blue-600 via-primary to-accent relative overflow-hidden" data-testid="gallery-header">
        <div className="absolute inset-0 bg-secondary/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading text-5xl md:text-7xl font-black uppercase tracking-tight text-white mb-6 drop-shadow-lg"
            data-testid="gallery-title"
          >
            {t('gallery.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-body text-xl md:text-2xl font-bold text-white/95"
            data-testid="gallery-subtitle"
          >
            {t('gallery.subtitle')}
          </motion.p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 md:py-32" data-testid="gallery-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 md:columns-3 gap-4 space-y-4">
            {galleryImages.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="break-inside-avoid cursor-pointer group overflow-hidden"
                onClick={() => setSelectedImage(img)}
                data-testid={`gallery-image-${idx}`}
              >
                <img
                  src={img}
                  alt={`Gallery ${idx + 1}`}
                  className="w-full h-auto group-hover:scale-110 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          data-testid="gallery-lightbox"
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-primary transition-colors"
            onClick={() => setSelectedImage(null)}
            data-testid="close-lightbox-btn"
          >
            <X size={40} />
          </button>
          <img
            src={selectedImage}
            alt="Selected"
            className="max-w-full max-h-full object-contain"
            data-testid="lightbox-image"
          />
        </div>
      )}
    </div>
  );
}