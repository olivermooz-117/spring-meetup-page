export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-content">
        <p className="eyebrow">Community Event · Nairobi 2026</p>
        <h1>Spring Meetup</h1>
        <p className="subtitle">
          A full-day gathering for developers who love building modern web apps,
          exploring AI tools, and meeting other builders.
        </p>
        <div className="hero-meta">
          <span>📅 Saturday, 18 April 2026</span>
          <span>🕒 10:00 AM – 4:30 PM</span>
          <span>📍 Nairobi Innovation Hub</span>
        </div>
        <div className="hero-buttons">
          <a href="#register" className="btn-primary large">Reserve free spot</a>
          <a href="#schedule" className="btn-secondary large">View Schedule</a>
        </div>
      </div>

      <style>{`
        .hero {
          background: linear-gradient(135deg, #14532d 0%, #166534 40%, #16a34a 100%);
          color: white;
          padding: 8rem 1.5rem 6rem;
          text-align: center;
        }
        .hero-content {
          max-width: 800px;
          margin: 0 auto;
        }
        .eyebrow {
          font-size: 0.875rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          opacity: 0.9;
          margin-bottom: 1rem;
        }
        .hero h1 {
          font-size: clamp(3rem, 9vw, 4.8rem);
          font-weight: 800;
          line-height: 1.05;
          margin-bottom: 1.25rem;
        }
        .subtitle {
          font-size: 1.2rem;
          opacity: 0.95;
          max-width: 540px;
          margin: 0 auto 2rem;
        }
        .hero-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 1.5rem;
          justify-content: center;
          margin-bottom: 2.75rem;
          font-weight: 500;
        }
        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .btn-primary {
          background: white;
          color: #15803d;
          font-weight: 600;
          padding: 0.7rem 1.4rem;
          border-radius: 999px;
          text-decoration: none;
        }
        .btn-primary.large {
          padding: 1rem 2rem;
          font-size: 1.05rem;
        }
        .btn-secondary {
          background: transparent;
          color: white;
          font-weight: 600;
          padding: 0.95rem 1.9rem;
          border-radius: 999px;
          text-decoration: none;
          border: 2px solid rgba(255,255,255,0.4);
        }
        @media (max-width: 768px) {
          .hero-meta {
            flex-direction: column;
            gap: 0.6rem;
          }
        }
      `}</style>
    </header>
  )
}
