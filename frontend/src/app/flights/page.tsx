'use client';

import React, { useState } from 'react';
import { Card, Button } from '@/components/ui';
import {
  Search,
  Plane,
  ArrowRight,
  Clock,
  MapPin,
  ChevronDown,
  Wifi,
  Coffee,
  Briefcase,
  User,
  Star,
} from 'lucide-react';

const flights = [
  {
    id: '1',
    airline: 'Emirates',
    logo: 'https://logo.clearbit.com/emirates.com',
    flightNumber: 'EK 225',
    from: 'JFK',
    fromCity: 'New York',
    to: 'DXB',
    toCity: 'Dubai',
    departureTime: '10:30 PM',
    arrivalTime: '7:45 PM',
    duration: '12h 15m',
    stops: 'Nonstop',
    price: 1250,
    class: 'Economy',
    seatsAvailable: 5,
  },
  {
    id: '2',
    airline: 'British Airways',
    logo: 'https://logo.clearbit.com/britishairways.com',
    flightNumber: 'BA 178',
    from: 'JFK',
    fromCity: 'New York',
    to: 'LHR',
    toCity: 'London',
    departureTime: '8:00 PM',
    arrivalTime: '8:15 AM',
    duration: '7h 15m',
    stops: 'Nonstop',
    price: 890,
    class: 'Economy',
    seatsAvailable: 12,
  },
  {
    id: '3',
    airline: 'Singapore Airlines',
    logo: 'https://logo.clearbit.com/singaporeair.com',
    flightNumber: 'SQ 32',
    from: 'JFK',
    fromCity: 'New York',
    to: 'SIN',
    toCity: 'Singapore',
    departureTime: '1:00 AM',
    arrivalTime: '6:30 AM',
    duration: '18h 30m',
    stops: 'Nonstop',
    price: 1850,
    class: 'Business',
    seatsAvailable: 3,
  },
  {
    id: '4',
    airline: 'Delta',
    logo: 'https://logo.clearbit.com/delta.com',
    flightNumber: 'DL 123',
    from: 'JFK',
    fromCity: 'New York',
    to: 'LAX',
    toCity: 'Los Angeles',
    departureTime: '6:00 AM',
    arrivalTime: '9:30 AM',
    duration: '5h 30m',
    stops: 'Nonstop',
    price: 450,
    class: 'Economy',
    seatsAvailable: 20,
  },
];

