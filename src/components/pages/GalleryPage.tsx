import React, { useState, useEffect } from 'react';
import {
  Film,
  Images,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Check,
  Sparkles,
  PhoneCall,
} from 'lucide-react';
import {
  ALL_GALLERY_MEDIA,
  GALLERY_CATEGORY_DETAILS,
  SHOWCASE_VIDEO,
} from '../../data/galleryData';
import type { GalleryCategory, GalleryItem } from '../../types/limo';

interface GalleryPageProps {
  onBookFeaturedLimo: () => void;
  onNavigateContact: () => void;
}

const FILTER_TABS: GalleryCategory[] = [
  'All',
  'Exterior & Red Carpet',
  'Interior & Bar',
  'Celebrations',
  'Executive Fleet',
];

export const GalleryPage: React.FC<GalleryPageProps> = ({
  onBookFeaturedLimo,
  onNavigateContact,
}) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxItems, setLightboxItems] = useState<GalleryItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null || lightboxItems.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % lightboxItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + lightboxItems.length) % lightboxItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, lightboxItems.length]);

  const openLightbox = (items: GalleryItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  const activeLightboxItem =
    lightboxIndex !== null ? lightboxItems[lightboxIndex] ?? null : null;

  const visibleCategorySections =
    activeCategory === 'All'
      ? GALLERY_CATEGORY_DETAILS
      : GALLERY_CATEGORY_DETAILS.filter((c) => c.category === activeCategory);

  return (
    <div id="top">
      {/* Editorial Hero */}
      <section className="subpage-hero">
        <div className="container" style={{ textAlign: 'center', maxWidth: '860px' }}>
          <div className="eyebrow">
            <Sparkles size={14} />
            <span>Curated Visual Archive &amp; Showcase Film</span>
          </div>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)' }}>
            Inside the <span className="gold-gradient-text">Limousine Hire</span> Experience
          </h1>
          <p className="section-subtitle" style={{ maxWidth: '660px', margin: '0 auto' }}>
            Explore every angle of our pearl-white Mercedes stretch limousine, custom crimson-and-ivory
            lounge, and flagship executive fleet—organized by category.
          </p>

          <div className="subpage-hero-stats">
            <div className="subpage-stat-item">
              <span className="subpage-stat-value">{ALL_GALLERY_MEDIA.length}</span>
              <span className="subpage-stat-label">Real Fleet Photos</span>
            </div>
            <div className="subpage-stat-item">
              <span className="subpage-stat-value">1 HD</span>
              <span className="subpage-stat-label">Showcase Film</span>
            </div>
            <div className="subpage-stat-item">
              <span className="subpage-stat-value">{GALLERY_CATEGORY_DETAILS.length}</span>
              <span className="subpage-stat-label">Curated Categories</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Showcase & Category-Wise Gallery */}
      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          {/* Featured Film Theater */}
          <div style={{ marginBottom: '64px' }}>
            <div className="gallery-category-header">
              <div>
                <div className="eyebrow" style={{ marginBottom: '6px' }}>
                  <Film size={14} />
                  <span>Featured Motion Showcase</span>
                </div>
                <h2 style={{ fontSize: '2.1rem', margin: 0 }}>
                  Showcase <span className="gold-gradient-text">Film Theater</span>
                </h2>
              </div>
              <span className="gallery-category-count">
                <Film size={13} />
                <span>1 Feature Video</span>
              </span>
            </div>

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
                  Live Fleet Walkthrough
                </div>
                <h3 style={{ fontSize: '1.95rem', margin: 0, lineHeight: 1.15 }}>
                  {SHOWCASE_VIDEO.title}
                </h3>
                <p style={{ color: 'var(--text-silver)', margin: 0, fontSize: '0.96rem' }}>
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
                    <span>LED Crystal Champagne Bar &amp; Starlight Mirror Ceiling</span>
                  </li>
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <button type="button" className="btn-primary" onClick={onBookFeaturedLimo}>
                    <span>Book This Limousine</span>
                    <ArrowRight size={16} />
                  </button>
                  <button type="button" className="btn-secondary" onClick={onNavigateContact}>
                    <PhoneCall size={15} />
                    <span>Ask Concierge</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Category Filter Toolbar */}
          <div className="gallery-toolbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Images size={18} color="#96182a" />
              <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-ivory)' }}>
                Browse by Category
              </span>
            </div>

            <div
              className="filter-tabs"
              role="tablist"
              aria-label="Filter gallery by category"
              style={{ margin: 0 }}
            >
              {FILTER_TABS.map((category) => (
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
                  {category === 'All' ? 'All Categories' : category}
                </button>
              ))}
            </div>
          </div>

          {/* Category-Wise Sections */}
          {visibleCategorySections.map((sectionMeta) => {
            const categoryItems = ALL_GALLERY_MEDIA.filter(
              (item) => item.category === sectionMeta.category
            );

            return (
              <div key={sectionMeta.category} className="gallery-category-section">
                <div className="gallery-category-header">
                  <div>
                    <div className="eyebrow" style={{ marginBottom: '6px' }}>
                      <span>{sectionMeta.tagline}</span>
                    </div>
                    <h2 style={{ fontSize: '2.05rem', margin: '0 0 6px' }}>
                      {sectionMeta.category}
                    </h2>
                    <p style={{ margin: 0, color: 'var(--text-silver)', fontSize: '0.95rem', maxWidth: '640px' }}>
                      {sectionMeta.description}
                    </p>
                  </div>

                  <span className="gallery-category-count">
                    <Images size={13} />
                    <span>
                      {categoryItems.length}{' '}
                      {categoryItems.length === 1 ? 'Photo' : 'Photos'}
                    </span>
                  </span>
                </div>

                <div className="gallery-bento-grid">
                  {categoryItems.map((item, idx) => {
                    const isFeatured = idx === 0 && categoryItems.length >= 3;
                    return (
                      <div
                        key={item.id}
                        className={`gallery-bento-card ${isFeatured ? 'featured-span' : ''}`}
                        role="button"
                        tabIndex={0}
                        onClick={() => openLightbox(categoryItems, idx)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            openLightbox(categoryItems, idx);
                          }
                        }}
                      >
                        <span className="media-type-pill">{item.category}</span>
                        <img src={item.src} alt={item.title} loading="lazy" />
                        <div className="gallery-card-caption">
                          <div>
                            <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>
                              {item.title}
                            </div>
                            <div
                              style={{
                                fontSize: '0.82rem',
                                color: 'rgba(255,255,255,0.82)',
                                marginTop: '2px',
                              }}
                            >
                              {item.caption}
                            </div>
                          </div>
                          <Maximize2 size={17} color="#ffffff" style={{ flexShrink: 0 }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Bottom Luxury CTA */}
          <div
            style={{
              marginTop: '32px',
              padding: '44px 36px',
              borderRadius: 'var(--radius-lg)',
              background:
                'linear-gradient(135deg, rgba(150, 24, 42, 0.06) 0%, rgba(212, 175, 55, 0.1) 100%)',
              border: '1px solid var(--border-gold)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
            }}
          >
            <div style={{ maxWidth: '620px' }}>
              <div className="eyebrow" style={{ marginBottom: '8px' }}>
                Ready for Your Red-Carpet Moment?
              </div>
              <h3 style={{ fontSize: '2rem', margin: '0 0 8px' }}>
                Reserve the Exact Limousine Shown Above
              </h3>
              <p style={{ margin: 0, color: 'var(--text-silver)' }}>
                Lock in your preferred date, floral ribbon styling, and chilled champagne bar
                service in under two minutes.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <button type="button" className="btn-primary" onClick={onBookFeaturedLimo}>
                <span>Proceed to Booking</span>
                <ArrowRight size={16} />
              </button>
              <button type="button" className="btn-secondary" onClick={onNavigateContact}>
                <span>Contact Concierge</span>
              </button>
            </div>
          </div>
        </div>
      </section>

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
                    (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length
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
                  setLightboxIndex((lightboxIndex + 1) % lightboxItems.length)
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

            <div
              style={{
                padding: '20px 26px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: 'var(--crimson-primary)',
                    fontWeight: 700,
                  }}
                >
                  {activeLightboxItem.category} ({lightboxIndex + 1} /{' '}
                  {lightboxItems.length})
                </div>
                <h4 style={{ fontSize: '1.45rem', margin: '2px 0 4px' }}>
                  {activeLightboxItem.title}
                </h4>
                <p
                  style={{
                    margin: 0,
                    color: 'var(--text-silver)',
                    fontSize: '0.9rem',
                  }}
                >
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
    </div>
  );
};
