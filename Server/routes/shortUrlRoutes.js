import express from 'express'
import ShortUrl from '../models/ShortUrl.js'
import { nanoid } from 'nanoid'

const router = express.Router()

// get all shorten + get by categoryId
router.get('/', async (req, res) => {
  const { categoryId, page = 1, limit = 10 } = req.query

  let filter = {}
  if (categoryId) filter.categoryId = categoryId

  const skip = (page - 1) * limit

  const total = await ShortUrl.countDocuments(filter)

  const docs = await ShortUrl
    .find(filter)
    .populate('categoryId', 'name')
    .skip(skip)
    .limit(Number(limit))
    .sort({ createdAt: -1 })

  const result = docs.map(d => ({
    _id: d._id,
    code: d.code,
    longUrl: d.longUrl,
    category: d.categoryId,
    shortUrl: `http://localhost:5000/${d.code}`,
    createdAt: d.createdAt
  }))

  res.json({
    data: result,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit)
    }
  })
})

router.post('/', async (req, res) => {
  const { longUrl, categoryId, customCode } = req.body

  let code = customCode?.trim()
  if (!code) code = nanoid(6)

  const exists = await ShortUrl.findOne({ code })
  if (exists) return res.status(400).json({ message: "code already used" })

  const doc = await ShortUrl.create({ longUrl, code, categoryId })
  res.json({ shortUrl: `http://localhost:5000/${code}`, code })
})

router.put('/:id', async (req, res) => {
  const { longUrl, categoryId, customCode } = req.body

  let update = {}
  if (longUrl) update.longUrl = longUrl
  if (categoryId) update.categoryId = categoryId
  if (customCode) update.code = customCode

  const updated = await ShortUrl.findByIdAndUpdate(
    req.params.id,
    update,
    { new: true }
  )

  if (!updated) return res.status(404).json({ message: 'not found' })
  res.json(updated)
})

router.delete('/:id', async (req, res) => {
  const deleted = await ShortUrl.findByIdAndDelete(req.params.id)
  if (!deleted) return res.status(404).json({ message: 'not found' })
  res.json({ message: 'deleted' })
})


export default router
