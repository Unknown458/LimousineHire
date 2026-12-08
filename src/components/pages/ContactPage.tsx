import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Crown,
  Plane,
} from 'lucide-react';

interface ContactPageProps {
  onNavigateBooking: () => void;
  onNavigateGallery: () => void;
}

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  inquiryType: string;
  eventDate: string;
  message: string;
}

const INITIAL_CONTACT_FORM: ContactFormState = {
  fullName: '',
  email: '',
  phone: '',
  inquiryType: 'Wedding & Bridal Limousine',
  eventDate: '',
  message: '',
};

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigateBooking,
  onNavigateGallery,
}) => {
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT_FORM);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please provide your name, email address, and inquiry details.');
      return;
    }
    setError(null);
    const ref = `CC-INQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(ref);
  };

  return (
    <div id="top">
      {/* Editorial Hero */}
      <section className="subpage-hero">
        <div className="container" style={{ textAlign: 'center', maxWidth: '840px' }}>
          <div className="eyebrow">
            <Crown size={14} />
            <span>24/7 Private Concierge &amp; Dispatch</span>
          </div>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)' }}>
            Connect With Our <span className="gold-gradient-text">Chauffeur Desk</span>
          </h1>
          <p className="section-subtitle" style={{ maxWidth: '640px', margin: '0 auto' }}>
            Whether planning a multi-vehicle wedding motorcade, a diplomatic FBO tarmac pickup, or a
            bespoke evening charter, our senior dispatchers are on standby around the clock.
          </p>

          <div className="subpage-hero-stats">
            <div className="subpage-stat-item">
              <span className="subpage-stat-value">&lt; 15 Min</span>
              <span className="subpage-stat-label">Concierge Reply SLA</span>
            </div>
            <div className="subpage-stat-item">
              <span className="subpage-stat-value">24 / 7</span>
              <span className="subpage-stat-label">Live Dispatch Desk</span>
            </div>
            <div className="subpage-stat-item">
              <span className="subpage-stat-value">365 Days</span>
              <span className="subpage-stat-label">All-Weather Readiness</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Channels & Split Form */}
      <section className="section-padding" style={{ background: '#ffffff' }}>
        <div className="container">
          {/* 4 Direct Concierge Channel Cards */}
          <div className="contact-channels-grid">
            <a href="tel:+18005550199" className="contact-channel-card">
              <div className="contact-icon-badge">
                <Phone size={20} />
              </div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gold-dark)' }}>
                24/7 Dispatch Hotline
              </div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-ivory)' }}>
                +1 (800) 555-0199
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-silver)' }}>
                Speak directly with our senior duty dispatcher for immediate bookings.
              </p>
            </a>

            <a href="mailto:concierge@limousinehire.com" className="contact-channel-card">
              <div className="contact-icon-badge">
                <Mail size={20} />
              </div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gold-dark)' }}>
                Concierge Email
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-ivory)', wordBreak: 'break-word' }}>
                concierge@limousinehire.com
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-silver)' }}>
                Send itineraries, flight manifests, or wedding schedules for bespoke quotes.
              </p>
            </a>

            <a
              href="https://wa.me/18005550199?text=Hello%20Limousine%20Hire%2C%20I%20would%20like%20to%20inquire%20about%20a%20limousine%20booking."
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel-card"
            >
              <div className="contact-icon-badge">
                <MessageCircle size={20} />
              </div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gold-dark)' }}>
                WhatsApp VIP Desk
              </div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-ivory)' }}>
                Instant Live Chat
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-silver)' }}>
                Quick availability checks, photo requests, and real-time chauffeur updates.
              </p>
            </a>

            <div className="contact-channel-card">
              <div className="contact-icon-badge">
                <MapPin size={20} />
              </div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gold-dark)' }}>
                Flagship Lounge &amp; FBO
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-ivory)' }}>
                100 Sovereign Boulevard
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-silver)' }}>
                Sandton Financial District &amp; Private International Airport FBOs.
              </p>
            </div>
          </div>

          {/* Split Form & Dispatch Details */}
          <div className="contact-split-grid">
            {/* Left: Concierge Inquiry Form */}
            <div className="contact-form-card">
              {submittedRef ? (
                <div style={{ textAlign: 'center', padding: '28px 12px' }}>
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      background: 'rgba(150, 24, 42, 0.08)',
                      color: 'var(--crimson-primary)',
                      display: 'grid',
                      placeItems: 'center',
                      margin: '0 auto 18px',
                    }}
                  >
                    <CheckCircle2 size={32} />
                  </div>
                  <div className="eyebrow" style={{ marginBottom: '8px' }}>
                    Inquiry Reference: {submittedRef}
                  </div>
                  <h2 style={{ fontSize: '2.1rem', margin: '0 0 12px' }}>
                    Concierge Request Received
                  </h2>
                  <p style={{ color: 'var(--text-silver)', maxWidth: '480px', margin: '0 auto 24px' }}>
                    Thank you, <strong>{form.fullName}</strong>. Our duty concierge has received
                    your inquiry for <strong>{form.inquiryType}</strong> and will respond to{' '}
                    <strong>{form.email}</strong> within 15 minutes.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => {
                        setSubmittedRef(null);
                        setForm(INITIAL_CONTACT_FORM);
                      }}
                    >
                      <span>Send Another Inquiry</span>
                    </button>
                    <button type="button" className="btn-secondary" onClick={onNavigateBooking}>
                      <span>Go to Instant Booking</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="eyebrow" style={{ marginBottom: '8px' }}>
                    Bespoke Request Form
                  </div>
                  <h2 style={{ fontSize: '2rem', margin: '0 0 8px' }}>
                    Send a Concierge Message
                  </h2>
                  <p style={{ color: 'var(--text-silver)', margin: '0 0 26px', fontSize: '0.94rem' }}>
                    Share your event date, preferred vehicle style, or multi-stop itinerary and
                    we will prepare a tailored proposal.
                  </p>

                  {error && (
                    <div
                      role="alert"
                      style={{
                        padding: '12px 16px',
                        borderRadius: '10px',
                        background: 'rgba(150, 24, 42, 0.08)',
                        border: '1px solid var(--crimson-primary)',
                        color: 'var(--crimson-dark)',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        marginBottom: '18px',
                      }}
                    >
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="form-grid" style={{ gap: '18px' }}>
                    <div className="form-row-2">
                      <div className="field-group">
                        <label className="field-label" htmlFor="contact-name">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          className="field-input"
                          placeholder="e.g. Victoria Sterling"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          required
                        />
                      </div>

                      <div className="field-group">
                        <label className="field-label" htmlFor="contact-email">
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          className="field-input"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-row-2">
                      <div className="field-group">
                        <label className="field-label" htmlFor="contact-phone">
                          Phone / WhatsApp
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          className="field-input"
                          placeholder="+1 (555) 000-0000"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                      </div>

                      <div className="field-group">
                        <label className="field-label" htmlFor="contact-date">
                          Preferred Event Date
                        </label>
                        <input
                          id="contact-date"
                          type="date"
                          className="field-input"
                          value={form.eventDate}
                          onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="field-group">
                      <label className="field-label" htmlFor="contact-type">
                        Occasion / Inquiry Type
                      </label>
                      <select
                        id="contact-type"
                        className="field-select"
                        value={form.inquiryType}
                        onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                      >
                        <option value="Wedding & Bridal Limousine">Wedding &amp; Bridal Limousine</option>
                        <option value="Corporate & Diplomatic Roadshow">Corporate &amp; Diplomatic Roadshow</option>
                        <option value="Private Aviation & Airport FBO">Private Aviation &amp; Airport FBO</option>
                        <option value="Matric Dance & Red-Carpet Gala">Matric Dance &amp; Red-Carpet Gala</option>
                        <option value="Custom Multi-Vehicle Motorcade">Custom Multi-Vehicle Motorcade</option>
                      </select>
                    </div>

                    <div className="field-group">
                      <label className="field-label" htmlFor="contact-message">
                        Itinerary, Pickup Details &amp; Special Requests *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        className="field-textarea"
                        placeholder="Tell us about your pickup/drop-off venues, passenger count, ribbon colors, or champagne preferences..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        style={{ resize: 'vertical' }}
                        required
                      />
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '14px', paddingTop: '6px' }}>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <ShieldCheck size={15} color="#96182a" />
                        <span>Strict NDA &amp; VIP Privacy Guaranteed</span>
                      </span>

                      <button type="submit" className="btn-primary">
                        <Send size={16} />
                        <span>Send Concierge Request</span>
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>

            {/* Right: Dispatch & Coverage Info */}
            <aside style={{ display: 'grid', gap: '20px' }}>
              <div className="contact-info-card">
                <div className="eyebrow" style={{ marginBottom: '8px' }}>
                  Dispatch Operations
                </div>
                <h3 style={{ fontSize: '1.65rem', margin: '0 0 14px' }}>
                  Always On Standby
                </h3>

                <div style={{ display: 'grid', gap: '14px', fontSize: '0.92rem', color: 'var(--text-silver)' }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <Clock size={18} color="#96182a" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <strong style={{ color: 'var(--text-ivory)', display: 'block' }}>
                        24/7/365 Operations
                      </strong>
                      <span>Chauffeurs arrive 15 minutes prior to scheduled pickup with live GPS tracking.</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <Plane size={18} color="#96182a" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <strong style={{ color: 'var(--text-ivory)', display: 'block' }}>
                        Primary Coverage Zones
                      </strong>
                      <span>Sandton, Rosebank, Pretoria Diplomatic Quarter, International Airport FBOs &amp; Winelands Venues.</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <ShieldCheck size={18} color="#96182a" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <strong style={{ color: 'var(--text-ivory)', display: 'block' }}>
                        Vetted Uniformed Chauffeurs
                      </strong>
                      <span>White-glove protocol, defensive driving certified, and full commercial passenger liability.</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="contact-form-card" style={{ padding: '26px' }}>
                <h4 style={{ fontSize: '1.35rem', margin: '0 0 8px' }}>
                  Prefer an Instant Quote?
                </h4>
                <p style={{ margin: '0 0 18px', fontSize: '0.9rem', color: 'var(--text-silver)' }}>
                  Use our live fare calculator to select your vehicle, hours, and red-carpet add-ons,
                  or browse our real fleet photos &amp; film first.
                </p>
                <div style={{ display: 'grid', gap: '10px' }}>
                  <button type="button" className="btn-primary" onClick={onNavigateBooking} style={{ width: '100%' }}>
                    <span>Open Instant Booking</span>
                    <ArrowRight size={16} />
                  </button>
                  <button type="button" className="btn-secondary" onClick={onNavigateGallery} style={{ width: '100%' }}>
                    <span>View Fleet Gallery &amp; Film</span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
