// API Types for Roots & Routes

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN' | 'PARTNER';
  avatar?: string;
  phone?: string;
  bio?: string;
  verified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginParams {
  email: string;
  password: string;
}

export interface RegisterParams {
  name: string;
  email: string;
  password: string;
}

// Stay Types
export interface Stay {
  id: string;
  title: string;
  description: string;
  country: string;
  city: string;
  address: string;
  pricePerDay: number;
  currency: string;
  images: string[];
  rating: number;
  reviewCount: number;
  amenities: string[];
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  stayType: 'APARTMENT' | 'HOUSE' | 'VILLA' | 'CABIN' | 'COTTAGE' | 'RESORT' | 'HOSTEL';
  available: boolean;
  featured: boolean;
  latitude?: number;
  longitude?: number;
  hostId: string;
  host?: User;
  createdAt: string;
  updatedAt: string;
}

export interface StaySearchParams {
  query?: string;
  country?: string;
  city?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  minPrice?: number;
  maxPrice?: number;
  amenities?: string[];
  stayType?: string;
}

// Student Host Types
export interface StudentHost {
  id: string;
  hostName: string;
  description: string;
  country: string;
  city: string;
  university?: string;
  monthlyRate: number;
  currency: string;
  roomType: 'SHARED' | 'PRIVATE' | 'STUDIO';
  amenities: string[];
  available: boolean;
  moveInDate: string;
  duration: string;
  rating: number;
  reviewCount: number;
  images: string[];
  hostId: string;
  host?: User;
  createdAt: string;
  updatedAt: string;
}

// Guide Types
export interface Guide {
  id: string;
  name: string;
  bio: string;
  country: string;
  city: string;
  languages: string[];
  specialties: string[];
  ratePerDay: number;
  currency: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  available: boolean;
  avatar?: string;
  yearsExperience: number;
  toursCompleted: number;
  userId: string;
  user?: User;
  createdAt: string;
  updatedAt: string;
}

// Tour Types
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
  reviewCount: number;
  maxParticipants: number;
  included: string[];
  excluded: string[];
  itinerary?: ItineraryItem[];
  available: boolean;
  featured: boolean;
  guideId: string;
  guide?: Guide;
  hostId: string;
  host?: User;
  createdAt: string;
  updatedAt: string;
}

export interface ItineraryItem {
  time: string;
  title: string;
  description: string;
  duration?: string;
}

// Flight Types
export interface FlightSearchParams {
  from: string;
  to: string;
  departureDate: string;
  returnDate?: string;
  passengers: number;
  cabinClass: 'ECONOMY' | 'BUSINESS' | 'FIRST';
  tripType: 'ROUNDTRIP' | 'ONEWAY';
}

export interface Flight {
  id: string;
  airline: string;
  airlineLogo?: string;
  flightNumber: string;
  from: string;
  fromCity: string;
  to: string;
  toCity: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: string;
  price: number;
  currency: string;
  cabinClass: string;
  seatsAvailable: number;
}

export interface FlightBooking {
  id: string;
  userId: string;
  from: string;
  fromAirport: string;
  to: string;
  toAirport: string;
  departureDate: string;
  returnDate?: string;
  passengers: Passenger[];
  cabinClass: string;
  airline: string;
  flightNumber: string;
  bookingReference: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  totalPrice: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
}

export interface Passenger {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  passportNumber?: string;
  nationality?: string;
}

// Booking Types
export interface Booking {
  id: string;
  type: 'STAY' | 'TOUR' | 'FLIGHT' | 'GUIDE';
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  checkIn?: string;
  checkOut?: string;
  guests: number;
  totalPrice: number;
  currency: string;
  specialRequests?: string;
  userId: string;
  user?: User;
  stayId?: string;
  stay?: Stay;
  studentHostId?: string;
  studentHost?: StudentHost;
  tourId?: string;
  tour?: Tour;
  guideId?: string;
  guide?: Guide;
  flightId?: string;
  flight?: FlightBooking;
  payment?: Payment;
  review?: Review;
  createdAt: string;
  updatedAt: string;
}

// Payment Types
export interface Payment {
  id: string;
  amount: number;
  currency: string;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED' | 'CANCELLED';
  type: 'STAY' | 'TOUR' | 'FLIGHT' | 'GUIDE' | 'SERVICE_FEE';
  stripePaymentId?: string;
  stripeSessionId?: string;
  description?: string;
  userId: string;
  bookingId?: string;
  createdAt: string;
  updatedAt: string;
}

// Review Types
export interface Review {
  id: string;
  rating: number;
  title?: string;
  content: string;
  images: string[];
  userId: string;
  user?: User;
  stayId?: string;
  studentHostId?: string;
  guideId?: string;
  tourId?: string;
  bookingId: string;
  createdAt: string;
  updatedAt: string;
}

// Waitlist Types
export interface WaitlistEntry {
  id: string;
  email: string;
  name: string;
  interests: string[];
  source?: string;
  createdAt: string;
}

// Analytics Types
export interface Analytics {
  id: string;
  date: string;
  totalUsers: number;
  newUsers: number;
  totalBookings: number;
  totalRevenue: number;
  pageViews: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Form Types
export interface StayBookingForm {
  stayId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  specialRequests?: string;
}

export interface TourBookingForm {
  tourId: string;
  date: string;
  participants: number;
  specialRequests?: string;
}

export interface GuideBookingForm {
  guideId: string;
  date: string;
  duration: number;
  participants: number;
  specialRequests?: string;
}

export interface FlightBookingForm {
  from: string;
  fromAirport: string;
  to: string;
  toAirport: string;
  departureDate: string;
  returnDate?: string;
  passengers: Passenger[];
  cabinClass: string;
  tripType: 'ROUNDTRIP' | 'ONEWAY';
}

// Error Types
export interface ApiError {
  success: false;
  error: string;
  message?: string;
  statusCode: number;
}

