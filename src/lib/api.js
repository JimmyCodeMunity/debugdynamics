const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function getHeaders() {
    const token = localStorage.getItem('dd_token');
    return {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
}

async function request(method, path, body) {
    const res = await fetch(`${BASE}${path}`, {
        method,
        headers: getHeaders(),
        ...(body ? { body: JSON.stringify(body) } : {}),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Request failed');
    return data;
}

export const api = {
    get: (path) => request('GET', path),
    post: (path, body) => request('POST', path, body),
    put: (path, body) => request('PUT', path, body),
    patch: (path, body) => request('PATCH', path, body),
    delete: (path) => request('DELETE', path),
};

// ── Auth ────────────────────────────────────────────────────────────────────
export const authApi = {
    login: (body) => api.post('/auth/login', body),
    me: () => api.get('/auth/me'),
};

// ── Admin ───────────────────────────────────────────────────────────────────
export const dashApi = { stats: () => api.get('/admin/dashboard/stats') };

export const contactsApi = {
    list: (qs = '') => api.get(`/admin/contacts${qs}`),
    updateStatus: (id, s) => api.patch(`/admin/contacts/${id}`, { status: s }),
    remove: (id) => api.delete(`/admin/contacts/${id}`),
};

export const leadsApi = {
    list: () => api.get('/admin/leads'),
    create: (body) => api.post('/admin/leads', body),
    update: (id, body) => api.patch(`/admin/leads/${id}`, body),
    remove: (id) => api.delete(`/admin/leads/${id}`),
};

export const servicesApi = {
    list: () => api.get('/admin/services'),
    create: (body) => api.post('/admin/services', body),
    update: (id, body) => api.put(`/admin/services/${id}`, body),
    remove: (id) => api.delete(`/admin/services/${id}`),
};

export const productsApi = {
    list: () => api.get('/admin/products'),
    create: (body) => api.post('/admin/products', body),
    update: (id, body) => api.put(`/admin/products/${id}`, body),
    remove: (id) => api.delete(`/admin/products/${id}`),
};

// ── Public ──────────────────────────────────────────────────────────────────
export const publicApi = {
    submitContact: (body) => api.post('/contact', body),
    submitInquiry: (body) => api.post('/contact/inquiry', body),
    getServices: () => api.get('/services'),
    getProducts: () => api.get('/products'),
};
