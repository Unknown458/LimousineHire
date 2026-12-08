import React from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { PACKAGES } from '../../data/servicesData';
import type { PackageDeal } from '../../types/limo';

interface PackagesSectionProps {
  onSelectPackage: (pkg: PackageDeal) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectPackage }) => {
  return (
    <section id="packages" className="section-padding" style={{ background: 'var(--bg-obsidian)' }}>
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Transparent Pricing</div>
          <h2 className="section-title">
            Signature <span className="gold-gradient-text">Charter Packages</span>
          </h2>
          <p className="section-subtitle">
            Curated all-inclusive tiers with zero surprise surcharges. Customize any package with
            floral ribbons, red carpet rollout, or extra hours.
          </p>
        </div>

        <div className="packages-grid">
          {PACKAGES.map((pkg) => (
            <div key={pkg.id} className={`package-card ${pkg.popular ? 'popular' : ''}`}>
              {pkg.popular && (
                <div className="popular-ribbon">
                  <Sparkles size={11} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                  Most Popular
                </div>
              )}

              <div
                style={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  color: 'var(--gold-primary)',
                  fontWeight: 600,
                  marginBottom: '6px',
                }}
              >
                {pkg.tier}
              </div>

              <h3 style={{ fontSize: '1.85rem', margin: '0 0 8px' }}>{pkg.name}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-silver)', margin: '0 0 22px' }}>
                {pkg.description}
              </p>

              <div
                style={{
                  padding: '16px 0',
                  borderTop: '1px solid var(--border-subtle)',
                  borderBottom: '1px solid var(--border-subtle)',
                  marginBottom: '22px',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2.5rem',
                    fontWeight: 700,
                    color: 'var(--gold-dark)',
                    lineHeight: 1,
                  }}
                >
                  ${pkg.price}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {pkg.durationLabel}
                </div>
              </div>

              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 28px',
                  display: 'grid',
                  gap: '12px',
                }}
              >
                {pkg.inclusions.map((inc) => (
                  <li
                    key={inc}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      fontSize: '0.9rem',
                      color: 'var(--text-silver)',
                    }}
                  >
                    <Check size={16} color="#d4af37" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={pkg.popular ? 'btn-primary' : 'btn-secondary'}
                style={{ width: '100%', marginTop: 'auto' }}
                onClick={() => onSelectPackage(pkg)}
              >
                <span>Reserve {pkg.name}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
