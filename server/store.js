const store = {
    users: [],
    products: [
      { id: 1, name: 'Mechanical Keyboard', price: 89.99, category: 'Electronics', inventory: 15, emoji: '⌨️', description: 'Clicky tactile switches, RGB backlit' },
      { id: 2, name: 'Wireless Mouse',      price: 49.99, category: 'Electronics', inventory: 8,  emoji: '🖱️', description: 'Ergonomic, 2.4GHz wireless' },
      { id: 3, name: 'Monitor Stand',       price: 34.99, category: 'Accessories', inventory: 20, emoji: '🖥️', description: 'Adjustable height, cable management' },
      { id: 4, name: 'USB-C Hub',           price: 29.99, category: 'Accessories', inventory: 5,  emoji: '🔌', description: '7-in-1 with HDMI, USB 3.0' },
      { id: 5, name: 'Webcam HD',           price: 69.99, category: 'Electronics', inventory: 12, emoji: '📷', description: '1080p, built-in mic, auto-focus' },
      { id: 6, name: 'Desk Lamp',           price: 24.99, category: 'Accessories', inventory: 3,  emoji: '💡', description: 'LED, adjustable color temperature' },
      { id: 7, name: 'Laptop Stand',        price: 39.99, category: 'Accessories', inventory: 18, emoji: '💻', description: 'Aluminium, foldable, 6 angles' },
      { id: 8, name: 'Headphones',          price: 129.99,category: 'Electronics', inventory: 7,  emoji: '🎧', description: 'Active noise cancellation, 30hr battery' },
    ],
    orders: [],
    carts: {} // { userId: [{ productId, quantity }] }
  };
  
  // ── Seed 120 historical orders across last 90 days for analytics ──
  const regions = ['North', 'South', 'East', 'West'];
  const DAY = 1000 * 60 * 60 * 24;
  const now = Date.now();
  
  for (let i = 0; i < 120; i++) {
    const daysAgo = Math.floor(Math.random() * 90);
    const product = store.products[Math.floor(Math.random() * store.products.length)];
    const quantity = Math.floor(Math.random() * 3) + 1;
    store.orders.push({
      id: i + 1,
      userId: null,
      items: [{ productId: product.id, name: product.name, price: product.price, quantity }],
      total: parseFloat((product.price * quantity).toFixed(2)),
      region: regions[Math.floor(Math.random() * regions.length)],
      status: 'completed',
      createdAt: new Date(now - daysAgo * DAY).toISOString()
    });
  }
  
  store.nextId = (collection) => {
    const items = store[collection];
    if (!items || items.length === 0) return 1;
    return Math.max(...items.map(i => i.id)) + 1;
  };
  
  module.exports = store;