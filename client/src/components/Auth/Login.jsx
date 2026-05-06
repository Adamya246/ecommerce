import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api';

const s = {
  page: { minHeight: '100vh', background: '#0a0a0f', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  card: { background: '#12121a', padding: '40px', borderRadius: '12px', width: '380px', border: '1px solid #1e1e2e' },
  title: { color: '#f0a500', fontSize: '1.8rem', marginBottom: '6px', textAlign: 'center' },
  sub: { color: '#666', textAlign: 'center', marginBottom: '24px', fontSize: '13px' },
  input: { width: '100%', padding: '12px', marginBottom: '14px', background: '#0a0a0f', border: '1px solid #1e1e2e', borderRadius: '8px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' },
  btn: { width: '100%', padding: '12px', background: '#f0a500', color: '#000', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '15px', fontWeight: 'bold' },
  error: { color: '#ff4444', fontSize: '13px', marginBottom: '12px' },
  link: { color: '#f0a500', textDecoration: 'none' }
};

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const { data } = await api.post('/auth/login', form);
      login(data.token, data.user);
      navigate(data.user.role === 'admin' ? '/admin' : '/shop');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h2 style={s.title}>🛒 ShopDev</h2>
        <p style={s.sub}>Welcome back</p>
        <input style={s.input} placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input style={s.input} type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        {error && <p style={s.error}>{error}</p>}
        <button style={s.btn} onClick={handleSubmit}>Login</button>
        <p style={{ color: '#666', textAlign: 'center', marginTop: '16px', fontSize: '14px' }}>
          New here? <Link to="/register" style={s.link}>Create account</Link>
        </p>
      </div>
    </div>
  );
}