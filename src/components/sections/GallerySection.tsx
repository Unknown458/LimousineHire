import React, { useState, useEffect } from 'react';
import {
  Film,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Check,
} from 'lucide-react';
import { GALLERY_ITEMS, SHOWCASE_VIDEO } from '../../data/galleryData';
import type { GalleryCategory, GalleryItem } from '../../types/limo';

interface GallerySectionProps {
  onBookFeaturedLimo: () => void;
  onOpenFullGallery?: () => void;
}

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Exterior & Red Carpet',
  'Interior & Bar',
  'Celebrations',
];

export const GallerySection: React.FC<GallerySectionProps> = ({
  onBookFeaturedLimo,
  onOpenFullGallery,
}) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems: GalleryItem[] =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="section-padding"
      style={{
        background: 'var(--bg-alabaster)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        <div className="section-header" style={{ marginBottom: '36px' }}>
          <div className="eyebrow">
            <Film size={14} />
            <span>Real Fleet Film &amp; Gallery</span>
          </div>
          <h2 className="section-title">
            See Our <span className="gold-gradient-text">Actual Limousine</span>
          </h2>
          <p className="section-subtitle">
            Real video &amp; photography of our white Mercedes stretch limousine and red-carpet
            events.
          </p>
        </div>

        {/* Featured Client Video Showcase */}
        <div className="video-showcase-grid">
          <div className="video-player-frame">
            <video
              controls
              playsInline
              preload="metadata"
              poster={SHOWCASE_VIDEO.poster}
              aria-label={SHOWCASE_VIDEO.title}
            >
              <source src={SHOWCASE_VIDEO.src} type="video/mp4" />
              Your browser does not support HTML5 video playback.
            </video>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="eyebrow" style={{ marginBottom: 0 }}>
              Featured Showcase Film
            </div>
            <h3 style={{ fontSize: '1.95rem', margin: 0, lineHeight: 1.15 }}>
              {SHOWCASE_VIDEO.title}
            </h3>
            <p style={{ color: 'var(--text-silver)', margin: 0, fontSize: '0.95rem' }}>
              {SHOWCASE_VIDEO.subtitle}
            </p>

            <ul className="fleet-amenities" style={{ margin: '4px 0 8px' }}>
              <li>
                <Check size={15} color="#96182a" />
                <span>Pearl White Exterior with Bridal Floral Ribbons</span>
              </li>
              <li>
                <Check size={15} color="#96182a" />
                <span>Crimson &amp; Ivory Wrap-Around Leather Seating</span>
              </li>
              <li>
                <Check size={15} color="#96182a" />
                <span>LED Champagne Bar, Ice Buckets &amp; Starlight Mirror Ceiling</span>
              </li>
            </ul>

            <div>
              <button type="button" className="btn-primary" onClick={onBookFeaturedLimo}>
                <span>Book This Exact Limousine</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Tabs for Real Photos */}
        <div className="filter-tabs" role="tablist" aria-label="Filter gallery photos">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-tab ${activeCategory === category ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(category);
                setLightboxIndex(null);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* 9 Real Client Photos Grid */}
        <div className="gallery-grid">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className="gallery-card"
              role="button"
              tabIndex={0}
              onClick={() => setLightboxIndex(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxIndex(idx);
                }
              }}
            >
              <img src={item.src} alt={item.title} loading="lazy" />
              <div className="gallery-card-caption">
                <div>
                  <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#f0d780', fontWeight: 700 }}>
                    {item.category}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.96rem' }}>{item.title}</div>
                </div>
                <Maximize2 size={16} color="#ffffff" style={{ flexShrink: 0 }} />
              </div>
            </div>
          ))}
        </div>

        {onOpenFullGallery && (
          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <button type="button" className="btn-secondary" onClick={onOpenFullGallery}>
              <span>Open Full Category-Wise Gallery &amp; Film Page</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="modal-card"
            style={{ maxWidth: '940px', overflow: 'hidden' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ position: 'relative', background: '#131722' }}>
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                style={{
                  width: '100%',
                  maxHeight: '72vh',
                  objectFit: 'contain',
                  display: 'block',
                  margin: '0 auto',
                }}
              />

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                style={{
                  position: 'absolute',
                  top: '14px',
                  right: '14px',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.92)',
                  border: 'none',
                  color: '#131722',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={20} />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                  )
                }
                aria-label="Previous photo"
                style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.9)',
                  border: 'none',
                  color: '#131722',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <ChevronLeft size={22} />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                }
                aria-label="Next photo"
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.9)',
                  border: 'none',
                  color: '#131722',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div style={{ padding: '20px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--crimson-primary)', fontWeight: 700 }}>
                  {activeLightboxItem.category} ({lightboxIndex + 1} / {filteredItems.length})
                </div>
                <h4 style={{ fontSize: '1.45rem', margin: '2px 0 4px' }}>{activeLightboxItem.title}</h4>
                <p style={{ margin: 0, color: 'var(--text-silver)', fontSize: '0.9rem' }}>
                  {activeLightboxItem.caption}
                </p>
              </div>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setLightboxIndex(null);
                  onBookFeaturedLimo();
                }}
              >
                <span>Reserve This Limo</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
