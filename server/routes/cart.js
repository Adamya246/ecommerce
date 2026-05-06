const router = require('express').Router();
const auth = require('../middleware/auth');
const store = require('../store');

const getCart = (userId) => {
  if (!store.carts[userId]) store.carts[userId] = [];
  return store.carts[userId];
};

// GET cart
router.get('/', auth, (req, res) => {
  const cart = getCart(req.user.id);
  const enriched = cart.map(item => {
    const product = store.products.find(p => p.id === item.productId);
    return { ...item, product };
  });
  res.json(enriched);
});

// POST add to cart
router.post('/add', auth, (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = store.products.find(p => p.id === parseInt(productId));
  if (!product) return res.status(404).json({ error: 'Product not found' });

  const cart = getCart(req.user.id);
  const existing = cart.find(i => i.productId === parseInt(productId));

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ productId: parseInt(productId), quantity });
  }

  res.json(cart);
});

// PUT update quantity
router.put('/update', auth, (req, res) => {
  const { productId, quantity } = req.body;
  const cart = getCart(req.user.id);
  const item = cart.find(i => i.productId === parseInt(productId));

  if (item) {
    if (quantity <= 0) {
      store.carts[req.user.id] = cart.filter(i => i.productId !== parseInt(productId));
    } else {
      item.quantity = quantity;
    }
  }
  res.json(store.carts[req.user.id]);
});

// DELETE clear cart
router.delete('/clear', auth, (req, res) => {
  store.carts[req.user.id] = [];
  res.json({ message: 'Cart cleared' });
});

module.exports = router;