// AgriLink Rwanda — API Client
const API_BASE = 'http://localhost:4000/api';

function getToken() { return localStorage.getItem('agrilink_token'); }
function setToken(t) { localStorage.setItem('agrilink_token', t); }
function removeToken() { localStorage.removeItem('agrilink_token'); }
function setUser(u) { localStorage.setItem('agrilink_user', JSON.stringify(u)); }
function getUser() { try { return JSON.parse(localStorage.getItem('agrilink_user')); } catch { return null; } }
function removeUser() { localStorage.removeItem('agrilink_user'); }

async function request(method, path, body = null, auth = true) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) { const t = getToken(); if (t) headers['Authorization'] = `Bearer ${t}`; }
  const opts = { method, headers };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(`${API_BASE}${path}`, opts);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw { status: res.status, message: data.message || 'Request failed', errors: data.errors };
  return data;
}

// Handles all response shapes: { items }, { rows }, { orders }, plain array
function getItems(res) {
  if (!res) return [];
  if (Array.isArray(res)) return res;
  if (Array.isArray(res.items)) return res.items;
  if (Array.isArray(res.rows)) return res.rows;
  if (Array.isArray(res.orders)) return res.orders;
  if (Array.isArray(res.users)) return res.users;
  if (Array.isArray(res.products)) return res.products;
  if (Array.isArray(res.transports)) return res.transports;
  return [];
}

const Auth = {
  async register(payload) { return request('POST', '/auth/register', payload, false); },
  async login(payload)    { return request('POST', '/auth/login', payload, false); },
};
const Users = {
  async me()       { return request('GET', '/users/me'); },
  async list()     { return request('GET', '/users'); },
  async delete(id) { return request('DELETE', `/users/${id}`); },
};
const Products = {
  async list()              { return request('GET', '/products', null, false); },
  async myListings()        { return request('GET', '/products/me'); },
  async create(payload)     { return request('POST', '/products', payload); },
  async update(id, payload) { return request('PUT', `/products/${id}`, payload); },
  async delete(id)          { return request('DELETE', `/products/${id}`); },
};
const Orders = {
  async place(payload) { return request('POST', '/orders', payload); },
  async list()         { return request('GET', '/orders'); },
  async get(id)        { return request('GET', `/orders/${id}`); },
};
const Transport = {
  async list()                   { return request('GET', '/transport'); },
  async assign(payload)          { return request('POST', '/transport', payload); },
  async accept(id)               { return request('POST', `/transport/${id}/accept`); },
  async reject(id)               { return request('POST', `/transport/${id}/reject`); },
  async updateStatus(id, status) { return request('PATCH', `/transport/${id}`, { status }); },
};
const Reviews = {
  async list()          { return request('GET', '/reviews'); },
  async create(payload) { return request('POST', '/reviews', payload); },
};
const Admin = {
  async analytics() { return request('GET', '/admin/analytics'); },
  async allOrders() { return request('GET', '/admin/orders'); },
};

function showToast(msg, type = 'success') {
  let toast = document.getElementById('agriToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'agriToast';
    toast.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;padding:13px 20px;border-radius:12px;font-size:0.88rem;font-weight:500;box-shadow:0 8px 32px rgba(0,0,0,0.18);transition:opacity 0.3s;max-width:320px';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.background = type === 'success' ? '#5a7a45' : type === 'error' ? '#c0392b' : '#1a6fa8';
  toast.style.color = '#fff';
  toast.style.opacity = '1';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.style.opacity = '0'; }, 3500);
}

function requireAuth(allowedRoles = []) {
  const user = getUser();
  const token = getToken();
  if (!token || !user) { window.location.href = '/login.html'; return false; }
  if (allowedRoles.length && !allowedRoles.includes(user.role)) {
    showToast('Access denied for your role.', 'error');
    setTimeout(() => window.location.href = '/dashboard.html', 1500);
    return false;
  }
  return user;
}

function populateSidebarUser() {
  const user = getUser();
  if (!user) return;
  document.querySelectorAll('.sidebar-user-info strong').forEach(el => el.textContent = user.name || 'User');
  document.querySelectorAll('.sidebar-user-info span').forEach(el => el.textContent = `${user.role || ''} · ${user.location || ''}`);
}

function signOutHandler() {
  removeToken(); removeUser(); window.location.href = '/login.html';
}

function statusBadge(status) {
  const s = status || 'pending';
  const map = { delivered: 'badge-green', pending: 'badge-sage', in_transit: 'badge-yellow', processing: 'badge-blue', cancelled: 'badge-red' };
  return `<span class="badge ${map[s] || 'badge-sage'}">${s.replace('_', ' ')}</span>`;
}
