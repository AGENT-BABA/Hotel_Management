# HotelHub API

Express + MongoDB backend for the HotelHub frontend.

## Endpoints

Auth:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/verify`

Rooms:

- `GET /api/rooms`
- `GET /api/rooms/:id`
- `GET /api/rooms/available`
- `GET /api/rooms/:id/availability`
- `POST /api/rooms` admin
- `PUT /api/rooms/:id` admin
- `DELETE /api/rooms/:id` admin

Bookings:

- `POST /api/bookings`
- `GET /api/bookings` admin
- `GET /api/bookings/user/:userId`
- `GET /api/bookings/:id`
- `PUT /api/bookings/:id`
- `POST /api/bookings/:id/cancel`

Payments:

- `POST /api/payments/process`
- `GET /api/payments/history`
- `GET /api/payments/stats/revenue` admin
- `GET /api/payments/:id`
- `GET /api/payments/:id/verify`
- `POST /api/payments/:id/refund` admin

Users:

- `GET /api/users` admin
- `GET /api/users/profile`
- `PUT /api/users/profile`
- `GET /api/users/:id` admin
