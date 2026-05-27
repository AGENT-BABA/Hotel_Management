# Quick Start Guide - Hotel Management System

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `http://localhost:5000`

## Installation Steps

1. **Install Dependencies**
```bash
npm install
```

2. **Create Environment File**
```bash
cp .env.example .env
```

3. **Start Development Server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Features Implemented

### ✅ Authentication System
- User registration with validation
- Secure login with token storage
- Protected routes for authenticated users
- Admin role-based access control
- Auth context for global state

### ✅ User Dashboard
- View all user bookings
- Filter bookings by status
- Booking statistics
- Booking details and management
- Cancel bookings

### ✅ Admin Dashboard
- Real-time statistics (rooms, bookings, revenue, occupancy)
- Recent bookings overview
- Complete bookings list
- Room management interface
- Revenue statistics
- Tabbed interface (Overview, Bookings, Rooms, Users)

### ✅ Room Management
- Browse all available rooms
- Advanced filtering (type, price, capacity)
- Room cards with detailed information
- Search and filter functionality
- Room availability checking

### ✅ Booking System
- Simple and intuitive booking flow
- Date range picker
- Guest count selection
- Special requests field
- Booking confirmation with details
- Total price calculation
- Nights calculation

### ✅ Common Components
- Responsive Header with navigation
- Footer with links and contact info
- Loading spinners
- Alert/Toast messages
- Modal dialogs
- Room cards
- Booking cards

### ✅ Services Layer
- Centralized API communication
- Auth service (login, register, logout, verify)
- Room service (CRUD operations)
- Booking service (CRUD operations)
- Payment service (payment processing)
- Error handling and token management

### ✅ Context & State Management
- AuthContext for authentication state
- BookingContext for booking state
- RoomContext for room filters and state
- Global state providers

### ✅ Utilities
- Form validation functions
- Date formatting and calculations
- Currency formatting
- Status color helpers
- Debounce and throttle functions
- Custom hooks (useForm, useFetch, useDebounce)

### ✅ Styling
- Tailwind CSS with Vite integration
- Responsive design
- Dark mode compatible classes
- Custom animations
- Consistent color scheme

## File Structure Summary

```
src/
├── components/
│   ├── admin/
│   │   └── admin_dashboard.jsx
│   ├── user/
│   │   └── user_dashboard.jsx
│   └── common/
│       ├── Header.jsx
│       ├── Footer.jsx
│       ├── RoomCard.jsx
│       ├── BookingCard.jsx
│       ├── LoadingSpinner.jsx
│       ├── Alert.jsx
│       └── Modal.jsx
├── pages/
│   ├── HomePage.jsx
│   ├── RoomsPage.jsx
│   ├── BookingPage.jsx
│   └── auth/
│       ├── LoginPage.jsx
│       └── RegisterPage.jsx
├── services/
│   ├── api.jsx
│   ├── authService.jsx
│   ├── roomService.jsx
│   ├── bookingService.jsx
│   └── paymentService.jsx
├── context/
│   ├── AuthContext.jsx
│   ├── BookingContext.jsx
│   └── RoomContext.jsx
├── hooks/
│   ├── useForm.js
│   ├── useFetch.js
│   └── useDebounce.js
├── utils/
│   ├── constants.jsx
│   ├── validators.jsx
│   └── helpers.jsx
├── routes/
│   ├── appRoute.jsx
│   ├── protectedRoute.jsx
│   └── AdminRoute.jsx
└── layouts/
    └── MainLayout.jsx
```

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Demo Credentials

**Regular User:**
- Email: `demo@hotel.com`
- Password: `password123`

**Admin User:**
- Email: `admin@hotel.com`
- Password: `admin123`

## API Endpoints Used

### Authentication
- `POST /auth/login`
- `POST /auth/register`
- `GET /auth/verify`

### Rooms
- `GET /rooms`
- `GET /rooms/:id`
- `POST /rooms`
- `PUT /rooms/:id`
- `DELETE /rooms/:id`

### Bookings
- `GET /bookings`
- `GET /bookings/user/:userId`
- `GET /bookings/:id`
- `POST /bookings`
- `PUT /bookings/:id`
- `POST /bookings/:id/cancel`

### Payments
- `POST /payments/process`
- `GET /payments/history`
- `GET /payments/:id`
- `POST /payments/:id/refund`

## Validation Rules

- **Email**: Must be valid email format
- **Password**: Minimum 6 characters
- **Phone**: Valid phone number format
- **Name**: Minimum 2 characters
- **Check-in**: Must be today or future date
- **Check-out**: Must be after check-in date
- **Guests**: Between 1-10 people

## Features Not Yet Implemented (Backend Dependent)

- Payment gateway integration
- Email notifications
- SMS notifications
- Room images/photos
- User profile management
- Review and ratings
- Wishlist functionality
- Refund processing UI

## Troubleshooting

### API Connection Issues
- Ensure backend server is running on `http://localhost:5000`
- Check VITE_API_BASE_URL in .env file
- Check browser console for detailed error messages

### State Management Issues
- Verify React DevTools shows correct context values
- Check localStorage for auth tokens
- Clear cache and reload if issues persist

### Build Issues
- Delete `node_modules` and `.vite` folder
- Run `npm install` again
- Ensure Node.js version is v16+

## Next Steps

1. **Set up Backend API** - Create a backend server to handle API requests
2. **Database Setup** - Configure database for storing data
3. **Authentication** - Implement JWT token generation
4. **Payment Integration** - Integrate payment gateway
5. **Testing** - Add unit and integration tests
6. **Deployment** - Deploy to production server

## Contact & Support

For issues or questions, please refer to the main README.md file.

---

**Version**: 1.0.0  
**Last Updated**: May 2026
