import express from 'express'
import Category from '../models/Category.js'

const router = express.Router()

router.post('/', async (req, res) => {
  const category = await Category.create({ name: req.body.name })
  res.json(category)
})

router.get('/', async (req, res) => {
  const categories = await Category.find()
  res.json(categories)
})

router.put('/:id', async (req, res) => {
  const { name } = req.body
  const updated = await Category.findByIdAndUpdate(
    req.params.id,
    { name },
    { new: true } 
  )
  if (!updated) return res.status(404).json({ message: 'not found' })
  res.json(updated)
})

router.delete('/:id', async (req, res) => {
  const deleted = await Category.findByIdAndDelete(req.params.id)
  if (!deleted) return res.status(404).json({ message: 'not found' })
  res.json({ message: 'deleted' })
})

export default router
