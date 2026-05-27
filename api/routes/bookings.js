import { Router } from 'express';
import Booking from '../models/Booking.js';
import Room from '../models/Room.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

const populateBooking = (query) => {
  return query
    .populate('room')
    .populate('user', 'firstName lastName email phone role');
};

router.post('/', requireAuth, async (req, res) => {
  const { roomId, checkInDate, checkOutDate, numberOfGuests, totalPrice, specialRequests = '' } = req.body;

  const room = await Room.findById(roomId);
  if (!room) return res.status(404).json({ message: 'Room not found' });

  const checkIn = new Date(checkInDate);
  const checkOut = new Date(checkOutDate);

  if (Number.isNaN(checkIn.getTime()) || Number.isNaN(checkOut.getTime()) || checkOut <= checkIn) {
    return res.status(400).json({ message: 'Invalid booking dates' });
  }

  if (Number(numberOfGuests) > room.capacity) {
    return res.status(400).json({ message: 'Guest count exceeds room capacity' });
  }

  const overlappingBooking = await Booking.findOne({
    room: roomId,
    status: { $in: ['pending', 'confirmed'] },
    checkInDate: { $lt: checkOut },
    checkOutDate: { $gt: checkIn },
  });

  if (overlappingBooking) {
    return res.status(409).json({ message: 'Room is unavailable for the selected dates' });
  }

  const booking = await Booking.create({
    room: roomId,
    user: req.user._id,
    checkInDate: checkIn,
    checkOutDate: checkOut,
    numberOfGuests,
    totalPrice,
    specialRequests,
    status: 'confirmed',
  });

  const populatedBooking = await populateBooking(Booking.findById(booking._id));
  return res.status(201).json({ booking: populatedBooking });
});

router.get('/', requireAuth, requireAdmin, async (req, res) => {
  const filters = {};
  if (req.query.status) filters.status = req.query.status;
  if (req.query.userId) filters.user = req.query.userId;

  const bookings = await populateBooking(Booking.find(filters).sort({ createdAt: -1 }));
  return res.json({ bookings });
});

router.get('/stats', requireAuth, requireAdmin, async (_req, res) => {
  const [totalBookings, activeBookings] = await Promise.all([
    Booking.countDocuments(),
    Booking.countDocuments({ status: 'confirmed' }),
  ]);

  return res.json({ totalBookings, activeBookings });
});

router.get('/user/:userId', requireAuth, async (req, res) => {
  if (req.user.role !== 'admin' && req.user._id.toString() !== req.params.userId) {
    return res.status(403).json({ message: 'You can only view your own bookings' });
  }

  const bookings = await populateBooking(
    Booking.find({ user: req.params.userId }).sort({ createdAt: -1 })
  );
  return res.json({ bookings });
});

router.get('/:id', requireAuth, async (req, res) => {
  const booking = await populateBooking(Booking.findById(req.params.id));

  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  if (req.user.role !== 'admin' && booking.user._id.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'You can only view your own booking' });
  }

  return res.json({ booking });
});

router.put('/:id', requireAuth, async (req, res) => {
  const existingBooking = await Booking.findById(req.params.id);
  if (!existingBooking) return res.status(404).json({ message: 'Booking not found' });

  if (req.user.role !== 'admin' && existingBooking.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'You can only update your own booking' });
  }

  const booking = await populateBooking(
    Booking.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  );
  return res.json({ booking });
});

router.post('/:id/cancel', requireAuth, async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: 'Booking not found' });

  if (req.user.role !== 'admin' && booking.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'You can only cancel your own booking' });
  }

  booking.status = 'cancelled';
  booking.cancellationReason = req.body.reason || '';
  await booking.save();

  const populatedBooking = await populateBooking(Booking.findById(booking._id));
  return res.json({ booking: populatedBooking });
});

router.delete('/:id', requireAuth, requireAdmin, async (req, res) => {
  const booking = await Booking.findByIdAndDelete(req.params.id);
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  return res.json({ message: 'Booking deleted successfully' });
});

export default router;
