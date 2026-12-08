export default function About() {
  return (
    <section className="section" id="about">
      <h2>What to expect</h2>
      <div className="grid">
        <div className="card">
          <div className="icon">🎤</div>
          <h3>Talks</h3>
          <p>Short, practical sessions on Next.js, AI tooling, design systems, and shipping faster.</p>
        </div>
        <div className="card">
          <div className="icon">🤝</div>
          <h3>Networking</h3>
          <p>Meet other developers, designers, and founders. Great for finding collaborators.</p>
        </div>
        <div className="card">
          <div className="icon">🛠️</div>
          <h3>Workshops</h3>
          <p>Hands-on sessions so you leave with something you can use the very next day.</p>
        </div>
      </div>

      <style>{`
        .section {
          max-width: 1100px;
          margin: 0 auto;
          padding: 5.5rem 1.5rem;
        }
        .section h2 {
          font-size: 2.25rem;
          text-align: center;
          margin-bottom: 3rem;
          font-weight: 700;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.75rem;
        }
        .card {
          background: white;
          padding: 2.25rem;
          border-radius: 16px;
          box-shadow: 0 10px 30px -10px rgba(0,0,0,0.1);
        }
        .card .icon {
          font-size: 2rem;
          margin-bottom: 1rem;
        }
        .card h3 {
          margin-bottom: 0.6rem;
        }
        .card p {
          color: #64748b;
        }
      `}</style>
    </section>
  )
}
