import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'

import categoryRoutes from './routes/categoryRoutes.js'
import shortUrlRoutes from './routes/shortUrlRoutes.js'

dotenv.config()
connectDB()

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/categories', categoryRoutes)
app.use('/api/shorten', shortUrlRoutes)

import ShortUrl from './models/ShortUrl.js'
app.get('/:code', async (req, res) => {
  const found = await ShortUrl.findOne({ code: req.params.code })
  if (!found) return res.status(404).send('not found')
  res.redirect(found.longUrl)
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`server running ${PORT}`))
