export const demoUsers = [
  {
    id: 1,
    firstName: 'Demo',
    lastName: 'Guest',
    name: 'Demo Guest',
    email: 'demo@hotel.com',
    password: 'password123',
    role: 'user',
  },
  {
    id: 2,
    firstName: 'Hotel',
    lastName: 'Admin',
    name: 'Hotel Admin',
    email: 'admin@hotel.com',
    password: 'admin123',
    role: 'admin',
  },
];

export const demoRooms = [
  {
    id: 101,
    name: 'Deluxe Room',
    description: 'A polished king room with city views, workspace, and premium bedding.',
    type: 'deluxe',
    capacity: 2,
    pricePerNight: 150,
    amenities: ['Free WiFi', 'AC', 'TV', 'City View'],
  },
  {
    id: 102,
    name: 'Signature Suite',
    description: 'A spacious suite with a lounge area, jacuzzi, and breakfast service.',
    type: 'suite',
    capacity: 4,
    pricePerNight: 250,
    amenities: ['Free WiFi', 'Jacuzzi', 'Breakfast', 'Lounge'],
  },
  {
    id: 103,
    name: 'Standard Room',
    description: 'A comfortable room for short stays with essential amenities.',
    type: 'single',
    capacity: 2,
    pricePerNight: 80,
    amenities: ['Free WiFi', 'AC', 'Workspace'],
  },
  {
    id: 104,
    name: 'Double Comfort Room',
    description: 'A flexible double room for families and business travelers.',
    type: 'double',
    capacity: 3,
    pricePerNight: 120,
    amenities: ['Free WiFi', 'AC', 'Mini Bar'],
  },
];

export const demoBookings = [
  {
    id: 'BK-1001',
    room: demoRooms[0],
    user: demoUsers[0],
    checkInDate: '2026-05-24',
    checkOutDate: '2026-05-27',
    status: 'confirmed',
    totalPrice: 450,
  },
  {
    id: 'BK-1002',
    room: demoRooms[1],
    user: {
      firstName: 'Aarav',
      lastName: 'Mehta',
      email: 'aarav@example.com',
    },
    checkInDate: '2026-05-29',
    checkOutDate: '2026-06-01',
    status: 'confirmed',
    totalPrice: 750,
  },
  {
    id: 'BK-1003',
    room: demoRooms[2],
    user: {
      firstName: 'Priya',
      lastName: 'Shah',
      email: 'priya@example.com',
    },
    checkInDate: '2026-06-03',
    checkOutDate: '2026-06-04',
    status: 'pending',
    totalPrice: 80,
  },
];

export const isNetworkFailure = (error) => {
  return error instanceof TypeError || /failed to fetch|network|refused/i.test(error?.message || '');
};
