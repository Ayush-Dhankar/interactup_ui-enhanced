import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import { Initiative } from './models/Initiative.js'
import { SEED_INITIATIVES, SEED_STATS } from './data/seed.js'

const app = express()
const PORT = Number(process.env.PORT) || 5001
const MONGO_URI = process.env.MONGO_URI || ''

app.use(cors())
app.use(express.json())

let dbConnected = false

async function connectDB() {
  if (!MONGO_URI) {
    console.log('[server] MONGO_URI not set — serving read-only seed dataset.')
    return
  }
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 3000 })
    dbConnected = true
    const count = await Initiative.countDocuments()
    if (count === 0) {
      await Initiative.insertMany(SEED_INITIATIVES)
    }
    console.log('[server] MongoDB connected.')
  } catch (err) {
    console.warn('[server] MongoDB unavailable, using seed fallback:', err.message)
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', db: dbConnected ? 'connected' : 'seed-fallback' })
})

app.get('/api/initiatives', async (req, res) => {
  try {
    const filter = req.query.district ? { district: String(req.query.district) } : {}
    if (dbConnected) {
      const items = await Initiative.find(filter).lean()
      return res.json(items)
    }
    const items = req.query.district
      ? SEED_INITIATIVES.filter((item) => item.district === req.query.district)
      : SEED_INITIATIVES
    return res.json(items)
  } catch (err) {
    return res.status(500).json({ error: 'Failed to load initiatives' })
  }
})

app.get('/api/stats', async (_req, res) => {
  try {
    return res.json(SEED_STATS)
  } catch (err) {
    return res.status(500).json({ error: 'Failed to load stats' })
  }
})

connectDB().finally(() => {
  app.listen(PORT, () => {
    console.log(`[server] InteractUp API listening on http://localhost:${PORT}`)
  })
})
