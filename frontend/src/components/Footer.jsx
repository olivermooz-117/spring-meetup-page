export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="logo">🌱 Spring Meetup</div>
        <p>Built for the community · Now on GitHub</p>
        <div className="socials">
          <a href="#">Twitter</a>
          <a href="#">LinkedIn</a>
          <a href="https://github.com/olivermooz-117/spring-meetup-page" target="_blank">GitHub</a>
        </div>
      </div>

      <style>{`
        .footer {
          background: #0f172a;
          color: #94a3b8;
          padding: 3.5rem 1.5rem;
        }
        .footer-content {
          max-width: 1100px;
          margin: 0 auto;
          text-align: center;
        }
        .footer .logo {
          color: white;
          font-weight: 700;
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
        }
        .footer p {
          margin-bottom: 1.5rem;
        }
        .socials {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
        }
        .socials a {
          color: #94a3b8;
          text-decoration: none;
          font-weight: 500;
        }
        .socials a:hover {
          color: white;
        }
      `}</style>
    </footer>
  )
}
