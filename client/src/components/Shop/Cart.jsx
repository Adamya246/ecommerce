import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const s = {
  page: { minHeight: '100vh', background: '#0a0a0f', color: '#fff', fontFamily: 'sans-serif', padding: '32px' },
  title: { color: '#f0a500', marginBottom: '24px' },
  row: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#12121a', border: '1px solid #1e1e2e', borderRadius: '10px', padding: '16px 20px', marginBottom: '12px' },
  qtyBtn: { padding: '4px 12px', background: '#1e1e2e', color: '#fff', border: '1px solid #333', borderRadius: '6px', cursor: 'pointer', fontSize: '16px' },
  total: { background: '#12121a', borderRadius: '10px', padding: '20px', marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  btn: { padding: '12px 28px', background: '#f0a500', color: '#000', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' },
  back: { padding: '12px 20px', background: 'transparent', color: '#aaa', border: '1px solid #333', borderRadius: '8px', cursor: 'pointer' }
};

export default function Cart() {
  const { cart, updateQuantity, total } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) return (
    <div style={{ ...s.page, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontSize: '4rem' }}>🛒</div>
      <h2 style={{ color: '#aaa' }}>Your cart is empty</h2>
      <button style={s.btn} onClick={() => navigate('/shop')}>Browse Products</button>
    </div>
  );

  return (
    <div style={s.page}>
      <h2 style={s.title}>🛒 Your Cart</h2>
      {cart.map(item => (
        <div key={item.productId} style={s.row}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '2rem' }}>{item.product?.emoji}</span>
            <div>
              <div style={{ fontWeight: 'bold' }}>{item.product?.name}</div>
              <div style={{ color: '#f0a500', fontSize: '14px' }}>₹{(item.product?.price * 83).toFixed(0)} each</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button style={s.qtyBtn} onClick={() => updateQuantity(item.productId, item.quantity - 1)}>−</button>
            <span style={{ minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
            <button style={s.qtyBtn} onClick={() => updateQuantity(item.productId, item.quantity + 1)}>+</button>
            <span style={{ color: '#f0a500', fontWeight: 'bold', minWidth: '80px', textAlign: 'right' }}>
              ₹{(item.product?.price * item.quantity * 83).toFixed(0)}
            </span>
          </div>
        </div>
      ))}
      <div style={s.total}>
        <div>
          <div style={{ color: '#888', fontSize: '13px' }}>Total</div>
          <div style={{ color: '#f0a500', fontSize: '1.5rem', fontWeight: 'bold' }}>₹{(total * 83).toFixed(0)}</div>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button style={s.back} onClick={() => navigate('/shop')}>← Continue Shopping</button>
          <button style={s.btn} onClick={() => navigate('/checkout')}>Proceed to Checkout →</button>
        </div>
      </div>
    </div>
  );
}