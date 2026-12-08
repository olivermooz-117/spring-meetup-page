import { useState } from 'react'

export default function Register() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      const data = await res.json()
      if (res.ok) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus(data.message || 'error')
        setErrorMessage(data.message || 'Something went wrong. Try again.')
      }
    } catch (err) {
      setStatus('error')
      setErrorMessage(err.message || 'Something went wrong. Try again.')
    }
  }

  return (
    <section className="section cta" id="register">
      <h2>Join us in Nairobi</h2>
      <p className="centered">Free entry · Limited seats · Lunch included</p>

      <form onSubmit={handleSubmit} className="register-form">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="btn-primary large">
          {status === 'loading' ? 'Registering...' : 'Get free ticket'}
        </button>
      </form>

      {status === 'success' && <p className="success">🎉 You’re registered! Check your email.</p>}
      {status === 'error' && <p className="error">{errorMessage}</p>}

      <style>{`
        .section.cta {
          text-align: center;
          padding-bottom: 6rem;
        }
        .centered {
          color: #64748b;
          margin-bottom: 2rem;
          font-size: 1.1rem;
        }
        .register-form {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
          flex-wrap: wrap;
          max-width: 500px;
          margin: 0 auto 1.5rem;
        }
        .register-form input {
          flex: 1;
          min-width: 240px;
          padding: 0.9rem 1.2rem;
          border: 1px solid #e2e8f0;
          border-radius: 999px;
          font-size: 1rem;
        }
        .btn-primary {
          background: #16a34a;
          color: white;
          font-weight: 600;
          padding: 0.9rem 1.8rem;
          border-radius: 999px;
          border: none;
          font-size: 1rem;
        }
        .btn-primary.large {
          padding: 0.9rem 1.8rem;
        }
        .success {
          color: #16a34a;
          font-weight: 500;
        }
        .error {
          color: #dc2626;
        }
      `}</style>
    </section>
  )
}
