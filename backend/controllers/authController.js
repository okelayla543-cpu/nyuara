const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: 'Username dan password wajib diisi.' });
    const admin = await Admin.findOne({ username: username.toLowerCase().trim() });
    if (!admin || !(await admin.comparePassword(password)))
      return res.status(401).json({ message: 'Username atau password salah.' });
    const token = jwt.sign({ id: admin._id, username: admin.username }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    });
    res.json({ token, admin: { username: admin.username } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// JWT bersifat stateless: logout sebenarnya dilakukan dengan menghapus token di frontend.
exports.logout = (req, res) => res.json({ message: 'Berhasil keluar.' });

exports.me = (req, res) => res.json({ admin: { username: req.admin.username } });
