import React from 'react';
import {
  Crown,
  Plane,
  Briefcase,
  Sparkles,
  GraduationCap,
  Wine,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICE_OCCASIONS } from '../../data/servicesData';
import type { ServiceOccasion, VehicleCategory } from '../../types/limo';

interface ServicesSectionProps {
  onSelectCategoryFromService: (category: Exclude<VehicleCategory, 'All'>) => void;
}

const ICON_MAP: Record<ServiceOccasion['iconName'], React.ReactNode> = {
  Crown: <Crown size={22} />,
  Plane: <Plane size={22} />,
  Briefcase: <Briefcase size={22} />,
  Sparkles: <Sparkles size={22} />,
  GraduationCap: <GraduationCap size={22} />,
  Wine: <Wine size={22} />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectCategoryFromService,
}) => {
  return (
    <section
      id="services"
      className="section-padding"
      style={{
        background: 'var(--bg-alabaster)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Tailored Experiences</div>
          <h2 className="section-title">
            Bespoke Services for Every <span className="gold-gradient-text">Milestone</span>
          </h2>
          <p className="section-subtitle">
            Whether walking down the aisle, boarding a private jet, or hosting international
            executives, our chauffeurs orchestrate every detail.
          </p>
        </div>

        <div className="services-grid">
          {SERVICE_OCCASIONS.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{ICON_MAP[service.iconName]}</div>
              <h3>{service.title}</h3>
              <div className="service-sub">{service.subtitle}</div>
              <p>{service.description}</p>

              <div className="service-tags" style={{ marginBottom: '18px' }}>
                {service.highlights.map((tag) => (
                  <span key={tag} className="service-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onSelectCategoryFromService(service.recommendedCategory)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: 'var(--gold-dark)',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  marginTop: 'auto',
                }}
              >
                <span>View {service.recommendedCategory}</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
