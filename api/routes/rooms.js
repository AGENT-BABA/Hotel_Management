import { Router } from 'express';
import Room from '../models/Room.js';
import Booking from '../models/Booking.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

const buildRoomQuery = (query) => {
  const filters = {};

  if (query.type) filters.type = query.type;
  if (query.capacity) filters.capacity = { $gte: Number(query.capacity) };
  if (query.minPrice || query.maxPrice) {
    filters.pricePerNight = {};
    if (query.minPrice) filters.pricePerNight.$gte = Number(query.minPrice);
    if (query.maxPrice) filters.pricePerNight.$lte = Number(query.maxPrice);
  }

  return filters;
};

router.get('/', async (req, res) => {
  const rooms = await Room.find(buildRoomQuery(req.query)).sort({ pricePerNight: 1 });
  return res.json({ rooms });
});

router.get('/available', async (req, res) => {
  const rooms = await Room.find({ ...buildRoomQuery(req.query), isAvailable: true }).sort({ pricePerNight: 1 });
  return res.json({ rooms });
});

router.get('/:id', async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (!room) return res.status(404).json({ message: 'Room not found' });
  return res.json({ room });
});

router.get('/:id/availability', async (req, res) => {
  const { checkIn, checkOut } = req.query;

  if (!checkIn || !checkOut) {
    return res.status(400).json({ message: 'Check-in and check-out dates are required' });
  }

  const overlappingBooking = await Booking.findOne({
    room: req.params.id,
    status: { $in: ['pending', 'confirmed'] },
    checkInDate: { $lt: new Date(checkOut) },
    checkOutDate: { $gt: new Date(checkIn) },
  });

  return res.json({ available: !overlappingBooking });
});

router.post('/', requireAuth, requireAdmin, async (req, res) => {
  const room = await Room.create(req.body);
  return res.status(201).json({ room });
});

router.put('/:id', requireAuth, requireAdmin, async (req, res) => {
  const room = await Room.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!room) return res.status(404).json({ message: 'Room not found' });
  return res.json({ room });
});

router.delete('/:id', requireAuth, requireAdmin, async (req, res) => {
  const room = await Room.findByIdAndDelete(req.params.id);
  if (!room) return res.status(404).json({ message: 'Room not found' });
  return res.json({ message: 'Room deleted successfully' });
});

export default router;
