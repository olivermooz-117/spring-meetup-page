import React from 'react'

export default function Navbar() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <nav className="nav">
        <div className="logo">🌱 Spring Meetup</div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#schedule">Schedule</a>
          <a href="#speakers">Speakers</a>
          <a href="#register" className="btn-primary">Get Tickets</a>
        </div>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? '✕' : '☰'}
        </button>
      </nav>

      {open && (
        <div className="mobile-menu" onClick={() => setOpen(false)}>
          <a href="#about">About</a>
          <a href="#schedule">Schedule</a>
          <a href="#speakers">Speakers</a>
          <a href="#register">Get Tickets</a>
        </div>
      )}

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
        .menu-toggle {
          display: none;
          background: none;
          border: none;
          color: white;
          font-size: 1.5rem;
          cursor: pointer;
          padding: 0.25rem;
        }
        .mobile-menu {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(20, 83, 45, 0.95);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          z-index: 100;
        }
        .mobile-menu a {
          color: white;
          text-decoration: none;
          font-size: 1.25rem;
          font-weight: 500;
        }
        @media (max-width: 768px) {
          .nav-links a:not(.btn-primary) {
            display: none;
          }
          .menu-toggle {
            display: block;
          }
        }
      `}</style>
    </>
  )
}
