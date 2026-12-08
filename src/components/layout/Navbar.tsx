import React, { useState, useEffect } from 'react';
import { Crown, Phone, Menu, X, CalendarCheck } from 'lucide-react';
import type { PageView } from '../../types/limo';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView, sectionId?: string) => void;
  onReserveClick: () => void;
}

const NAV_ITEMS: Array<{ label: string; page: PageView; sectionId?: string }> = [
  { label: 'Home', page: 'home' },
  { label: 'Fleet', page: 'home', sectionId: 'fleet' },
  { label: 'Gallery & Film', page: 'gallery' },
  { label: 'Services', page: 'home', sectionId: 'services' },
  { label: 'Packages', page: 'home', sectionId: 'packages' },
  { label: 'Contact', page: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onReserveClick,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent,
    item: { page: PageView; sectionId?: string }
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(item.page, item.sectionId);
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#top"
          className="brand-logo"
          aria-label="Limousine Hire Home"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('home');
          }}
        >
          <div className="brand-mark">
            <Crown size={20} strokeWidth={1.8} />
          </div>
          <div>
            <div className="brand-name">Limousine Hire</div>
            <div className="brand-sub">Luxury Chauffeur Service</div>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.page === 'gallery' && currentPage === 'gallery') ||
              (item.page === 'contact' && currentPage === 'contact') ||
              (item.page === 'home' && !item.sectionId && currentPage === 'home');
            return (
              <a
                key={item.label}
                href={item.sectionId ? `#${item.sectionId}` : `/${item.page === 'home' ? '' : item.page}`}
                className={`nav-link ${isActive ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, item)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <a href="tel:+18005550199" className="dispatch-pill" title="24/7 Chauffeur Dispatch">
            <span className="dispatch-dot" />
            <Phone size={14} />
            <span>24/7 Dispatch</span>
          </a>

          <button type="button" className="btn-primary" onClick={onReserveClick} style={{ padding: '10px 20px', fontSize: '0.84rem' }}>
            <CalendarCheck size={16} />
            <span>Book Now</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          style={{
            background: '#ffffff',
            borderBottom: '1px solid var(--border-subtle)',
            padding: '18px 24px 26px',
            display: 'grid',
            gap: '14px',
          }}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.sectionId ? `#${item.sectionId}` : `/${item.page === 'home' ? '' : item.page}`}
              className="nav-link"
              onClick={(e) => handleNavClick(e, item)}
              style={{ fontSize: '1.05rem', padding: '6px 0' }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:+18005550199"
            className="btn-secondary"
            onClick={() => setMobileOpen(false)}
            style={{ width: '100%' }}
          >
            <Phone size={16} />
            <span>Call 24/7 Dispatch: +1 (800) 555-0199</span>
          </a>
        </div>
      )}
    </header>
  );
};
