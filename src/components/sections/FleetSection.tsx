import React, { useState } from 'react';
import { Users, Briefcase, Check, Eye, ArrowRight } from 'lucide-react';
import { FLEET_VEHICLES } from '../../data/fleetData';
import type { Vehicle, VehicleCategory } from '../../types/limo';

interface FleetSectionProps {
  selectedCategory: VehicleCategory;
  onCategoryChange: (cat: VehicleCategory) => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
  onInspectVehicle: (vehicle: Vehicle) => void;
}

const CATEGORIES: VehicleCategory[] = [
  'All',
  'Stretch Limousines',
  'Executive Sedans',
  'Luxury SUVs',
  'VIP Sprinters',
];

export const FleetSection: React.FC<FleetSectionProps> = ({
  selectedCategory,
  onCategoryChange,
  onSelectVehicle,
  onInspectVehicle,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filteredVehicles =
    selectedCategory === 'All'
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.category === selectedCategory);

  return (
    <section id="fleet" className="section-padding" style={{ background: 'var(--bg-obsidian)' }}>
      <div className="container">
        <div className="section-header" style={{ marginBottom: '36px' }}>
          <div className="eyebrow">The Digital Showroom</div>
          <h2 className="section-title">
            Our <span className="gold-gradient-text">Signature Fleet</span>
          </h2>
          <p className="section-subtitle">
            Showroom-maintained vehicles with formally attired, vetted chauffeurs.
          </p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter fleet by vehicle category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-tab ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="fleet-grid">
          {filteredVehicles.map((vehicle) => {
            const showInterior = hoveredId === vehicle.id && vehicle.interiorImage !== vehicle.image;

            return (
              <article
                key={vehicle.id}
                className="fleet-card"
                onMouseEnter={() => setHoveredId(vehicle.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="fleet-img-wrap">
                  <img
                    src={showInterior ? vehicle.interiorImage : vehicle.image}
                    alt={`${vehicle.name} ${showInterior ? 'interior' : 'exterior'}`}
                    loading="lazy"
                  />
                  {vehicle.badge && <span className="fleet-badge">{vehicle.badge}</span>}
                </div>

                <div className="fleet-body">
                  <div className="fleet-category">{vehicle.category}</div>
                  <h3 className="fleet-title">{vehicle.name}</h3>
                  <p className="fleet-tagline">{vehicle.tagline}</p>

                  <div className="fleet-specs-bar">
                    <span className="fleet-spec-item">
                      <Users size={15} color="#d4af37" />
                      <span>Up to {vehicle.passengers} Guests</span>
                    </span>
                    <span className="fleet-spec-item">
                      <Briefcase size={15} color="#d4af37" />
                      <span>{vehicle.luggage} Luggage</span>
                    </span>
                  </div>

                  <ul className="fleet-amenities">
                    {vehicle.amenities.slice(0, 3).map((amenity) => (
                      <li key={amenity}>
                        <Check size={14} color="#d4af37" style={{ flexShrink: 0 }} />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="fleet-footer">
                    <div>
                      <div className="fleet-price">
                        ${vehicle.hourlyRate}
                        <span> / hr</span>
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        {vehicle.minHours}h min • ${vehicle.airportFlatRate} airport flat
                      </div>
                    </div>

                    <div className="fleet-card-actions">
                      <button
                        type="button"
                        className="btn-secondary"
                        style={{ padding: '10px 14px', fontSize: '0.82rem' }}
                        onClick={() => onInspectVehicle(vehicle)}
                        title="View interior & specifications"
                      >
                        <Eye size={15} />
                        <span>Specs</span>
                      </button>
                      <button
                        type="button"
                        className="btn-primary"
                        style={{ padding: '10px 16px', fontSize: '0.82rem' }}
                        onClick={() => onSelectVehicle(vehicle)}
                      >
                        <span>Select</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
