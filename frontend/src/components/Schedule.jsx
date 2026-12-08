export default function Schedule() {
  const items = [
    { time: "10:00", title: "Doors open & Coffee", desc: "Settle in, grab a coffee, and meet other attendees." },
    { time: "10:30", title: "Opening Keynote", desc: "Building in public and shipping faster in 2026." },
    { time: "11:30", title: "Workshop: Modern Frontend", desc: "Hands-on session with React / Next.js patterns." },
    { time: "13:00", title: "Lunch & Networking", desc: "Food provided + open networking time." },
    { time: "14:30", title: "AI Tools for Developers", desc: "Practical demos of useful AI workflows." },
    { time: "16:00", title: "Closing & After-chat", desc: "Wrap-up, photos, and continued conversations." },
  ]

  return (
    <section className="section alt" id="schedule">
      <h2>Schedule</h2>
      <div className="schedule">
        {items.map((item, i) => (
          <div className="schedule-item" key={i}>
            <div className="time">{item.time}</div>
            <div className="details">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .section.alt {
          background: #f1f5f9;
        }
        .schedule {
          max-width: 700px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .schedule-item {
          display: flex;
          gap: 1.75rem;
          background: white;
          padding: 1.5rem 1.75rem;
          border-radius: 14px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.04);
        }
        .time {
          font-weight: 700;
          color: #16a34a;
          min-width: 60px;
        }
        .details h3 {
          margin-bottom: 0.3rem;
        }
        .details p {
          color: #64748b;
          font-size: 0.95rem;
        }
        @media (max-width: 768px) {
          .schedule-item {
            flex-direction: column;
            gap: 0.5rem;
          }
        }
      `}</style>
    </section>
  )
}
