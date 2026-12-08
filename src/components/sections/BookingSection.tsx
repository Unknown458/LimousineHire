import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  Copy,
  Check,
  Calendar,
  MapPin,
  Plane,
  Users,
} from 'lucide-react';
import { FLEET_VEHICLES, BOOKING_ADDONS } from '../../data/fleetData';
import type {
  BookingFormState,
  BookingConfirmation,
  TripType,
} from '../../types/limo';

interface BookingSectionProps {
  formState: BookingFormState;
  onChange: React.Dispatch<React.SetStateAction<BookingFormState>>;
}

const TRIP_TYPES: TripType[] = [
  'Wedding & Event',
  'Hourly Charter',
  'Airport Transfer',
  'Point-to-Point',
];

const STEPS = [
  { num: 1, label: 'Itinerary' },
  { num: 2, label: 'Vehicle' },
  { num: 3, label: 'White-Glove' },
  { num: 4, label: 'Confirm' },
] as const;

export const BookingSection: React.FC<BookingSectionProps> = ({ formState, onChange }) => {
  const [step, setStep] = useState<number>(1);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const selectedVehicle = useMemo(
    () => FLEET_VEHICLES.find((v) => v.id === formState.vehicleId) ?? FLEET_VEHICLES[0],
    [formState.vehicleId]
  );

  const pricing = useMemo(() => {
    const isFlatTransfer =
      formState.tripType === 'Airport Transfer' || formState.tripType === 'Point-to-Point';
    const effectiveHours = Math.max(formState.hours, selectedVehicle.minHours);
    const baseFare = isFlatTransfer
      ? selectedVehicle.airportFlatRate
      : selectedVehicle.hourlyRate * effectiveHours;

    const addOnsTotal = BOOKING_ADDONS.filter((a) =>
      formState.selectedAddOns.includes(a.id)
    ).reduce((sum, item) => sum + item.price, 0);

    return {
      baseFare,
      addOnsTotal,
      total: baseFare + addOnsTotal,
      deposit: Math.round((baseFare + addOnsTotal) * 0.3),
      effectiveHours,
      isFlatTransfer,
    };
  }, [formState.tripType, formState.hours, formState.selectedAddOns, selectedVehicle]);

  const toggleAddOn = (id: string) => {
    onChange((prev) => ({
      ...prev,
      selectedAddOns: prev.selectedAddOns.includes(id)
        ? prev.selectedAddOns.filter((item) => item !== id)
        : [...prev.selectedAddOns, id],
    }));
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmation({
      referenceId: `LIMO-${randomCode}`,
      createdAt: new Date().toLocaleString(),
      estimatedTotal: pricing.total,
      vehicleName: selectedVehicle.name,
      booking: formState,
    });
  };

  const handleCopyRef = () => {
    if (!confirmation) return;
    navigator.clipboard?.writeText(confirmation.referenceId);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const resetBooking = () => {
    setConfirmation(null);
    setStep(1);
  };

  return (
    <section
      id="booking"
      className="section-padding"
      style={{
        background: 'var(--bg-alabaster)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Instant Reservation Engine</div>
          <h2 className="section-title">
            Reserve Your <span className="gold-gradient-text">Chauffeur</span>
          </h2>
          <p className="section-subtitle">
            Select your itinerary, choose your vehicle, customize red-carpet extras, and receive an
            instant reservation reference.
          </p>
        </div>

        {confirmation ? (
          <div
            style={{
              maxWidth: '760px',
              margin: '0 auto',
              background: 'var(--bg-charcoal)',
              border: '1px solid var(--gold-primary)',
              borderRadius: 'var(--radius-lg)',
              padding: '42px 32px',
              textAlign: 'center',
              boxShadow: 'var(--shadow-gold)',
            }}
          >
            <CheckCircle2 size={54} color="#22c55e" style={{ marginBottom: '14px' }} />
            <div className="eyebrow" style={{ justifyContent: 'center' }}>
              Reservation Confirmed
            </div>
            <h3 style={{ fontSize: '2.2rem', margin: '0 0 10px' }}>
              We Look Forward to Driving You, {confirmation.booking.fullName || 'Guest'}
            </h3>
            <p style={{ color: 'var(--text-silver)', maxWidth: '540px', margin: '0 auto 24px' }}>
              Our 24/7 dispatch team has received your itinerary for the{' '}
              <strong style={{ color: 'var(--gold-light)' }}>{confirmation.vehicleName}</strong>. A
              concierge coordinator will confirm chauffeur assignment shortly.
            </p>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 22px',
                borderRadius: '12px',
                background: 'rgba(212, 175, 55, 0.1)',
                border: '1px solid var(--border-gold)',
                marginBottom: '28px',
              }}
            >
              <span style={{ fontSize: '0.82rem', color: 'var(--text-silver)' }}>
                Reference ID:
              </span>
              <strong style={{ fontSize: '1.2rem', letterSpacing: '0.08em', color: 'var(--gold-light)' }}>
                {confirmation.referenceId}
              </strong>
              <button
                type="button"
                onClick={handleCopyRef}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--gold-primary)',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
                title="Copy Reference ID"
              >
                {copiedRef ? <Check size={16} color="#22c55e" /> : <Copy size={16} />}
              </button>
            </div>

            <div
              style={{
                textAlign: 'left',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '14px',
                padding: '20px 24px',
                display: 'grid',
                gap: '10px',
                fontSize: '0.9rem',
                marginBottom: '28px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Service Type</span>
                <span>{confirmation.booking.tripType}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Pickup</span>
                <span>{confirmation.booking.pickupLocation || 'To Be Confirmed'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Destination</span>
                <span>{confirmation.booking.dropoffLocation || 'As Directed'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Date &amp; Time</span>
                <span>
                  {confirmation.booking.pickupDate || 'Flexible'} at{' '}
                  {confirmation.booking.pickupTime || 'TBD'}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: '10px',
                  marginTop: '4px',
                  fontWeight: 700,
                  color: 'var(--gold-dark)',
                }}
              >
                <span>Estimated Total</span>
                <span>${confirmation.estimatedTotal}</span>
              </div>
            </div>

            <button type="button" className="btn-secondary" onClick={resetBooking}>
              Book Another Journey
            </button>
          </div>
        ) : (
          <div className="booking-shell">
            <div className="booking-main">
              <div className="step-pills" role="tablist" aria-label="Booking steps">
                {STEPS.map((s) => (
                  <button
                    key={s.num}
                    type="button"
                    className={`step-pill ${step === s.num ? 'active' : ''} ${
                      step > s.num ? 'completed' : ''
                    }`}
                    onClick={() => setStep(s.num)}
                  >
                    <span>0{s.num}</span>
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>

              {step === 1 && (
                <div className="form-grid">
                  <div className="field-group">
                    <span className="field-label">Service Mode</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {TRIP_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          className={`filter-tab ${formState.tripType === type ? 'active' : ''}`}
                          style={{ padding: '8px 14px', fontSize: '0.82rem' }}
                          onClick={() => onChange((prev) => ({ ...prev, tripType: type }))}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="field-group">
                      <label className="field-label" htmlFor="bk-pickup">
                        Pickup Location
                      </label>
                      <input
                        id="bk-pickup"
                        type="text"
                        className="field-input"
                        placeholder="Hotel, residence, or airport terminal"
                        value={formState.pickupLocation}
                        onChange={(e) =>
                          onChange((prev) => ({ ...prev, pickupLocation: e.target.value }))
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label className="field-label" htmlFor="bk-dropoff">
                        Drop-off / Venue
                      </label>
                      <input
                        id="bk-dropoff"
                        type="text"
                        className="field-input"
                        placeholder="Wedding venue, gala, or destination"
                        value={formState.dropoffLocation}
                        onChange={(e) =>
                          onChange((prev) => ({ ...prev, dropoffLocation: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="field-group">
                      <label className="field-label" htmlFor="bk-date">
                        Pickup Date
                      </label>
                      <input
                        id="bk-date"
                        type="date"
                        className="field-input"
                        value={formState.pickupDate}
                        onChange={(e) =>
                          onChange((prev) => ({ ...prev, pickupDate: e.target.value }))
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label className="field-label" htmlFor="bk-time">
                        Pickup Time
                      </label>
                      <input
                        id="bk-time"
                        type="time"
                        className="field-input"
                        value={formState.pickupTime}
                        onChange={(e) =>
                          onChange((prev) => ({ ...prev, pickupTime: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="field-group">
                      <label className="field-label" htmlFor="bk-passengers">
                        Passengers
                      </label>
                      <input
                        id="bk-passengers"
                        type="number"
                        min={1}
                        max={12}
                        className="field-input"
                        value={formState.passengers}
                        onChange={(e) =>
                          onChange((prev) => ({
                            ...prev,
                            passengers: Math.max(1, Number(e.target.value) || 1),
                          }))
                        }
                      />
                    </div>

                    {formState.tripType === 'Airport Transfer' ? (
                      <div className="field-group">
                        <label className="field-label" htmlFor="bk-flight">
                          Flight Number (For Live Tracking)
                        </label>
                        <input
                          id="bk-flight"
                          type="text"
                          className="field-input"
                          placeholder="e.g., BA 055 / EK 762"
                          value={formState.flightNumber}
                          onChange={(e) =>
                            onChange((prev) => ({ ...prev, flightNumber: e.target.value }))
                          }
                        />
                      </div>
                    ) : (
                      <div className="field-group">
                        <label className="field-label" htmlFor="bk-hours">
                          Charter Duration (Hours)
                        </label>
                        <input
                          id="bk-hours"
                          type="number"
                          min={selectedVehicle.minHours}
                          max={24}
                          className="field-input"
                          value={formState.hours}
                          onChange={(e) =>
                            onChange((prev) => ({
                              ...prev,
                              hours: Math.max(1, Number(e.target.value) || 3),
                            }))
                          }
                        />
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
                    <button type="button" className="btn-primary" onClick={() => setStep(2)}>
                      <span>Next: Choose Vehicle</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="form-grid">
                  <div style={{ display: 'grid', gap: '12px' }}>
                    {FLEET_VEHICLES.map((v) => {
                      const isSelected = v.id === selectedVehicle.id;
                      const fitsPassengers = v.passengers >= formState.passengers;

                      return (
                        <div
                          key={v.id}
                          onClick={() =>
                            onChange((prev) => ({
                              ...prev,
                              vehicleId: v.id,
                              hours: Math.max(prev.hours, v.minHours),
                            }))
                          }
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              onChange((prev) => ({ ...prev, vehicleId: v.id }));
                            }
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '16px',
                            padding: '14px',
                            borderRadius: '14px',
                            border: `1px solid ${
                              isSelected ? 'var(--gold-primary)' : 'var(--border-subtle)'
                            }`,
                            background: isSelected
                              ? 'rgba(212, 175, 55, 0.08)'
                              : 'rgba(255, 255, 255, 0.02)',
                            cursor: 'pointer',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                            <img
                              src={v.image}
                              alt={v.name}
                              style={{
                                width: '84px',
                                height: '58px',
                                objectFit: 'cover',
                                borderRadius: '8px',
                              }}
                            />
                            <div>
                              <div style={{ fontWeight: 600, fontSize: '1rem' }}>{v.name}</div>
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-silver)' }}>
                                Up to {v.passengers} guests • {v.luggage} bags
                                {!fitsPassengers && (
                                  <span style={{ color: '#f87171', marginLeft: '8px' }}>
                                    (Exceeds capacity for {formState.passengers})
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontWeight: 700, color: 'var(--gold-light)', fontSize: '1.1rem' }}>
                              ${pricing.isFlatTransfer ? v.airportFlatRate : v.hourlyRate}
                              <span style={{ fontSize: '0.75rem', fontWeight: 400, color: 'var(--text-muted)' }}>
                                {pricing.isFlatTransfer ? ' flat' : '/hr'}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
                    <button type="button" className="btn-secondary" onClick={() => setStep(1)}>
                      <ArrowLeft size={16} />
                      <span>Back</span>
                    </button>
                    <button type="button" className="btn-primary" onClick={() => setStep(3)}>
                      <span>Next: White-Glove Extras</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="form-grid">
                  <div style={{ display: 'grid', gap: '10px' }}>
                    {BOOKING_ADDONS.map((addon) => {
                      const active = formState.selectedAddOns.includes(addon.id);
                      return (
                        <div
                          key={addon.id}
                          className={`addon-item ${active ? 'selected' : ''}`}
                          onClick={() => toggleAddOn(addon.id)}
                          role="checkbox"
                          aria-checked={active}
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              toggleAddOn(addon.id);
                            }
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '2px' }}>
                              {addon.label}
                            </div>
                            <div style={{ fontSize: '0.82rem', color: 'var(--text-silver)' }}>
                              {addon.description}
                            </div>
                          </div>
                          <div
                            style={{
                              fontWeight: 700,
                              color: active ? 'var(--gold-light)' : 'var(--text-silver)',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            +${addon.price}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="field-group" style={{ marginTop: '6px' }}>
                    <label className="field-label" htmlFor="bk-notes">
                      Chauffeur &amp; Event Preferences
                    </label>
                    <textarea
                      id="bk-notes"
                      rows={3}
                      className="field-textarea"
                      placeholder="e.g., Ribbon color preference, photo stop locations, quiet executive ride, or favorite playlist..."
                      value={formState.chauffeurNotes}
                      onChange={(e) =>
                        onChange((prev) => ({ ...prev, chauffeurNotes: e.target.value }))
                      }
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
                    <button type="button" className="btn-secondary" onClick={() => setStep(2)}>
                      <ArrowLeft size={16} />
                      <span>Back</span>
                    </button>
                    <button type="button" className="btn-primary" onClick={() => setStep(4)}>
                      <span>Next: Guest Details</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <form onSubmit={handleConfirm} className="form-grid">
                  <div className="field-group">
                    <label className="field-label" htmlFor="bk-name">
                      Lead Passenger Full Name *
                    </label>
                    <input
                      id="bk-name"
                      required
                      type="text"
                      className="field-input"
                      placeholder="Your full name"
                      value={formState.fullName}
                      onChange={(e) =>
                        onChange((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-row-2">
                    <div className="field-group">
                      <label className="field-label" htmlFor="bk-email">
                        Email for Itinerary *
                      </label>
                      <input
                        id="bk-email"
                        required
                        type="email"
                        className="field-input"
                        placeholder="you@example.com"
                        value={formState.email}
                        onChange={(e) =>
                          onChange((prev) => ({ ...prev, email: e.target.value }))
                        }
                      />
                    </div>
                    <div className="field-group">
                      <label className="field-label" htmlFor="bk-phone">
                        Mobile / WhatsApp Number *
                      </label>
                      <input
                        id="bk-phone"
                        required
                        type="tel"
                        className="field-input"
                        placeholder="+1 (555) 000-0000"
                        value={formState.phone}
                        onChange={(e) =>
                          onChange((prev) => ({ ...prev, phone: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px 14px',
                      borderRadius: '10px',
                      background: 'rgba(22, 163, 74, 0.08)',
                      border: '1px solid rgba(22, 163, 74, 0.25)',
                      fontSize: '0.84rem',
                      color: '#15803d',
                    }}
                  >
                    <ShieldCheck size={18} style={{ flexShrink: 0 }} />
                    <span>
                      Free cancellation up to 24h prior for transfers. Only 30% deposit (${pricing.deposit})
                      required upon dispatch confirmation.
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
                    <button type="button" className="btn-secondary" onClick={() => setStep(3)}>
                      <ArrowLeft size={16} />
                      <span>Back</span>
                    </button>
                    <button type="submit" className="btn-primary">
                      <Sparkles size={16} />
                      <span>Confirm Reservation</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            <aside className="booking-summary-aside" aria-label="Live Quote Summary">
              <div className="eyebrow" style={{ marginBottom: '10px' }}>
                Live Charter Summary
              </div>
              <h4 style={{ fontSize: '1.45rem', margin: '0 0 14px' }}>{selectedVehicle.name}</h4>
              <img
                src={selectedVehicle.image}
                alt={selectedVehicle.name}
                style={{
                  width: '100%',
                  height: '138px',
                  objectFit: 'cover',
                  borderRadius: '12px',
                  border: '1px solid var(--border-subtle)',
                  marginBottom: '18px',
                }}
              />

              <div style={{ display: 'grid', gap: '10px', fontSize: '0.86rem', color: 'var(--text-silver)', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Plane size={14} color="#d4af37" />
                  <span>{formState.tripType}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={14} color="#d4af37" />
                  <span>{formState.pickupLocation || 'Pickup location pending'}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Calendar size={14} color="#d4af37" />
                  <span>
                    {formState.pickupDate || 'Date pending'} • {formState.pickupTime || 'Time TBD'}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Users size={14} color="#d4af37" />
                  <span>
                    {formState.passengers} Guests ({pricing.isFlatTransfer ? 'Flat Transfer' : `${pricing.effectiveHours} Hours`})
                  </span>
                </div>
              </div>

              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '18px',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'grid',
                  gap: '8px',
                  fontSize: '0.9rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-silver)' }}>
                  <span>
                    {pricing.isFlatTransfer
                      ? 'Flat Transfer Rate'
                      : `Charter (${pricing.effectiveHours}h × $${selectedVehicle.hourlyRate})`}
                  </span>
                  <span>${pricing.baseFare}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-silver)' }}>
                  <span>White-Glove Add-Ons ({formState.selectedAddOns.length})</span>
                  <span>${pricing.addOnsTotal}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: 'var(--gold-dark)',
                    paddingTop: '10px',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <span>Estimated Total</span>
                  <span>${pricing.total}</span>
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  Includes uniformed chauffeur, fuel &amp; complimentary chilled water.
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
};
