import mongoose from 'mongoose';

const scanSchema = new mongoose.Schema({
  markerId: { type: String, required: true }, // Which marker was scanned
  ip: String,
  userAgent: String,
  timeSpent: Number,
  createdAt: { type: Date, default: Date.now }
});

const Scan = mongoose.model('Scan', scanSchema);

export default Scan;

