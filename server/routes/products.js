const router = require('express').Router();
const auth = require('../middleware/auth');
const store = require('../store');

// GET all products — public
router.get('/', (req, res) => res.json(store.products));

// POST add product — admin only
router.post('/', auth, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
  const { name, price, category, inventory, emoji, description } = req.body;
  if (!name || !price) return res.status(400).json({ error: 'Name and price required' });

  const product = {
    id: store.nextId('products'),
    name, price: parseFloat(price),
    category: category || 'General',
    inventory: parseInt(inventory) || 10,
    emoji: emoji || '📦',
    description: description || ''
  };
  store.products.push(product);
  res.status(201).json(product);
});

// DELETE product — admin only
router.delete('/:id', auth, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
  store.products = store.products.filter(p => p.id !== parseInt(req.params.id));
  res.json({ message: 'Deleted' });
});

module.exports = router;