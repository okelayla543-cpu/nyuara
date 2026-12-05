import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api.js';
import { ALL_CATEGORIES } from '../data/constants.js';

export default function ReportForm() {
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    reporterName: '', title: '', category: params.get('kategori') || '', description: '', location: '',
  });
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(null);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (photo) fd.append('photo', photo);
      setDone(await api.createReport(fd));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (done)
    return (
      <div className="container narrow section">
        <div className="card pad center">
          <h2>Aspirasi Anda sudah kami terima</h2>
          <p>Simpan kode lacak berikut untuk memantau perkembangannya:</p>
          <p className="code-big">{done.trackingCode}</p>
          <Link to={`/status/${done.trackingCode}`} className="btn btn-primary">Lihat status</Link>
        </div>
      </div>
    );

  return (
    <div className="container narrow section">
      <h1 className="h1-sm">Sampaikan aspirasi</h1>
      <form className="card pad form" onSubmit={submit}>
        <label>Nama pelapor
          <input required value={form.reporterName} onChange={set('reporterName')} placeholder="Nama lengkap" />
        </label>
        <label>Judul pengaduan
          <input required maxLength={150} value={form.title} onChange={set('title')} placeholder="Contoh: Jalan berlubang di depan sekolah" />
        </label>
        <label>Kategori
          <select required value={form.category} onChange={set('category')}>
            <option value="">Pilih kategori</option>
            {ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>Lokasi kejadian
          <input value={form.location} onChange={set('location')} placeholder="Nama jalan, RT/RW, kelurahan" />
        </label>
        <label>Deskripsi
          <textarea required rows={6} value={form.description} onChange={set('description')} placeholder="Jelaskan masalah secara rinci" />
        </label>
        <label>Foto bukti (JPG, PNG, WEBP maks. 3 MB)
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setPhoto(e.target.files[0])} />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn btn-primary" disabled={loading}>{loading ? 'Mengirim…' : 'Kirim aspirasi'}</button>
      </form>
    </div>
  );
}
