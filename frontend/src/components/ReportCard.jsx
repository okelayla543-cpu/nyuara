import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';
import { fmtDate } from '../api.js';

export default function ReportCard({ r }) {
  return (
    <Link to={`/aspirasi/${r._id}`} className="row-card">
      <div>
        <h4>{r.title}</h4>
        <p className="muted">{r.category} · {fmtDate(r.createdAt)} · {r.trackingCode}</p>
      </div>
      <StatusBadge status={r.status} />
    </Link>
  );
}
