// Email validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Password validation (at least 6 characters)
export const validatePassword = (password) => {
  return password && password.length >= 6;
};

// Phone number validation
export const validatePhone = (phone) => {
  const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
  return phoneRegex.test(phone);
};

// Name validation
export const validateName = (name) => {
  return name && name.trim().length >= 2;
};

// Check-in date validation (must be today or future)
export const validateCheckInDate = (date) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const selectedDate = new Date(date);
  selectedDate.setHours(0, 0, 0, 0);
  return selectedDate >= today;
};

// Check-out date validation (must be after check-in)
export const validateCheckOutDate = (checkInDate, checkOutDate) => {
  const checkIn = new Date(checkInDate);
  const checkOut = new Date(checkOutDate);
  return checkOut > checkIn;
};

// Number of guests validation
export const validateGuestCount = (count) => {
  return count > 0 && count <= 10;
};

// Price validation
export const validatePrice = (price) => {
  return price > 0;
};

// Room capacity validation
export const validateCapacity = (capacity) => {
  return capacity > 0 && capacity <= 10;
};

// Login form validation
export const validateLoginForm = (email, password) => {
  const errors = {};

  if (!email) {
    errors.email = 'Email is required';
  } else if (!validateEmail(email)) {
    errors.email = 'Invalid email format';
  }

  if (!password) {
    errors.password = 'Password is required';
  } else if (!validatePassword(password)) {
    errors.password = 'Password must be at least 6 characters';
  }

  return errors;
};

// Registration form validation
export const validateRegisterForm = (formData) => {
  const errors = {};

  if (!formData.firstName || !validateName(formData.firstName)) {
    errors.firstName = 'First name is required and must be at least 2 characters';
  }

  if (!formData.lastName || !validateName(formData.lastName)) {
    errors.lastName = 'Last name is required and must be at least 2 characters';
  }

  if (!formData.email || !validateEmail(formData.email)) {
    errors.email = 'Valid email is required';
  }

  if (!formData.phone || !validatePhone(formData.phone)) {
    errors.phone = 'Valid phone number is required';
  }

  if (!formData.password || !validatePassword(formData.password)) {
    errors.password = 'Password must be at least 6 characters';
  }

  if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
};

// Booking form validation
export const validateBookingForm = (formData) => {
  const errors = {};

  if (!formData.roomId) {
    errors.roomId = 'Room selection is required';
  }

  if (!formData.checkInDate || !validateCheckInDate(formData.checkInDate)) {
    errors.checkInDate = 'Valid check-in date is required';
  }

  if (!formData.checkOutDate) {
    errors.checkOutDate = 'Check-out date is required';
  } else if (!validateCheckOutDate(formData.checkInDate, formData.checkOutDate)) {
    errors.checkOutDate = 'Check-out date must be after check-in date';
  }

  if (!formData.guests || !validateGuestCount(formData.guests)) {
    errors.guests = 'Number of guests must be between 1 and 10';
  }

  if (!formData.specialRequests) {
    formData.specialRequests = '';
  }

  return errors;
};
