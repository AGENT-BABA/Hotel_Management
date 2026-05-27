import { Router } from 'express';
import Payment from '../models/Payment.js';
import Booking from '../models/Booking.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.post('/process', requireAuth, async (req, res) => {
  const { bookingId, amount, paymentMethod = 'card' } = req.body;
  let booking = null;

  if (bookingId) {
    booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    if (req.user.role !== 'admin' && booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only pay for your own booking' });
    }
  }

  const payment = await Payment.create({
    booking: booking?._id,
    user: req.user._id,
    amount,
    paymentMethod,
    status: 'success',
  });

  return res.status(201).json({ payment });
});

router.get('/history', requireAuth, async (req, res) => {
  const filters = req.user.role === 'admin' ? {} : { user: req.user._id };
  if (req.query.status) filters.status = req.query.status;
  if (req.query.userId && req.user.role === 'admin') filters.user = req.query.userId;

  const payments = await Payment.find(filters)
    .populate('booking')
    .populate('user', 'firstName lastName email')
    .sort({ createdAt: -1 });

  return res.json({ payments });
});

router.get('/stats/revenue', requireAuth, requireAdmin, async (_req, res) => {
  const result = await Payment.aggregate([
    { $match: { status: 'success' } },
    { $group: { _id: null, totalRevenue: { $sum: '$amount' } } },
  ]);

  if (result.length > 0) {
    return res.json({ totalRevenue: result[0].totalRevenue });
  }

  const bookingRevenue = await Booking.aggregate([
    { $match: { status: { $in: ['confirmed', 'completed'] } } },
    { $group: { _id: null, totalRevenue: { $sum: '$totalPrice' } } },
  ]);

  return res.json({ totalRevenue: bookingRevenue[0]?.totalRevenue || 0 });
});

router.get('/:id', requireAuth, async (req, res) => {
  const payment = await Payment.findById(req.params.id).populate('booking');
  if (!payment) return res.status(404).json({ message: 'Payment not found' });

  if (req.user.role !== 'admin' && payment.user?.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'You can only view your own payment' });
  }

  return res.json({ payment });
});

router.get('/:id/verify', requireAuth, async (req, res) => {
  const payment = await Payment.findById(req.params.id);
  if (!payment) return res.status(404).json({ message: 'Payment not found' });
  return res.json({ verified: payment.status === 'success', payment });
});

router.post('/:id/refund', requireAuth, requireAdmin, async (req, res) => {
  const payment = await Payment.findByIdAndUpdate(
    req.params.id,
    { status: 'refunded' },
    { new: true }
  );

  if (!payment) return res.status(404).json({ message: 'Payment not found' });
  return res.json({ payment, reason: req.body.reason || '' });
});

export default router;
