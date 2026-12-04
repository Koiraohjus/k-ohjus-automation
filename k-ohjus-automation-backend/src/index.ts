import express from 'express'
import cors from 'cors'
import pool from './db/pool.js'
import contactRouter from './routes/contactRoutes.js'
import loginRouter from './routes/loginRoutes.js'
import statsRouter from './routes/statsRoutes.js'
import auditRouter from './routes/auditRoutes.js'
import client from 'prom-client'

const app = express()

app.use(cors())
app.use(express.json())

client.collectDefaultMetrics()

app.get('/metrics', async (_req, res) => {
  res.set('Content-Type', client.register.contentType)
  res.end(await client.register.metrics())
})
//Use this endpoint for contact router
app.use('/api/contact', contactRouter)
app.use('/api/login', loginRouter)
app.use('/api/stats', statsRouter)
app.use('/api/audit', auditRouter)

app.get('/api/health', async (_req, res) => {
    const result = await pool.query('SELECT NOW()')
    res.json({status: 'ok',
        service: 'k-ohjus automation',
        time: result.rows[0]
    })
})

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})