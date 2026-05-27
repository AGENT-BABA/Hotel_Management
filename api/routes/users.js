import { Router } from 'express';
import User from '../models/User.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, requireAdmin, async (_req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  return res.json({ users: users.map((user) => user.toSafeObject()) });
});

router.get('/profile', requireAuth, async (req, res) => {
  return res.json({ user: req.user.toSafeObject() });
});

router.put('/profile', requireAuth, async (req, res) => {
  const allowedFields = ['firstName', 'lastName', 'phone'];
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) req.user[field] = req.body[field];
  });

  await req.user.save();
  return res.json({ user: req.user.toSafeObject() });
});

router.get('/:id', requireAuth, requireAdmin, async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  return res.json({ user: user.toSafeObject() });
});

export default router;
