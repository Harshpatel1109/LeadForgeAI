import mongoose from 'mongoose';

const LeadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  industry: { type: String, required: true },
  website: { type: String, default: '' },
  email: { type: String, default: '' },
  phone: { type: String, default: '' },
  location: { type: String, required: true },
  score: { type: Number, required: true },
  status: { type: String, enum: ['Qualified', 'Nurturing', 'Unqualified', 'New'], default: 'New' },
  description: { type: String, default: '' },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, {
  timestamps: true
});

export const LeadModel = mongoose.model('Lead', LeadSchema);
export default LeadModel;
