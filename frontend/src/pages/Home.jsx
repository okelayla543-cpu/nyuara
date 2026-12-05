import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { api } from '../api.js';
import { CATEGORIES, STEPS, REGION_NAME } from '../data/constants.js';
import ReportCard from '../components/ReportCard.jsx';

export default function Home() {
  const nav = useNavigate();
  const { hash } = useLocation();
  const [code, setCode] = useState('');
  const [stats, setStats] = useState({ total: 0, processing: 0, done: 0, avgDays: 0 });
  const [latest, setLatest] = useState([]);

  useEffect(() => {
    api.stats().then(setStats).catch(() => {});
    api.listReports({ limit: 4 }).then(setLatest).catch(() => {});
  }, []);

  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  const onCheck = (e) => {
    e.preventDefault();
    if (code.trim()) nav(`/status/${code.trim()}`);
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="pill">Layanan aspirasi dan pengaduan</span>
            <h1>Suara warga untuk CIMAHI yang lebih baik</h1>
            <p>Sampaikan keluhan, saran, dan gagasan Anda langsung kepada pemerintah daerah, lalu pantau tindak lanjutnya secara terbuka.</p>
            <div className="hero-actions">
              <Link to="/lapor" className="btn btn-accent">Sampaikan aspirasi</Link>
              <Link to="/#alur" className="btn btn-ghost">Lihat alur penanganan</Link>
            </div>
          </div>
          <form className="card track" onSubmit={onCheck}>
            <h3>Cek status laporan</h3>
            <p className="muted">Masukkan kode lacak yang Anda terima setelah melapor.</p>
            <label htmlFor="code">Kode lacak</label>
            <input id="code" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Contoh: NYR-2026-AB12C" />
            <button className="btn btn-primary btn-block">Lacak sekarang</button>
          </form>
        </div>
      </section>

      <section className="container section">
        <h2>Pilih bidang aspirasi</h2>
        <p className="muted">Pilih kategori yang paling sesuai agar laporan Anda cepat diteruskan.</p>
        <div className="cat-grid">
          {CATEGORIES.map((c) => (
            <Link key={c.name} to={`/lapor?kategori=${encodeURIComponent(c.name)}`} className="cat">
              <span className="cat-icon">{c.icon}</span>
              <span>{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="stats">
        <div className="container stats-grid">
          <div><strong>{stats.total}</strong><span>Aspirasi masuk</span></div>
          <div><strong>{stats.processing}</strong><span>Sedang diproses</span></div>
          <div><strong>{stats.done}</strong><span>Telah selesai</span></div>
          <div><strong>{stats.avgDays} hari</strong><span>Rata-rata waktu tanggapan</span></div>
        </div>
      </section>

      <section className="container section latest-grid" id="alur">
        <div>
          <div className="section-head">
            <h2>Aspirasi terbaru</h2>
            <Link to="/aspirasi" className="link">Lihat semua</Link>
          </div>
          <div className="card list">
            {latest.length === 0 && <p className="muted pad">Belum ada aspirasi. Jadilah yang pertama menyampaikan.</p>}
            {latest.map((r) => <ReportCard key={r._id} r={r} />)}
          </div>
        </div>
        <aside className="flow">
          <h3>Alur penanganan</h3>
          <ol>
            {STEPS.map(([t, d], i) => (
              <li key={t}><span className="num">{i + 1}</span><div><strong>{t}</strong><p>{d}</p></div></li>
            ))}
          </ol>
        </aside>
      </section>
    </>
  );
}
