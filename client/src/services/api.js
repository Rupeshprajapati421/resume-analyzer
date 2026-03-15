const API_BASE = 'http://localhost:5000/api';

export const uploadResume = async (file, options = {}) => {
  const formData = new FormData();
  formData.append('resume', file);
  Object.entries(options).forEach(([key, value]) => {
    formData.append(key, value);
  });

  const res = await fetch(`${API_BASE}/resume/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Upload failed');
  }

  return res.json();
};

export const signup = async (data) => {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const payload = await res.json();
  if (!res.ok) {
    throw new Error(payload.error || 'Signup failed');
  }
  return payload;
};

export const login = async (data) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const payload = await res.json();
  if (!res.ok) {
    throw new Error(payload.error || 'Login failed');
  }
  return payload;
};
