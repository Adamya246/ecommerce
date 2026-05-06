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
  roleRow: { display: 'flex', gap: '10px', marginBottom: '14px' },
  roleBtn: (a) => ({ flex: 1, padding: '10px', border: `1px solid ${a ? '#f0a500' : '#1e1e2e'}`, background: a ? '#f0a500' : 'transparent', color: a ? '#000' : '#fff', borderRadius: '8px', cursor: 'pointer', fontWeight: a ? 'bold' : 'normal' }),
  btn: { width: '100%', padding: '12px', background: '#f0a500', color: '#000', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '15px', fontWeight: 'bold' },
  error: { color: '#ff4444', fontSize: '13px', marginBottom: '12px' },
  link: { color: '#f0a500', textDecoration: 'none' }
};

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const { data } = await api.post('/auth/register', form);
      login(data.token, data.user);
      navigate(data.user.role === 'admin' ? '/admin' : '/shop');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h2 style={s.title}>🛒 ShopDev</h2>
        <p style={s.sub}>Create your account</p>
        <input style={s.input} placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input style={s.input} placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input style={s.input} type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        <div style={s.roleRow}>
          <button style={s.roleBtn(form.role === 'customer')} onClick={() => setForm({ ...form, role: 'customer' })}>🛍️ Customer</button>
          <button style={s.roleBtn(form.role === 'admin')} onClick={() => setForm({ ...form, role: 'admin' })}>⚙️ Admin</button>
        </div>
        {error && <p style={s.error}>{error}</p>}
        <button style={s.btn} onClick={handleSubmit}>Create Account</button>
        <p style={{ color: '#666', textAlign: 'center', marginTop: '16px', fontSize: '14px' }}>
          Already have an account? <Link to="/login" style={s.link}>Login</Link>
        </p>
      </div>
    </div>
  );
}