const BASE = '/api';

export const getToken = () => localStorage.getItem('nyuara_token');
export const setToken = (t) => localStorage.setItem('nyuara_token', t);
export const clearToken = () => localStorage.removeItem('nyuara_token');

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = {};
  if (auth && getToken()) headers.Authorization = `Bearer ${getToken()}`;
  const isForm = body instanceof FormData;
  if (body && !isForm) headers['Content-Type'] = 'application/json';
  const res = await fetch(BASE + path, {
    method,
    headers,
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && auth) clearToken();
    throw new Error(data.message || 'Terjadi kesalahan.');
  }
  return data;
}

export const api = {
  listReports: (params = {}) => request('/reports?' + new URLSearchParams(params)),
  stats: () => request('/reports/stats'),
  track: (code) => request(`/reports/track/${encodeURIComponent(code)}`),
  getReport: (id) => request(`/reports/${id}`),
  createReport: (formData) => request('/reports', { method: 'POST', body: formData }),
  updateReport: (id, body) => request(`/reports/${id}`, { method: 'PUT', body, auth: true }),
  deleteReport: (id) => request(`/reports/${id}`, { method: 'DELETE', auth: true }),
  login: (body) => request('/auth/login', { method: 'POST', body }),
  logout: () => request('/auth/logout', { method: 'POST', auth: true }),
};

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
