export default function Speakers() {
  const speakers = [
    { initials: "AJ", name: "Alex Johnson", role: "Senior Frontend Engineer", bio: "Talks about design systems and scalable React apps." },
    { initials: "SW", name: "Sam Wanjiku", role: "AI Engineer", bio: "Shares practical AI tools that actually help developers ship." },
    { initials: "MK", name: "Morgan Kimani", role: "Product Designer", bio: "Bridges design and engineering for better user experiences." },
  ]

  return (
    <section className="section" id="speakers">
      <h2>Speakers</h2>
      <div className="speakers">
        {speakers.map((s, i) => (
          <div className="speaker-card" key={i}>
            <div className="avatar">{s.initials}</div>
            <h3>{s.name}</h3>
            <p className="role">{s.role}</p>
            <p>{s.bio}</p>
          </div>
        ))}
      </div>

      <style>{`
        .speakers {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1.75rem;
        }
        .speaker-card {
          background: white;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 10px 30px -10px rgba(0,0,0,0.1);
          text-align: center;
        }
        .avatar {
          width: 72px;
          height: 72px;
          background: #dcfce7;
          color: #15803d;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.4rem;
          margin: 0 auto 1.25rem;
        }
        .role {
          color: #16a34a;
          font-weight: 600;
          font-size: 0.9rem;
          margin: 0.25rem 0 0.75rem;
        }
        .speaker-card p:last-child {
          color: #64748b;
          font-size: 0.95rem;
        }
      `}</style>
    </section>
  )
}
