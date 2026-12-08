import React, { useState } from 'react';
import { X, Users, Briefcase, Check, ArrowRight } from 'lucide-react';
import type { Vehicle } from '../../types/limo';

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onBookVehicle: (vehicle: Vehicle) => void;
}

export const VehicleDetailModal: React.FC<VehicleDetailModalProps> = ({
  vehicle,
  onClose,
  onBookVehicle,
}) => {
  const [viewMode, setViewMode] = useState<'exterior' | 'interior'>('exterior');

  if (!vehicle) return null;

  const activeImage =
    viewMode === 'interior' && vehicle.interiorImage ? vehicle.interiorImage : vehicle.image;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${vehicle.name} details`}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ position: 'relative', height: '320px', background: 'var(--bg-alabaster)' }}>
          <img
            src={activeImage}
            alt={`${vehicle.name} ${viewMode}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close vehicle details"
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.92)',
              border: '1px solid var(--border-gold)',
              color: 'var(--text-ivory)',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>

          {vehicle.interiorImage !== vehicle.image && (
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                display: 'flex',
                gap: '8px',
              }}
            >
              <button
                type="button"
                className={`filter-tab ${viewMode === 'exterior' ? 'active' : ''}`}
                style={{ padding: '7px 14px', fontSize: '0.78rem' }}
                onClick={() => setViewMode('exterior')}
              >
                Exterior View
              </button>
              <button
                type="button"
                className={`filter-tab ${viewMode === 'interior' ? 'active' : ''}`}
                style={{ padding: '7px 14px', fontSize: '0.78rem' }}
                onClick={() => setViewMode('interior')}
              >
                Interior Lounge
              </button>
            </div>
          )}
        </div>

        <div style={{ padding: '28px 32px' }}>
          <div className="fleet-category">{vehicle.category}</div>
          <h3 style={{ fontSize: '2rem', margin: '4px 0 8px' }}>{vehicle.name}</h3>
          <p style={{ color: 'var(--text-silver)', margin: '0 0 22px', fontSize: '0.96rem' }}>
            {vehicle.description}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '12px',
              padding: '16px',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid var(--border-subtle)',
              marginBottom: '22px',
              fontSize: '0.84rem',
            }}
          >
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Capacity</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                <Users size={14} color="#d4af37" />
                <span>{vehicle.passengers} Passengers</span>
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Luggage</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                <Briefcase size={14} color="#d4af37" />
                <span>{vehicle.luggage} Suitcases</span>
              </div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Exterior</div>
              <div style={{ marginTop: '4px' }}>{vehicle.specifications.exteriorColor}</div>
            </div>
            <div>
              <div style={{ color: 'var(--text-muted)' }}>Interior Trim</div>
              <div style={{ marginTop: '4px' }}>{vehicle.specifications.interiorTrim}</div>
            </div>
          </div>

          <h4 style={{ fontSize: '1.2rem', margin: '0 0 12px' }}>Onboard Amenities</h4>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: '10px',
              marginBottom: '26px',
            }}
          >
            {vehicle.amenities.map((a) => (
              <div key={a} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: 'var(--text-silver)' }}>
                <Check size={14} color="#d4af37" />
                <span>{a}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              paddingTop: '18px',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <div>
              <div className="fleet-price">
                ${vehicle.hourlyRate}
                <span> / hour ({vehicle.minHours}h min)</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Flat airport transfer rate: ${vehicle.airportFlatRate}
              </div>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onBookVehicle(vehicle);
                onClose();
              }}
            >
              <span>Reserve This Vehicle</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
