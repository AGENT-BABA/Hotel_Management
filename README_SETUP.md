# Hotel Management System

A professional hotel booking and management system built with React, Vite, and Tailwind CSS.

## Features

### User Features
- 🔐 User authentication (Login/Register)
- 🏨 Browse available rooms with advanced filtering
- 📅 Make hotel bookings
- 💳 Manage bookings and payment information
- 📱 Responsive design for all devices

### Admin Features
- 📊 Comprehensive dashboard with statistics
- 📋 Manage all bookings
- 🏠 Manage rooms and inventory
- 💰 Revenue tracking and analytics
- 👥 User management

## Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: React Context API
- **HTTP Client**: Fetch API

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── admin/          # Admin dashboard
│   ├── user/           # User dashboard
│   └── common/         # Header, Footer, etc.
├── pages/              # Page components
│   ├── auth/           # Login, Register
│   ├── admin/          # Admin pages
│   └── user/           # User pages
├── services/           # API services
├── context/            # React Context providers
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
│   ├── constants.jsx
│   ├── helpers.jsx
│   └── validators.jsx
├── routes/             # Route configuration
└── assets/             # Images, icons, etc.
```

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Hotel_Management
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and update the API endpoint if needed:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Running the Application

### Development Server
```bash
npm run dev
```
The application will be available at `http://localhost:5173`

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Linting
```bash
npm run lint
```

## API Integration

The application expects a backend API server running at `http://localhost:5000/api`.

### Required API Endpoints

#### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /auth/verify` - Verify auth token

#### Rooms
- `GET /rooms` - Get all rooms
- `GET /rooms/:id` - Get room by ID
- `POST /rooms` - Create room (Admin)
- `PUT /rooms/:id` - Update room (Admin)
- `DELETE /rooms/:id` - Delete room (Admin)

#### Bookings
- `GET /bookings` - Get all bookings (Admin)
- `GET /bookings/user/:userId` - Get user bookings
- `POST /bookings` - Create booking
- `GET /bookings/:id` - Get booking by ID
- `PUT /bookings/:id` - Update booking
- `POST /bookings/:id/cancel` - Cancel booking

#### Payments
- `POST /payments/process` - Process payment
- `GET /payments/history` - Payment history
- `GET /payments/:id` - Get payment by ID
- `POST /payments/:id/refund` - Refund payment

## Demo Credentials

For testing purposes, use these credentials:

**User Account:**
- Email: `demo@hotel.com`
- Password: `password123`

**Admin Account:**
- Email: `admin@hotel.com`
- Password: `admin123`

## Features Details

### Authentication
- User registration with email validation
- Secure login with token-based authentication
- Password encryption
- Token storage in localStorage
- Auth context for global state management

### Room Management
- Browse rooms with filters (type, price, capacity)
- Room availability checking
- Detailed room information with amenities
- Admin room management

### Booking System
- Simple booking flow
- Date range selection
- Guest count selection
- Special requests
- Booking confirmation with details
- Booking history and management

### Admin Dashboard
- Real-time statistics
- Recent bookings overview
- Room management interface
- Revenue analytics
- User management

## Form Validation

All forms include client-side validation for:
- Email format
- Password strength (minimum 6 characters)
- Required fields
- Date range validation
- Phone number format
- Name validation

## Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interface
- Optimized for all screen sizes

## Error Handling

- User-friendly error messages
- API error handling
- Form validation errors
- Network error handling
- Fallback UI components

## Performance Optimizations

- Code splitting with React Router
- Lazy loading for routes
- Debounced search and filters
- Optimized re-renders with Context API
- Efficient state management

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues or questions, please create an issue in the repository.

---

**Happy Coding! 🚀**
