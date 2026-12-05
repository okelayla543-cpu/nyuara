import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">N</span>
          <span>
            <strong>Nyuara</strong>
            <small>Kanal aspirasi warga</small>
          </span>
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>Beranda</NavLink>
          <NavLink to="/aspirasi">Aspirasi</NavLink>
          <NavLink to="/#alur">Alur penanganan</NavLink>
          <Link to="/admin/login">Admin</Link>
          <Link to="/lapor" className="btn btn-primary btn-sm">Sampaikan aspirasi</Link>
        </nav>
      </div>
    </header>
  );
}
