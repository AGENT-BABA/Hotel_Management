import { Router } from 'express';
import User from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';
import { signToken } from '../utils/token.js';

const router = Router();

router.post('/register', async (req, res) => {
  const { firstName, lastName, email, phone = '', password } = req.body;

  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required' });
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    return res.status(409).json({ message: 'An account with this email already exists' });
  }

  const user = await User.create({
    firstName,
    lastName,
    email,
    phone,
    password,
    role: 'user',
  });

  const token = signToken(user);
  return res.status(201).json({ token, user: user.toSafeObject() });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const token = signToken(user);
  return res.json({ token, user: user.toSafeObject() });
});

router.get('/verify', requireAuth, async (req, res) => {
  return res.json({ valid: true, user: req.user.toSafeObject() });
});

router.post('/logout', (_req, res) => {
  return res.json({ message: 'Logged out successfully' });
});

export default router;
