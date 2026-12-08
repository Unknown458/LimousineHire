import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/servicesData';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="section-padding"
      style={{
        background: 'var(--bg-alabaster)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container" style={{ maxWidth: '860px' }}>
        <div className="section-header">
          <div className="eyebrow">Concierge Answers</div>
          <h2 className="section-title">
            Frequently Asked <span className="gold-gradient-text">Questions</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gap: '12px' }}>
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                style={{
                  background: 'var(--bg-charcoal)',
                  border: `1px solid ${isOpen ? 'var(--border-gold)' : 'var(--border-subtle)'}`,
                  borderRadius: '14px',
                  overflow: 'hidden',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    padding: '20px 24px',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-ivory)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    textAlign: 'left',
                    fontSize: '1.02rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={18}
                    color="#d4af37"
                    style={{
                      flexShrink: 0,
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </button>

                {isOpen && (
                  <div
                    style={{
                      padding: '0 24px 20px',
                      color: 'var(--text-silver)',
                      fontSize: '0.94rem',
                      lineHeight: 1.65,
                    }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
