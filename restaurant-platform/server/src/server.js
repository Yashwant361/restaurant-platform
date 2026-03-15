import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import menuRoutes from './routes/menuRoutes.js'

// Load environment variables
dotenv.config()

// Connect to MongoDB
connectDB()

const app = express()
const PORT = process.env.PORT || 5000

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    'http://127.0.0.1:5173',
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}))

app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: true }))

// ─── Request Logger (dev) ─────────────────────────────────────────────────────
if (process.env.NODE_ENV === 'development') {
  app.use((req, _res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`)
    next()
  })
}

// ─── Routes ──────────────────────────────────────────────────────────────────
app.get('/', (_req, res) => {
  res.json({
    message: '🍽️ Ansh Restaurant API is running!',
    restaurant: 'Ansh Restaurant, Siwan, Bihar',
    version: '1.0.0',
    endpoints: {
      menu: '/api/menu',
      seed: 'POST /api/menu/seed',
    },
  })
})

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use('/api/menu', menuRoutes)

// ─── 404 Handler ─────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  })
})

// ─── Global Error Handler ────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('Unhandled error:', err)
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  })
})

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('')
  console.log('🍽️  ─────────────────────────────────────────')
  console.log(`   Ansh Restaurant Server`)
  console.log(`   📍 Siwan, Bihar, India`)
  console.log('   ─────────────────────────────────────────')
  console.log(`   🚀 Server running on: http://localhost:${PORT}`)
  console.log(`   📡 API base:          http://localhost:${PORT}/api`)
  console.log(`   🌱 Seed data at:      POST /api/menu/seed`)
  console.log('   ─────────────────────────────────────────')
  console.log('')
})

export default app
