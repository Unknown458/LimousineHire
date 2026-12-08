import React from 'react';
import { Crown, Phone, Mail, MapPin, ShieldCheck, Clock } from 'lucide-react';
import type { PageView } from '../../types/limo';

interface FooterProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent, page: PageView, sectionId?: string) => {
    e.preventDefault();
    onNavigate(page, sectionId);
  };

  return (
    <footer
      style={{
        background: 'var(--bg-alabaster)',
        borderTop: '1px solid var(--border-subtle)',
        padding: '72px 0 36px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '40px',
            marginBottom: '48px',
          }}
        >
          <div>
            <div className="brand-logo" style={{ marginBottom: '16px' }}>
              <div className="brand-mark">
                <Crown size={20} strokeWidth={1.8} />
              </div>
              <div>
                <div className="brand-name">Limousine Hire</div>
                <div className="brand-sub">Luxury Chauffeur Service</div>
              </div>
            </div>
            <p style={{ color: 'var(--text-silver)', fontSize: '0.9rem', margin: '0 0 18px' }}>
              Bespoke white stretch limousines, Mercedes-Maybach sedans, and VIP airport chauffeur
              services tailored for weddings, matric dances, and executive roadshows.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--gold-dark)', fontSize: '0.84rem', fontWeight: 600 }}>
              <ShieldCheck size={16} />
              <span>Fully Licensed, Insured &amp; Vetted Chauffeurs</span>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '1.2rem', margin: '0 0 16px', color: 'var(--text-ivory)' }}>
              Navigation
            </h4>
            <div style={{ display: 'grid', gap: '10px', fontSize: '0.9rem', color: 'var(--text-silver)' }}>
              <a href="#fleet" onClick={(e) => handleLink(e, 'home', 'fleet')}>Our Luxury Fleet</a>
              <a href="/gallery" onClick={(e) => handleLink(e, 'gallery')}>Film &amp; Category Gallery</a>
              <a href="#services" onClick={(e) => handleLink(e, 'home', 'services')}>Occasions &amp; Services</a>
              <a href="#packages" onClick={(e) => handleLink(e, 'home', 'packages')}>Signature Packages</a>
              <a href="#booking" onClick={(e) => handleLink(e, 'home', 'booking')}>Instant Reservation</a>
              <a href="/contact" onClick={(e) => handleLink(e, 'contact')}>Contact Concierge</a>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '1.2rem', margin: '0 0 16px', color: 'var(--text-ivory)' }}>
              Signature Fleet
            </h4>
            <div style={{ display: 'grid', gap: '10px', fontSize: '0.9rem', color: 'var(--text-silver)' }}>
              <a href="#fleet">Mercedes S-Class Royal Stretch</a>
              <a href="#fleet">Mercedes-Maybach S680</a>
              <a href="#fleet">Cadillac Escalade ESV Platinum</a>
              <a href="#fleet">Mercedes Sprinter Jet Lounge</a>
              <a href="#fleet">Lincoln Signature Stretch</a>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '1.2rem', margin: '0 0 16px', color: 'var(--text-ivory)' }}>
              24/7 Concierge Dispatch
            </h4>
            <div style={{ display: 'grid', gap: '12px', fontSize: '0.9rem', color: 'var(--text-silver)' }}>
              <a href="tel:+18005550199" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Phone size={15} color="#d4af37" />
                <span>+1 (800) 555-0199</span>
              </a>
              <a href="mailto:concierge@limousinehire.com" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail size={15} color="#d4af37" />
                <span>concierge@limousinehire.com</span>
              </a>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={15} color="#d4af37" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>100 Sovereign Boulevard, Sandton &amp; International Airport FBOs</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Clock size={15} color="#d4af37" />
                <span>Open 24 Hours / 365 Days</span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
          }}
        >
          <span>© {new Date().getFullYear()} Limousine Hire. All rights reserved.</span>
          <span>Red Carpet Arrivals • Corporate Aviation • Bespoke Charters</span>
        </div>
      </div>
    </footer>
  );
};
