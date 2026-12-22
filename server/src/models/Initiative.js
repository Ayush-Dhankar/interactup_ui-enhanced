import mongoose from 'mongoose'

const initiativeSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    district: {
      type: String,
      required: true,
      enum: ['speak', 'build', 'connect', 'lead'],
      index: true,
    },
    summary: { type: String, required: true },
    cadence: { type: String, default: '' },
    format: { type: String, default: '' },
  },
  { timestamps: true }
)

export const Initiative =
  mongoose.models.Initiative || mongoose.model('Initiative', initiativeSchema)
