// User & Auth Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN' | 'PARTNER';
  avatar?: string;
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Stay & Accommodation Types
export interface Stay {
  id: string;
  title: string;
  description: string;
  country: string;
  city: string;
  pricePerDay: number;
  currency: string;
  images: string[];
  rating: number;
  reviewCount: number;
  amenities: string[];
  hostId: string;
  hostName: string;
  hostAvatar?: string;
  available: boolean;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  type: 'apartment' | 'house' | 'villa' | 'cabin' | 'cottage';
}

export interface StayBooking {
  stayId: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  totalPrice: number;
}

// Student Housing Types
export interface StudentHost {
  id: string;
  hostName: string;
  hostAvatar?: string;
  country: string;
  city: string;
  monthlyRate: number;
  currency: string;
  university?: string;
  description: string;
  amenities: string[];
  rating: number;
  reviews: number;
  available: boolean;
  moveInDate: Date;
  duration: string;
  roomType: 'shared' | 'private' | 'studio';
}

// Guide & Tour Types
export interface Guide {
  id: string;
  name: string;
  avatar?: string;
  country: string;
  city: string;
  languages: string[];
  ratePerDay: number;
  currency: string;
  rating: number;
  reviews: number;
  bio: string;
  specialties: string[];
  available: boolean;
  verified: boolean;
  yearsExperience: number;
}

export interface Tour {
  id: string;
  title: string;
  description: string;
  country: string;
  city: string;
  duration: string;
  price: number;
  currency: string;
  images: string[];
  rating: number;
  reviews: number;
  maxParticipants: number;
  included: string[];
  excluded: string[];
  guideId: string;
  guideName: string;
  available: boolean;
}

// Flight Types
export interface FlightSearch {
  from: string;
  to: string;
  departureDate: Date;
  returnDate?: Date;
  passengers: number;
  cabinClass: 'economy' | 'business' | 'first';
  tripType: 'roundtrip' | 'oneway';
}

export interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  flightNumber: string;
  from: string;
  fromAirport: string;
  to: string;
  toAirport: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  price: number;
  currency: string;
  cabinClass: string;
  seatsAvailable: number;
}

export interface FlightBooking {
  id: string;
  userId: string;
  flightId: string;
  passengers: Passenger[];
  status: 'pending' | 'confirmed' | 'cancelled';
  totalPrice: number;
  bookingReference: string;
  createdAt: Date;
}

export interface Passenger {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  passportNumber?: string;
  nationality?: string;
}

// Payment Types
export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';
  type: 'stay' | 'tour' | 'flight' | 'guide';
  bookingId: string;
  stripePaymentId?: string;
  createdAt: Date;
}

// Dashboard & Analytics Types
export interface DashboardStats {
  totalBookings: number;
  totalRevenue: number;
  activeStays: number;
  activeGuides: number;
  pendingPayments: number;
  newUsersThisMonth: number;
}

export interface Booking {
  id: string;
  type: 'stay' | 'tour' | 'flight' | 'guide';
  title: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  date: Date;
  amount: number;
  currency: string;
  image?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role?: 'USER' | 'PARTNER';
}

export interface SearchFilters {
  location?: string;
  checkIn?: Date;
  checkOut?: Date;
  guests?: number;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  amenities?: string[];
}

