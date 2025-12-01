import mongoose from 'mongoose'

const shortUrlSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  longUrl: { type: String, required: true },
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.model('ShortUrl', shortUrlSchema)
