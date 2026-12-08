import React from 'react';
import { ShieldCheck, Clock, Award, Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/servicesData';

const PILLARS = [
  {
    icon: <ShieldCheck size={22} />,
    title: 'Vetted & Licensed Chauffeurs',
    desc: 'Every chauffeur undergoes rigorous background checks, defensive driving certification, and white-glove etiquette training.',
  },
  {
    icon: <Clock size={22} />,
    title: '15-Minute Early Staging',
    desc: 'We never cut it close. Your chauffeur arrives staged and immaculate at least 15–30 minutes before your scheduled departure.',
  },
  {
    icon: <Award size={22} />,
    title: 'Showroom Interior Guarantee',
    desc: 'From plush crimson-and-white stretch lounges to crystal champagne bars, our vehicles match the exact photography you book.',
  },
];

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section
      id="why-us"
      className="section-padding"
      style={{
        background: 'var(--bg-obsidian)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">The Sovereign Standard</div>
          <h2 className="section-title">
            Why Discerning Clients <span className="gold-gradient-text">Choose Us</span>
          </h2>
          <p className="section-subtitle">
            Luxury is more than a badge on the grille—it is reliability, discretion, and
            unforgettable hospitality from the moment the door opens.
          </p>
        </div>

        <div className="services-grid" style={{ marginBottom: '64px' }}>
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="service-card">
              <div className="service-icon">{pillar.icon}</div>
              <h3>{pillar.title}</h3>
              <p style={{ marginBottom: 0 }}>{pillar.desc}</p>
            </div>
          ))}
        </div>

        <div className="services-grid">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              style={{
                margin: 0,
                background: 'var(--bg-charcoal)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div style={{ display: 'flex', gap: '4px' }}>
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} size={15} fill="#d4af37" color="#d4af37" />
                  ))}
                </div>
                <Quote size={20} color="rgba(212, 175, 55, 0.35)" />
              </div>

              <p style={{ fontSize: '0.95rem', color: 'var(--text-ivory)', margin: '0 0 20px', flex: 1 }}>
                “{item.quote}”
              </p>

              <footer style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '14px' }}>
                <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{item.clientName}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--gold-primary)' }}>
                  {item.roleOrEvent} • {item.vehicleUsed}
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
