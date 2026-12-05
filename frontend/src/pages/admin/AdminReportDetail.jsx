import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, fmtDate } from '../../api.js';
import { ALL_CATEGORIES, STATUSES } from '../../data/constants.js';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function AdminReportDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [r, setR] = useState(null);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { api.getReport(id).then(setR).catch((e) => setError(e.message)); }, [id]);

  const set = (k) => (e) => setR({ ...r, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setMsg(''); setError('');
    try {
      const { status, adminNote, title, category, description, location, reporterName } = r;
      setR(await api.updateReport(id, { status, adminNote, title, category, description, location, reporterName }));
      setMsg('Perubahan disimpan.');
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async () => {
    if (!window.confirm('Hapus pengaduan ini secara permanen?')) return;
    try { await api.deleteReport(id); nav('/admin'); } catch (err) { setError(err.message); }
  };

  if (!r) return <div className="container section">{error ? <p className="error">{error}</p> : <p className="muted">Memuat…</p>}</div>;

  return (
    <div className="container narrow section">
      <Link to="/admin" className="link">← Kembali ke dashboard</Link>
      <form className="card pad form" onSubmit={save}>
        <div className="section-head"><h2>{r.trackingCode}</h2><StatusBadge status={r.status} /></div>
        <p className="muted">Dikirim {fmtDate(r.createdAt)}</p>
        <label>Nama pelapor<input value={r.reporterName} onChange={set('reporterName')} /></label>
        <label>Judul<input value={r.title} onChange={set('title')} /></label>
        <label>Kategori
          <select value={r.category} onChange={set('category')}>{ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        </label>
        <label>Lokasi<input value={r.location} onChange={set('location')} /></label>
        <label>Deskripsi<textarea rows={5} value={r.description} onChange={set('description')} /></label>
        {r.photo && <img className="evidence" src={r.photo} alt="Foto bukti" />}
        <label>Status
          <select value={r.status} onChange={set('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
        <label>Tanggapan untuk pelapor
          <textarea rows={3} value={r.adminNote} onChange={set('adminNote')} placeholder="Tulis tindak lanjut yang akan ditampilkan ke publik" />
        </label>
        {msg && <p className="ok">{msg}</p>}
        {error && <p className="error">{error}</p>}
        <div className="gap">
          <button className="btn btn-primary">Simpan perubahan</button>
          <button type="button" className="btn-danger" onClick={remove}>Hapus pengaduan</button>
        </div>
      </form>
    </div>
  );
}
