const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const store = require('../store');
const JWT_SECRET = 'ecommerce_secret';

router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'All fields required' });

  if (store.users.find(u => u.email === email))
    return res.status(409).json({ error: 'Email already registered' });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: store.nextId('users'), name, email, passwordHash, role: role === 'admin' ? 'admin' : 'customer' };
  store.users.push(user);
  store.carts[user.id] = [];

  const token = jwt.sign({ id: user.id, name, email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({ token, user: { id: user.id, name, email, role: user.role } });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = store.users.find(u => u.email === email);
  if (!user) return res.status(404).json({ error: 'User not found' });

  if (!await bcrypt.compare(password, user.passwordHash))
    return res.status(401).json({ error: 'Wrong password' });

  const token = jwt.sign({ id: user.id, name: user.name, email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email, role: user.role } });
});

module.exports = router;