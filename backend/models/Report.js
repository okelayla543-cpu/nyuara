const mongoose = require('mongoose');

const CATEGORIES = [
  'Jalan dan infrastruktur',
  'Kebersihan dan lingkungan',
  'Keamanan dan ketertiban',
  'Kesehatan',
  'Pendidikan',
  'Layanan publik',
  'Lainnya',
];
const STATUSES = ['Diterima', 'Diproses', 'Selesai', 'Ditolak'];

const reportSchema = new mongoose.Schema(
  {
    trackingCode: { type: String, unique: true, index: true },
    reporterName: { type: String, required: true, trim: true, maxlength: 100 },
    title: { type: String, required: true, trim: true, maxlength: 150 },
    category: { type: String, required: true, enum: CATEGORIES },
    description: { type: String, required: true, trim: true, maxlength: 3000 },
    location: { type: String, trim: true, maxlength: 200, default: '' },
    photo: { type: String, default: '' },
    status: { type: String, enum: STATUSES, default: 'Diterima' },
    adminNote: { type: String, trim: true, maxlength: 1000, default: '' },
  },
  { timestamps: true }
);

reportSchema.pre('validate', function (next) {
  if (!this.trackingCode) {
    const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
    this.trackingCode = `NYR-${new Date().getFullYear()}-${rand}`;
  }
  next();
});

module.exports = mongoose.model('Report', reportSchema);
module.exports.CATEGORIES = CATEGORIES;
module.exports.STATUSES = STATUSES;
