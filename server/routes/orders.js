const router = require('express').Router();
const auth = require('../middleware/auth');
const store = require('../store');

// POST checkout — simulates Stripe payment, creates order
router.post('/checkout', auth, (req, res) => {
  const { cardName, region } = req.body;
  if (!cardName) return res.status(400).json({ error: 'Card details required' });

  const cart = store.carts[req.user.id] || [];
  if (cart.length === 0) return res.status(400).json({ error: 'Cart is empty' });

  // Build order items and check inventory
  const items = [];
  for (const cartItem of cart) {
    const product = store.products.find(p => p.id === cartItem.productId);
    if (!product) return res.status(400).json({ error: `Product ${cartItem.productId} not found` });
    if (product.inventory < cartItem.quantity)
      return res.status(400).json({ error: `Not enough stock for ${product.name}` });
    items.push({ productId: product.id, name: product.name, price: product.price, quantity: cartItem.quantity });
  }

  // Deduct inventory — cascading update
  items.forEach(item => {
    const product = store.products.find(p => p.id === item.productId);
    product.inventory -= item.quantity;
  });

  const total = parseFloat(items.reduce((sum, i) => sum + i.price * i.quantity, 0).toFixed(2));

  const order = {
    id: store.nextId('orders'),
    userId: req.user.id,
    items,
    total,
    region: region || 'North',
    status: 'completed',
    createdAt: new Date().toISOString()
  };

  store.orders.push(order);
  store.carts[req.user.id] = []; // clear cart after purchase

  res.status(201).json(order);
});

// GET my orders
router.get('/mine', auth, (req, res) => {
  const myOrders = store.orders.filter(o => o.userId === parseInt(req.user.id));
  res.json(myOrders);
});

module.exports = router;