export default function Navbar() {
  return (
    <nav className="nav">
      <div className="logo">🌱 Spring Meetup</div>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#schedule">Schedule</a>
        <a href="#speakers">Speakers</a>
        <a href="#register" className="btn-primary">Get Tickets</a>
      </div>

      <style>{`
        .nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1100px;
          margin: 0 auto;
          padding: 1.25rem 1.5rem;
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          z-index: 10;
        }
        .logo {
          font-weight: 700;
          font-size: 1.25rem;
          color: white;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 1.75rem;
        }
        .nav-links a {
          color: rgba(255,255,255,0.9);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
        }
        .nav-links a:hover {
          color: white;
        }
        .btn-primary {
          background: white;
          color: #15803d;
          font-weight: 600;
          padding: 0.6rem 1.3rem;
          border-radius: 999px;
          text-decoration: none;
        }
        @media (max-width: 768px) {
          .nav-links a:not(.btn-primary) {
            display: none;
          }
        }
      `}</style>
    </nav>
  )
}
