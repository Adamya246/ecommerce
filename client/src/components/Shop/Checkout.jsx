import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import api from '../../api';

const s = {
  page: { minHeight: '100vh', background: '#0a0a0f', color: '#fff', fontFamily: 'sans-serif', padding: '32px', display: 'flex', justifyContent: 'center' },
  container: { width: '100%', maxWidth: '480px' },
  title: { color: '#f0a500', marginBottom: '24px' },
  card: { background: '#12121a', border: '1px solid #1e1e2e', borderRadius: '12px', padding: '24px', marginBottom: '20px' },
  label: { color: '#888', fontSize: '12px', marginBottom: '6px', display: 'block' },
  input: { width: '100%', padding: '12px', background: '#0a0a0f', border: '1px solid #1e1e2e', borderRadius: '8px', color: '#fff', boxSizing: 'border-box', marginBottom: '14px' },
  row: { display: 'flex', gap: '12px' },
  btn: { width: '100%', padding: '14px', background: '#f0a500', color: '#000', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' },
  success: { textAlign: 'center', padding: '40px' }
};

const REGIONS = ['North', 'South', 'East', 'West'];

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ cardName: '', cardNumber: '4242 4242 4242 4242', expiry: '12/26', cvv: '123', region: 'North' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleCheckout = async () => {
    if (!form.cardName) return setError('Enter cardholder name');
    setLoading(true);
    try {
      // Simulates Stripe payment — in production, you'd call Stripe API here
      await new Promise(r => setTimeout(r, 1500)); // simulate processing
      await api.post('/orders/checkout', { cardName: form.cardName, region: form.region });
      clearCart();
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.error || 'Payment failed');
    }
    setLoading(false);
  };

  if (success) return (
    <div style={s.page}>
      <div style={{ ...s.container, ...s.success }}>
        <div style={{ fontSize: '4rem' }}>✅</div>
        <h2 style={{ color: '#4cff91' }}>Order Placed!</h2>
        <p style={{ color: '#888' }}>Your payment was processed successfully.</p>
        <button style={s.btn} onClick={() => navigate('/shop')}>Continue Shopping</button>
      </div>
    </div>
  );

  return (
    <div style={s.page}>
      <div style={s.container}>
        <h2 style={s.title}>💳 Checkout</h2>

        <div style={s.card}>
          <h4 style={{ marginTop: 0, color: '#aaa' }}>Order Summary</h4>
          {cart.map(item => (
            <div key={item.productId} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
              <span>{item.product?.emoji} {item.product?.name} × {item.quantity}</span>
              <span style={{ color: '#f0a500' }}>₹{(item.product?.price * item.quantity * 83).toFixed(0)}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid #1e1e2e', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
            <span>Total</span>
            <span style={{ color: '#f0a500' }}>₹{(total * 83).toFixed(0)}</span>
          </div>
        </div>

        <div style={s.card}>
          <h4 style={{ marginTop: 0, color: '#aaa' }}>Payment Details <span style={{ color: '#555', fontSize: '11px' }}>(Simulated — no real charge)</span></h4>
          <label style={s.label}>Cardholder Name</label>
          <input style={s.input} placeholder="Name on card" value={form.cardName} onChange={e => setForm({ ...form, cardName: e.target.value })} />
          <label style={s.label}>Card Number</label>
          <input style={s.input} value={form.cardNumber} onChange={e => setForm({ ...form, cardNumber: e.target.value })} />
          <div style={s.row}>
            <div style={{ flex: 1 }}>
              <label style={s.label}>Expiry</label>
              <input style={s.input} value={form.expiry} onChange={e => setForm({ ...form, expiry: e.target.value })} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={s.label}>CVV</label>
              <input style={s.input} value={form.cvv} onChange={e => setForm({ ...form, cvv: e.target.value })} />
            </div>
          </div>
          <label style={s.label}>Region</label>
          <select style={{ ...s.input, marginBottom: 0 }} value={form.region} onChange={e => setForm({ ...form, region: e.target.value })}>
            {REGIONS.map(r => <option key={r}>{r}</option>)}
          </select>
        </div>

        {error && <p style={{ color: '#ff4444', marginBottom: '12px' }}>{error}</p>}
        <button style={s.btn} onClick={handleCheckout} disabled={loading}>
          {loading ? '⏳ Processing...' : `Pay ₹${(total * 83).toFixed(0)}`}
        </button>
      </div>
    </div>
  );
}