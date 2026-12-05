require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');

(async () => {
  const username = (process.argv[2] || process.env.ADMIN_USERNAME || 'admin').toLowerCase();
  const password = process.argv[3] || process.env.ADMIN_PASSWORD;
  if (!password) {
    console.error('Isi ADMIN_PASSWORD di .env, atau jalankan: node scripts/createAdmin.js <user> <pass>');
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
  const admin = await Admin.findOne({ username });
  if (admin) {
    admin.password = password;
    await admin.save();
    console.log(`Password admin "${username}" diperbarui.`);
  } else {
    await Admin.create({ username, password });
    console.log(`Admin "${username}" dibuat.`);
  }
  await mongoose.disconnect();
})().catch((e) => { console.error(e.message); process.exit(1); });
