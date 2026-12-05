import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, fmtDate } from '../api.js';
import StatusBadge from '../components/StatusBadge.jsx';

export default function ReportDetail({ byCode = false }) {
  const { id, code } = useParams();
  const [r, setR] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    (byCode ? api.track(code) : api.getReport(id)).then(setR).catch((e) => setError(e.message));
  }, [id, code, byCode]);

  if (error) return <div className="container narrow section"><div className="card pad"><p className="error">{error}</p><Link to="/" className="link">Kembali ke beranda</Link></div></div>;
  if (!r) return <div className="container narrow section"><p className="muted">Memuat…</p></div>;

  return (
    <div className="container narrow section">
      <div className="card pad">
        <div className="section-head"><h1 className="h1-sm">{r.title}</h1><StatusBadge status={r.status} /></div>
        <p className="muted">{r.category} · Kode {r.trackingCode} · Dikirim {fmtDate(r.createdAt)} oleh {r.reporterName}</p>
        {r.location && <p><strong>Lokasi:</strong> {r.location}</p>}
        <p className="prewrap">{r.description}</p>
        {r.photo && <img className="evidence" src={r.photo} alt="Foto bukti pengaduan" />}
        {r.adminNote && <div className="note"><strong>Tanggapan petugas</strong><p>{r.adminNote}</p></div>}
      </div>
    </div>
  );
}
