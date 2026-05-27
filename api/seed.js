import User from './models/User.js';
import Room from './models/Room.js';

const defaultRooms = [
  {
    name: 'Deluxe Room',
    description: 'A polished king room with city views, workspace, and premium bedding.',
    type: 'deluxe',
    capacity: 2,
    pricePerNight: 150,
    amenities: ['Free WiFi', 'AC', 'TV', 'City View'],
  },
  {
    name: 'Signature Suite',
    description: 'A spacious suite with lounge seating, jacuzzi access, and breakfast service.',
    type: 'suite',
    capacity: 4,
    pricePerNight: 250,
    amenities: ['Free WiFi', 'Jacuzzi', 'Breakfast', 'Lounge'],
  },
  {
    name: 'Standard Room',
    description: 'A comfortable room for short stays with essential amenities.',
    type: 'single',
    capacity: 2,
    pricePerNight: 80,
    amenities: ['Free WiFi', 'AC', 'Workspace'],
  },
  {
    name: 'Double Comfort Room',
    description: 'A flexible double room for families and business travelers.',
    type: 'double',
    capacity: 3,
    pricePerNight: 120,
    amenities: ['Free WiFi', 'AC', 'Mini Bar'],
  },
];

export const seedInitialData = async () => {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@hotel.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

  const adminExists = await User.exists({ email: adminEmail.toLowerCase() });
  if (!adminExists) {
    await User.create({
      firstName: 'Hotel',
      lastName: 'Admin',
      email: adminEmail,
      phone: '',
      password: adminPassword,
      role: 'admin',
    });
  }

  const roomCount = await Room.countDocuments();
  if (roomCount === 0) {
    await Room.insertMany(defaultRooms);
  }
};
