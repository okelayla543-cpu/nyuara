import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, setToken } from '../../api.js';

export default function AdminLogin() {
  const nav = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { token } = await api.login(form);
      setToken(token);
      nav('/admin');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-wrap">
      <form className="card pad form login" onSubmit={submit}>
        <h2>Masuk admin Nyuara</h2>
        <label>Username
          <input required autoFocus value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
        </label>
        <label>Password
          <input required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn btn-primary">Masuk</button>
      </form>
    </div>
  );
}
