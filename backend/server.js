import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

// In-memory store (replace with database later)
const registrations = []

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Spring Meetup API is running' })
})

app.post('/api/register', (req, res) => {
  const { email } = req.body

  if (!email || !email.includes('@')) {
    return res.status(400).json({ message: 'Valid email is required' })
  }

  if (registrations.includes(email)) {
    return res.status(400).json({ message: 'Email already registered' })
  }

  registrations.push(email)
  console.log(`New registration: ${email}`)
  console.log(`Total registrations: ${registrations.length}`)

  res.json({ 
    message: 'Successfully registered!',
    email 
  })
})

app.get('/api/registrations', (req, res) => {
  res.json({
    count: registrations.length,
    emails: registrations
  })
})

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`)
})
