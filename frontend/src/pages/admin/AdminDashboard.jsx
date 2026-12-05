import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, clearToken, fmtDate } from '../../api.js';
import { STATUSES } from '../../data/constants.js';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function AdminDashboard() {
  const nav = useNavigate();
  const [reports, setReports] = useState([]);
  const [status, setStatus] = useState('');
  const [msg, setMsg] = useState('');

  const load = () =>
    api.listReports(status ? { status } : {}).then(setReports).catch((e) => setMsg(e.message));
  useEffect(() => { load(); }, [status]);

  const count = (s) => reports.filter((r) => r.status === s).length;

  const logout = async () => {
    try { await api.logout(); } catch { /* token mungkin sudah kedaluwarsa */ }
    clearToken();
    nav('/admin/login');
  };

  const changeStatus = async (id, s) => {
    try { await api.updateReport(id, { status: s }); load(); } catch (e) { setMsg(e.message); nav('/admin/login'); }
  };

  const remove = async (id) => {
    if (!window.confirm('Hapus pengaduan ini secara permanen?')) return;
    try { await api.deleteReport(id); load(); } catch (e) { setMsg(e.message); }
  };

  return (
    <div className="container section">
      <div className="section-head">
        <h1 className="h1-sm">Dashboard admin</h1>
        <div className="gap"><Link to="/" className="btn btn-ghost-dark btn-sm">Lihat situs</Link><button className="btn btn-primary btn-sm" onClick={logout}>Keluar</button></div>
      </div>
      <div className="stat-cards">
        <div className="card pad"><strong>{reports.length}</strong><span>Ditampilkan</span></div>
        {STATUSES.map((s) => <div className="card pad" key={s}><strong>{count(s)}</strong><span>{s}</span></div>)}
      </div>
      <div className="filters">
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Semua status</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      {msg && <p className="error">{msg}</p>}
      <div className="card table-wrap">
        <table>
          <thead><tr><th>Kode</th><th>Judul</th><th>Pelapor</th><th>Tanggal</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            {reports.length === 0 && <tr><td colSpan="6" className="muted">Belum ada pengaduan.</td></tr>}
            {reports.map((r) => (
              <tr key={r._id}>
                <td>{r.trackingCode}</td>
                <td><Link className="link" to={`/admin/pengaduan/${r._id}`}>{r.title}</Link></td>
                <td>{r.reporterName}</td>
                <td>{fmtDate(r.createdAt)}</td>
                <td>
                  <select value={r.status} onChange={(e) => changeStatus(r._id, e.target.value)} aria-label="Ubah status">
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td><button className="btn-danger" onClick={() => remove(r._id)}>Hapus</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
