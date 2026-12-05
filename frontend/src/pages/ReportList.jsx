import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { ALL_CATEGORIES, STATUSES } from '../data/constants.js';
import ReportCard from '../components/ReportCard.jsx';

export default function ReportList() {
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState({ q: '', status: '', category: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = Object.fromEntries(Object.entries(filter).filter(([, v]) => v));
    setLoading(true);
    const t = setTimeout(() => {
      api.listReports(params).then(setReports).catch(() => setReports([])).finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(t);
  }, [filter]);

  const set = (k) => (e) => setFilter({ ...filter, [k]: e.target.value });

  return (
    <div className="container section">
      <h1 className="h1-sm">Daftar aspirasi</h1>
      <div className="filters">
        <input placeholder="Cari judul aspirasi" value={filter.q} onChange={set('q')} />
        <select value={filter.category} onChange={set('category')}>
          <option value="">Semua kategori</option>
          {ALL_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={filter.status} onChange={set('status')}>
          <option value="">Semua status</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="card list">
        {loading && <p className="muted pad">Memuat…</p>}
        {!loading && reports.length === 0 && <p className="muted pad">Tidak ada aspirasi yang cocok dengan filter ini.</p>}
        {reports.map((r) => <ReportCard key={r._id} r={r} />)}
      </div>
    </div>
  );
}
