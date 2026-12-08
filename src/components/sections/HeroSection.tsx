import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  PlayCircle,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { TripType } from '../../types/limo';

interface HeroSectionProps {
  onQuickQuoteSubmit: (params: {
    tripType: TripType;
    pickupLocation: string;
    dropoffLocation: string;
    pickupDate: string;
  }) => void;
  onExploreFleet: () => void;
}

const HERO_SLIDES = [
  {
    src: '/images/hero-limo.jpg',
    eyebrow: 'Red Carpet Arrivals',
    title: 'Arrive in Royal Prestige.',
    subtitle: 'Pearl-white stretch limousines & uniformed chauffeurs.',
  },
  {
    src: '/images/limo-interior.jpg',
    eyebrow: 'Bespoke Lounge Cabins',
    title: 'First-Class Cabin Luxury.',
    subtitle: 'Quilted leather seating, crystal champagne bars & ambient lighting.',
  },
  {
    src: '/images/executive-sedan.jpg',
    eyebrow: 'Executive & Diplomatic',
    title: 'Whisper-Quiet Precision.',
    subtitle: 'Mercedes-Maybach S680 sedans for C-suite roadshows & VIPs.',
  },
  {
    src: '/images/vip-suv.jpg',
    eyebrow: 'Private Aviation & Groups',
    title: 'Seamless Tarmac Transfers.',
    subtitle: 'Escalade ESV & Sprinter VIP lounges with real-time flight tracking.',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onQuickQuoteSubmit,
  onExploreFleet,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [tripType, setTripType] = useState<TripType>('Wedding & Event');
  const [pickupLocation, setPickupLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickQuoteSubmit({
      tripType,
      pickupLocation,
      dropoffLocation: '',
      pickupDate,
    });
  };

  const activeSlide = HERO_SLIDES[slideIndex];

  return (
    <section id="top" className="hero-carousel-full">
      {/* Full-width auto-changing background slides */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.src}
          className={`hero-full-slide ${idx === slideIndex ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.src})` }}
          aria-hidden={idx !== slideIndex}
        />
      ))}

      <div className="hero-full-scrim" aria-hidden="true" />

      <div className="container hero-full-inner">
        <div className="hero-full-copy">
          <div className="eyebrow" style={{ color: '#f0d780' }}>
            <Sparkles size={14} />
            <span>{activeSlide.eyebrow}</span>
          </div>

          <h1 className="hero-title" style={{ color: '#ffffff' }}>
            {activeSlide.title}
          </h1>

          <p
            className="hero-desc"
            style={{ color: 'rgba(255, 255, 255, 0.88)', marginBottom: '26px' }}
          >
            {activeSlide.subtitle}
          </p>

          <div className="hero-ctas" style={{ marginBottom: '28px' }}>
            <a href="#booking" className="btn-primary">
              <span>Reserve Chauffeur</span>
              <ArrowRight size={17} />
            </a>
            <a
              href="#gallery"
              className="btn-secondary"
              style={{
                background: 'rgba(255, 255, 255, 0.14)',
                borderColor: 'rgba(255, 255, 255, 0.4)',
                color: '#ffffff',
                backdropFilter: 'blur(8px)',
              }}
            >
              <PlayCircle size={17} />
              <span>Real Client Gallery &amp; Film</span>
            </a>
            <button
              type="button"
              onClick={onExploreFleet}
              style={{
                background: 'none',
                border: 'none',
                color: '#f0d780',
                fontWeight: 600,
                fontSize: '0.92rem',
                cursor: 'pointer',
                padding: '0 8px',
                textDecoration: 'underline',
                textUnderlineOffset: '5px',
              }}
            >
              View Fleet
            </button>
          </div>

          {/* Carousel Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                aria-label="Previous hero slide"
                className="hero-nav-circle"
                onClick={() =>
                  setSlideIndex(
                    (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Next hero slide"
                className="hero-nav-circle"
                onClick={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', gap: '6px' }}>
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  aria-label={`Go to ${slide.title}`}
                  className={`carousel-dot ${idx === slideIndex ? 'active' : ''}`}
                  onClick={() => setSlideIndex(idx)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Sleek Floating White Quick Quote Bar */}
        <form onSubmit={handleSubmit} className="hero-quote-bar">
          <div className="field-group">
            <label className="field-label" htmlFor="hero-trip-type">
              Occasion
            </label>
            <select
              id="hero-trip-type"
              className="field-select"
              value={tripType}
              onChange={(e) => setTripType(e.target.value as TripType)}
            >
              <option value="Wedding & Event">Wedding &amp; Red Carpet</option>
              <option value="Hourly Charter">Matric / VIP Charter</option>
              <option value="Airport Transfer">Airport VIP Transfer</option>
              <option value="Point-to-Point">Executive Point-to-Point</option>
            </select>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="hero-pickup">
              Pickup Location
            </label>
            <input
              id="hero-pickup"
              type="text"
              className="field-input"
              placeholder="Hotel, residence, or airport"
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="hero-date">
              Event Date
            </label>
            <input
              id="hero-date"
              type="date"
              className="field-input"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ height: '46px', whiteSpace: 'nowrap' }}
          >
            <span>Instant Quote</span>
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </section>
  );
};
