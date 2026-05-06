import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import api from '../../api';

const s = {
  page: { minHeight: '100vh', background: '#0a0a0f', color: '#fff', fontFamily: 'sans-serif' },
  nav: { background: '#12121a', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1e1e2e' },
  logo: { color: '#f0a500', fontWeight: 'bold', fontSize: '1.3rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px', padding: '32px' },
  card: { background: '#12121a', border: '1px solid #1e1e2e', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px' },
  emoji: { fontSize: '3rem', textAlign: 'center' },
  name: { fontWeight: 'bold', fontSize: '15px' },
  price: { color: '#f0a500', fontWeight: 'bold', fontSize: '18px' },
  desc: { color: '#888', fontSize: '12px', flexGrow: 1 },
  stock: (n) => ({ fontSize: '12px', color: n < 8 ? '#ff6b6b' : '#4cff91' }),
  btn: { padding: '10px', background: '#f0a500', color: '#000', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
  cartBtn: { padding: '8px 16px', background: '#1e1e2e', color: '#fff', border: '1px solid #f0a500', borderRadius: '8px', cursor: 'pointer', position: 'relative' },
  added: { background: '#1a3a1a', color: '#4cff91', border: '1px solid #4cff91' }
};

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [added, setAdded] = useState({});
  const { user, logout } = useAuth();
  const { addToCart, itemCount } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/products').then(r => setProducts(r.data));
  }, []);

  const handleAdd = async (productId) => {
    await addToCart(productId);
    setAdded(prev => ({ ...prev, [productId]: true }));
    setTimeout(() => setAdded(prev => ({ ...prev, [productId]: false })), 1500);
  };

  return (
    <div style={s.page}>
      <div style={s.nav}>
        <span style={s.logo}>🛒 ShopDev</span>
        <span style={{ color: '#aaa' }}>👋 {user.name}</span>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button style={s.cartBtn} onClick={() => navigate('/cart')}>
            🛒 Cart {itemCount > 0 && <span style={{ background: '#f0a500', color: '#000', borderRadius: '50%', padding: '1px 6px', fontSize: '11px', marginLeft: '4px' }}>{itemCount}</span>}
          </button>
          <button onClick={logout} style={{ ...s.cartBtn, border: '1px solid #444' }}>Logout</button>
        </div>
      </div>

      <div style={s.grid}>
        {products.map(p => (
          <div key={p.id} style={s.card}>
            <div style={s.emoji}>{p.emoji}</div>
            <div style={s.name}>{p.name}</div>
            <div style={s.price}>₹{(p.price * 83).toFixed(0)}</div>
            <div style={s.desc}>{p.description}</div>
            <div style={s.stock(p.inventory)}>
              {p.inventory < 8 ? `⚠️ Only ${p.inventory} left` : `✅ In stock (${p.inventory})`}
            </div>
            <button
              style={{ ...s.btn, ...(added[p.id] ? s.added : {}) }}
              onClick={() => handleAdd(p.id)}
              disabled={p.inventory === 0}
            >
              {added[p.id] ? '✓ Added!' : p.inventory === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}