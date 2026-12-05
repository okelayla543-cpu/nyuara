// Harus sama dengan daftar di backend/models/Report.js
export const CATEGORIES = [
  { name: 'Jalan dan infrastruktur', icon: '🛣️' },
  { name: 'Kebersihan dan lingkungan', icon: '🌿' },
  { name: 'Keamanan dan ketertiban', icon: '🛡️' },
  { name: 'Kesehatan', icon: '⚕️' },
  { name: 'Pendidikan', icon: '📚' },
  { name: 'Layanan publik', icon: '🏛️' },
];
export const ALL_CATEGORIES = [...CATEGORIES.map((c) => c.name), 'Lainnya'];
export const STATUSES = ['Diterima', 'Diproses', 'Selesai', 'Ditolak'];

export const STEPS = [
  ['Tulis aspirasi', 'Isi formulir dan lampirkan foto bukti.'],
  ['Verifikasi', 'Admin memeriksa kelengkapan laporan.'],
  ['Diteruskan ke dinas', 'Laporan dikirim ke dinas terkait.'],
  ['Tindak lanjut', 'Kemajuan dapat dicek dengan kode lacak.'],
];

export const REGION_NAME = '[NAMA DAERAH]'; // ganti dengan nama daerah Anda
