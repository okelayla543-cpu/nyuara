import { Link } from 'react-router-dom';
import { REGION_NAME } from '../data/constants.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <strong>Nyuara</strong>
          <p>Kanal aspirasi Pemerintah {REGION_NAME}. Dibuat oleh dan untuk warga.</p>
        </div>
        <div>
          <strong>Kontak</strong>
          <p>[ALAMAT KANTOR]<br />[NOMOR TELEPON]<br />[EMAIL RESMI]</p>
        </div>
        <div>
          <strong>Tautan</strong>
          <p><Link to="/aspirasi">Daftar aspirasi</Link></p>
          <p><Link to="/lapor">Sampaikan aspirasi</Link></p>
        </div>
      </div>
      <div className="container footer-note">© {new Date().getFullYear()} Pemerintah {REGION_NAME}. Seluruh hak dilindungi.</div>
    </footer>
  );
}
