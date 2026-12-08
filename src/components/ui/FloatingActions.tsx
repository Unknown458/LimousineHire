import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';

interface FloatingActionsProps {
  onQuickBook: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onQuickBook }) => {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: '22px',
        right: '22px',
        zIndex: 45,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      <a
        href="tel:+18005550199"
        title="Call 24/7 Chauffeur Dispatch"
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          background: '#ffffff',
          border: '1px solid var(--border-gold)',
          color: 'var(--gold-dark)',
          display: 'grid',
          placeItems: 'center',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <Phone size={19} />
      </a>
      <button
        type="button"
        onClick={onQuickBook}
        title="Instant Quote & Concierge"
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #e0bd52, #b8891e)',
          border: '1px solid var(--gold-primary)',
          color: '#ffffff',
          display: 'grid',
          placeItems: 'center',
          cursor: 'pointer',
          boxShadow: 'var(--shadow-gold)',
        }}
      >
        <MessageSquare size={19} />
      </button>
    </div>
  );
};
