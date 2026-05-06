const router = require('express').Router();
const auth = require('../middleware/auth');
const store = require('../store');

// All analytics routes — admin only
router.use(auth, (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
  next();
});

// GET summary — total revenue, orders, customers
router.get('/summary', (req, res) => {
  const totalRevenue = store.orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = store.orders.length;
  const totalCustomers = new Set(store.orders.filter(o => o.userId).map(o => o.userId)).size;
  const lowStock = store.products.filter(p => p.inventory < 8).length;

  res.json({
    totalRevenue: parseFloat(totalRevenue.toFixed(2)),
    totalOrders,
    totalCustomers,
    lowStock
  });
});

// GET revenue per day — last 30 days
router.get('/revenue', (req, res) => {
  const days = 30;
  const DAY = 1000 * 60 * 60 * 24;
  const now = Date.now();

  const result = [];
  for (let i = days - 1; i >= 0; i--) {
    const dayStart = new Date(now - i * DAY);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(dayStart.getTime() + DAY);

    const dayOrders = store.orders.filter(o => {
      const d = new Date(o.createdAt);
      return d >= dayStart && d < dayEnd;
    });

    result.push({
      date: dayStart.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
      revenue: parseFloat(dayOrders.reduce((sum, o) => sum + o.total, 0).toFixed(2)),
      orders: dayOrders.length
    });
  }

  res.json(result);
});

// GET top 5 selling products by quantity sold
router.get('/top-products', (req, res) => {
  const soldMap = {};

  store.orders.forEach(order => {
    order.items.forEach(item => {
      soldMap[item.name] = (soldMap[item.name] || 0) + item.quantity;
    });
  });

  const sorted = Object.entries(soldMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, sold]) => ({ name, sold }));

  res.json(sorted);
});

// GET regional sales breakdown
router.get('/regions', (req, res) => {
  const regionMap = {};
  store.orders.forEach(o => {
    regionMap[o.region] = (regionMap[o.region] || 0) + o.total;
  });
  const result = Object.entries(regionMap).map(([region, revenue]) => ({
    region,
    revenue: parseFloat(revenue.toFixed(2))
  }));
  res.json(result);
});

// GET low stock products — inventory < 8
router.get('/low-stock', (req, res) => {
  const low = store.products
    .filter(p => p.inventory < 8)
    .sort((a, b) => a.inventory - b.inventory);
  res.json(low);
});

module.exports = router;