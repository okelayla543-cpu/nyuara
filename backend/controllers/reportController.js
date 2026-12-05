const fs = require('fs');
const path = require('path');
const Report = require('../models/Report');

const removePhoto = (photo) => {
  if (!photo) return;
  fs.unlink(path.join(__dirname, '..', photo.replace(/^\//, '')), () => {});
};

exports.create = async (req, res) => {
  try {
    const { reporterName, title, category, description, location } = req.body;
    const report = await Report.create({
      reporterName, title, category, description, location,
      photo: req.file ? `/uploads/${req.file.filename}` : '',
    });
    res.status(201).json(report);
  } catch (err) {
    if (req.file) removePhoto(`/uploads/${req.file.filename}`);
    res.status(400).json({ message: err.message });
  }
};

exports.list = async (req, res) => {
  try {
    const { status, category, q, limit } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (q) filter.title = { $regex: String(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    const reports = await Report.find(filter).sort({ createdAt: -1 }).limit(Number(limit) || 100);
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.stats = async (req, res) => {
  try {
    const [total, processing, done] = await Promise.all([
      Report.countDocuments(),
      Report.countDocuments({ status: 'Diproses' }),
      Report.countDocuments({ status: 'Selesai' }),
    ]);
    const finished = await Report.find({ status: 'Selesai' }).select('createdAt updatedAt');
    const avgDays = finished.length
      ? Math.round(finished.reduce((s, r) => s + (r.updatedAt - r.createdAt), 0) / finished.length / 86400000)
      : 0;
    res.json({ total, processing, done, avgDays });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.track = async (req, res) => {
  try {
    const report = await Report.findOne({ trackingCode: req.params.code.toUpperCase().trim() });
    if (!report) return res.status(404).json({ message: 'Kode laporan tidak ditemukan.' });
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Pengaduan tidak ditemukan.' });
    res.json(report);
  } catch {
    res.status(404).json({ message: 'Pengaduan tidak ditemukan.' });
  }
};

exports.update = async (req, res) => {
  try {
    const allowed = ['status', 'adminNote', 'title', 'category', 'description', 'location', 'reporterName'];
    const data = {};
    allowed.forEach((k) => req.body[k] !== undefined && (data[k] = req.body[k]));
    const report = await Report.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!report) return res.status(404).json({ message: 'Pengaduan tidak ditemukan.' });
    res.json(report);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const report = await Report.findByIdAndDelete(req.params.id);
    if (!report) return res.status(404).json({ message: 'Pengaduan tidak ditemukan.' });
    removePhoto(report.photo);
    res.json({ message: 'Pengaduan dihapus.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
