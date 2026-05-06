import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../api';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement, Title, Tooltip, Legend
} from 'chart.js';
import { Line, Bar, Pie } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend);

const s = {
  page: { minHeight: '100vh', background: '#0a0a0f', color: '#fff', fontFamily: 'sans-serif' },
  nav: { background: '#12121a', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1e1e2e' },
  logo: { color: '#f0a500', fontWeight: 'bold', fontSize: '1.3rem' },
  content: { padding: '32px' },
  tabs: { display: 'flex', gap: '8px', marginBottom: '28px' },
  tab: (a) => ({ padding: '8px 20px', background: a ? '#f0a500' : '#12121a', border: 'none', borderRadius: '20px', color: a ? '#000' : '#fff', cursor: 'pointer', fontWeight: a ? 'bold' : 'normal' }),
  statGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '28px' },
  stat: { background: '#12121a', border: '1px solid #1e1e2e', borderRadius: '10px', padding: '20px' },
  statVal: { fontSize: '1.8rem', fontWeight: 'bold', color: '#f0a500' },
  statLabel: { color: '#888', fontSize: '13px', marginTop: '4px' },
  chartCard: { background: '#12121a', border: '1px solid #1e1e2e', borderRadius: '10px', padding: '20px', marginBottom: '20px' },
  chartTitle: { color: '#aaa', marginBottom: '16px', fontSize: '14px' },
  input: { padding: '10px', background: '#0a0a0f', border: '1px solid #1e1e2e', borderRadius: '8px', color: '#fff', marginBottom: '10px', width: '100%', boxSizing: 'border-box' },
  btn: { padding: '10px 20px', background: '#f0a500', color: '#000', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
  row: { display: 'flex', gap: '10px' },
  prodCard: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#12121a', border: '1px solid #1e1e2e', borderRadius: '8px', padding: '14px 18px', marginBottom: '10px' },
  delBtn: { padding: '6px 14px', background: '#2a1a1a', color: '#ff6b6b', border: '1px solid #ff6b6b', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' },
  alert: { background: '#2a1a1a', border: '1px solid #ff6b6b', borderRadius: '8px', padding: '12px 18px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }
};

const chartOpts = {
  responsive: true,
  plugins: { legend: { labels: { color: '#aaa' } } },
  scales: {
    x: { ticks: { color: '#666' }, grid: { color: '#1e1e2e' } },
    y: { ticks: { color: '#666' }, grid: { color: '#1e1e2e' } }
  }
};

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [tab, setTab] = useState('analytics');
  const [summary, setSummary] = useState(null);
  const [revenue, setRevenue] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [regions, setRegions] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: '', inventory: '', emoji: '', description: '' });

  useEffect(() => {
    loadAnalytics();
    loadProducts();
  }, []);

  const loadAnalytics = async () => {
    const [s, r, t, reg, ls] = await Promise.all([
      api.get('/analytics/summary'),
      api.get('/analytics/revenue'),
      api.get('/analytics/top-products'),
      api.get('/analytics/regions'),
      api.get('/analytics/low-stock')
    ]);
    setSummary(s.data);
    setRevenue(r.data);
    setTopProducts(t.data);
    setRegions(reg.data);
    setLowStock(ls.data);
  };

  const loadProducts = async () => {
    const { data } = await api.get('/products');
    setProducts(data);
  };

  const addProduct = async () => {
    if (!newProduct.name || !newProduct.price) return;
    await api.post('/products', newProduct);
    setNewProduct({ name: '', price: '', category: '', inventory: '', emoji: '', description: '' });
    loadProducts();
  };

  const deleteProduct = async (id) => {
    await api.delete(`/products/${id}`);
    loadProducts();
  };

  // Chart.js data configs
  const revenueChart = {
    labels: revenue.map(r => r.date),
    datasets: [{
      label: 'Revenue (₹)',
      data: revenue.map(r => r.revenue * 83),
      borderColor: '#f0a500',
      backgroundColor: 'rgba(240,165,0,0.1)',
      tension: 0.4, fill: true
    }]
  };

  const topProductsChart = {
    labels: topProducts.map(p => p.name),
    datasets: [{
      label: 'Units Sold',
      data: topProducts.map(p => p.sold),
      backgroundColor: ['#f0a500', '#e09000', '#c07800', '#a06000', '#804800']
    }]
  };

  const regionChart = {
    labels: regions.map(r => r.region),
    datasets: [{
      data: regions.map(r => r.revenue),
      backgroundColor: ['#f0a500', '#7c6af7', '#4cff91', '#ff6b6b']
    }]
  };

  return (
    <div style={s.page}>
      <div style={s.nav}>
        <span style={s.logo}>⚙️ Admin — ShopDev</span>
        <span style={{ color: '#aaa' }}>{user.name}</span>
        <button onClick={logout} style={{ ...s.btn, background: '#1e1e2e', color: '#fff' }}>Logout</button>
      </div>

      <div style={s.content}>
        <div style={s.tabs}>
          <button style={s.tab(tab === 'analytics')} onClick={() => setTab('analytics')}>📊 Analytics</button>
          <button style={s.tab(tab === 'products')} onClick={() => setTab('products')}>📦 Products</button>
          <button style={s.tab(tab === 'stock')} onClick={() => setTab('stock')}>⚠️ Low Stock {lowStock.length > 0 && `(${lowStock.length})`}</button>
        </div>

        {/* ── Analytics Tab ── */}
        {tab === 'analytics' && summary && (
          <div>
            <div style={s.statGrid}>
              {[
                { label: 'Total Revenue', val: `₹${(summary.totalRevenue * 83).toLocaleString('en-IN', { maximumFractionDigits: 0 })}` },
                { label: 'Total Orders', val: summary.totalOrders },
                { label: 'Customers', val: summary.totalCustomers },
                { label: 'Low Stock Items', val: summary.lowStock }
              ].map(({ label, val }) => (
                <div key={label} style={s.stat}>
                  <div style={s.statVal}>{val}</div>
                  <div style={s.statLabel}>{label}</div>
                </div>
              ))}
            </div>

            <div style={s.chartCard}>
              <div style={s.chartTitle}>Revenue — Last 30 Days</div>
              <Line data={revenueChart} options={chartOpts} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={s.chartCard}>
                <div style={s.chartTitle}>Top Selling Products</div>
                <Bar data={topProductsChart} options={{ ...chartOpts, indexAxis: 'y' }} />
              </div>
              <div style={s.chartCard}>
                <div style={s.chartTitle}>Revenue by Region</div>
                <Pie data={regionChart} options={{ responsive: true, plugins: { legend: { labels: { color: '#aaa' } } } }} />
              </div>
            </div>
          </div>
        )}

        {/* ── Products Tab ── */}
        {tab === 'products' && (
          <div>
            <div style={{ ...s.chartCard, marginBottom: '24px' }}>
              <h4 style={{ marginTop: 0, color: '#aaa' }}>Add New Product</h4>
              <div style={s.row}>
                <input style={s.input} placeholder="Name" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} />
                <input style={s.input} placeholder="Price (USD)" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} />
              </div>
              <div style={s.row}>
                <input style={s.input} placeholder="Category" value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })} />
                <input style={s.input} placeholder="Inventory" value={newProduct.inventory} onChange={e => setNewProduct({ ...newProduct, inventory: e.target.value })} />
                <input style={s.input} placeholder="Emoji" value={newProduct.emoji} onChange={e => setNewProduct({ ...newProduct, emoji: e.target.value })} />
              </div>
              <input style={s.input} placeholder="Description" value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} />
              <button style={s.btn} onClick={addProduct}>+ Add Product</button>
            </div>

            {products.map(p => (
              <div key={p.id} style={s.prodCard}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.8rem' }}>{p.emoji}</span>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>{p.name}</div>
                    <div style={{ color: '#888', fontSize: '13px' }}>{p.category} · ₹{(p.price * 83).toFixed(0)}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span style={{ color: p.inventory < 8 ? '#ff6b6b' : '#4cff91', fontSize: '13px' }}>
                    {p.inventory} in stock
                  </span>
                  <button style={s.delBtn} onClick={() => deleteProduct(p.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Low Stock Tab ── */}
        {tab === 'stock' && (
          <div>
            <p style={{ color: '#888', marginBottom: '16px' }}>
              Products with fewer than 8 units — restock recommended
            </p>
            {lowStock.length === 0
              ? <p style={{ color: '#4cff91' }}>✅ All products are well stocked!</p>
              : lowStock.map(p => (
                <div key={p.id} style={s.alert}>
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.8rem' }}>{p.emoji}</span>
                    <div>
                      <div style={{ fontWeight: 'bold' }}>{p.name}</div>
                      <div style={{ color: '#888', fontSize: '13px' }}>{p.category}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: '#ff6b6b', fontWeight: 'bold', fontSize: '1.3rem' }}>{p.inventory}</div>
                    <div style={{ color: '#888', fontSize: '12px' }}>units left</div>
                  </div>
                </div>
              ))
            }
          </div>
        )}
      </div>
    </div>
  );
}