export default function FlightsPage() {
  const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>('roundtrip');
  const [searchQuery, setSearchQuery] = useState({
    from: '',
    to: '',
    departDate: '',
    returnDate: '',
    passengers: '1',
    class: 'economy',
  });

  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Section */}
      <section className="bg-primary-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Find Your Perfect Flight</h1>
            <p className="text-primary-100">Search hundreds of airlines for the best deals</p>
          </div>

          {/* Search Form */}
          <div className="bg-white rounded-2xl shadow-xl p-4 md:p-6">
            {/* Trip Type */}
            <div className="flex flex-wrap gap-4 mb-6">
              {[
                { value: 'roundtrip', label: 'Round Trip' },
                { value: 'oneway', label: 'One Way' },
              ].map((type) => (
                <button
                  key={type.value}
                  onClick={() => setTripType(type.value as 'roundtrip' | 'oneway')}
                  className={`px-6 py-2 rounded-full font-medium transition-colors ${
                    tripType === type.value
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="From where?"
                  value={searchQuery.from}
                  onChange={(e) => setSearchQuery({ ...searchQuery, from: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-0 focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <button 
                className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 self-center lg:rotate-90 xl:rotate-0"
                onClick={() => {
                  const temp = searchQuery.from;
                  setSearchQuery({ ...searchQuery, from: searchQuery.to, to: temp });
                }}
              >
                <ArrowRight className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="To where?"
                  value={searchQuery.to}
                  onChange={(e) => setSearchQuery({ ...searchQuery, to: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-0 focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="relative">
                <label htmlFor="departDate" className="sr-only">Departure date</label>
                <input
                  type="date"
                  id="departDate"
                  min={getMinDate()}
                  value={searchQuery.departDate}
                  onChange={(e) => setSearchQuery({ ...searchQuery, departDate: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border-0 focus:ring-2 focus:ring-primary-500"
                />
              </div>
              {tripType === 'roundtrip' && (
                <div className="relative">
                  <label htmlFor="returnDate" className="sr-only">Return date</label>
                  <input
                    type="date"
                    id="returnDate"
                    min={searchQuery.departDate || getMinDate()}
                    value={searchQuery.returnDate}
                    onChange={(e) => setSearchQuery({ ...searchQuery, returnDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border-0 focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              )}
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={searchQuery.passengers}
                  onChange={(e) => setSearchQuery({ ...searchQuery, passengers: e.target.value })}
                  className="w-full pl-12 pr-8 py-3 rounded-xl bg-gray-50 border-0 focus:ring-2 focus:ring-primary-500 appearance-none cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n} Passenger{n > 1 ? 's' : ''}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
              <Button size="lg" className="md:w-auto px-8">
                <Search className="w-5 h-5 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Available Flights</h2>
              <p className="text-gray-600">124 results found</p>
            </div>
            <div className="flex items-center gap-4">
              <select className="px-4 py-2 rounded-xl border border-gray-200 bg-white">
                <option>Recommended</option>
                <option>Price: Low to High</option>
                <option>Duration: Shortest</option>
                <option>Departure: Earliest</option>
              </select>
            </div>
          </div>

          {/* Flight Cards */}
          <div className="space-y-4">
            {flights.map((flight) => (
              <Card key={flight.id} padding="lg" className="hover:shadow-lg transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  {/* Airline Info */}
                  <div className="flex items-center gap-4 lg:w-48">
                    <img
                      src={flight.logo}
                      alt={flight.airline}
                      className="w-12 h-12 rounded-xl object-contain"
                      onError={(e) => {
                        // Fallback if logo fails to load
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                    <div>
                      <p className="font-medium text-gray-900">{flight.airline}</p>
                      <p className="text-sm text-gray-500">{flight.flightNumber}</p>
                    </div>
                  </div>

                  {/* Flight Route */}
                  <div className="flex-1 flex items-center gap-4 lg:gap-8">
                    <div className="text-center lg:text-left">
                      <p className="text-2xl font-bold text-gray-900">{flight.departureTime}</p>
                      <p className="text-sm text-gray-500">{flight.from}</p>
                      <p className="text-xs text-gray-400">{flight.fromCity}</p>
                    </div>

                    <div className="flex-1 flex flex-col items-center">
                      <div className="flex items-center gap-2 w-full">
                        <div className="h-px bg-gray-300 flex-1" />
                        <Plane className="w-4 h-4 text-gray-400" />
                        <div className="h-px bg-gray-300 flex-1" />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{flight.duration}</p>
                      <p className="text-xs text-gray-400">{flight.stops}</p>
                    </div>

                    <div className="text-center lg:text-right">
                      <p className="text-2xl font-bold text-gray-900">{flight.arrivalTime}</p>
                      <p className="text-sm text-gray-500">{flight.to}</p>
                      <p className="text-xs text-gray-400">{flight.toCity}</p>
                    </div>
                  </div>

                  {/* Price & Book */}
                  <div className="flex items-center justify-between lg:flex-col lg:items-end gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l lg:pl-6">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary-600">${flight.price}</p>
                      <p className="text-sm text-gray-500">per person</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="hidden sm:flex gap-2">
                        <Wifi className="w-4 h-4 text-gray-400" />
                        <Coffee className="w-4 h-4 text-gray-400" />
                        <Briefcase className="w-4 h-4 text-gray-400" />
                      </div>
                      <Button>
                        Select
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-8">
            <Button variant="outline" size="lg">
              Load More Flights
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

