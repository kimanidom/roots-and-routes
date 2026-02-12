'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, Button } from '@/components/ui';
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Star,
  Heart,
  Filter,
  Grid,
  List,
  ChevronDown,
  Wifi,
  Car,
  Coffee,
  Dumbbell,
  Waves,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

const stays = [
  {
    id: '1',
    title: 'Luxury Beach Resort',
    location: 'Maldives',
    country: 'Maldives',
    price: 450,
    rating: 4.9,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    amenities: ['Wifi', 'Pool', 'Spa', 'Restaurant'],
    type: 'Resort',
    superhost: true,
  },
  {
    id: '2',
    title: 'Cozy Mountain Cabin',
    location: 'Aspen, Colorado',
    country: 'USA',
    price: 280,
    rating: 4.8,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&q=80',
    amenities: ['Wifi', 'Fireplace', 'Parking', 'Hot Tub'],
    type: 'Cabin',
    superhost: true,
  },
  {
    id: '3',
    title: 'Modern City Apartment',
    location: 'Tokyo, Japan',
    country: 'Japan',
    price: 180,
    rating: 4.7,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    amenities: ['Wifi', 'Kitchen', 'Washer', 'Gym'],
    type: 'Apartment',
    superhost: false,
  },
  {
    id: '4',
    title: 'Historic Villa with Garden',
    location: 'Tuscany, Italy',
    country: 'Italy',
    price: 350,
    rating: 4.9,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    amenities: ['Wifi', 'Pool', 'Garden', 'Parking'],
    type: 'Villa',
    superhost: true,
  },
  {
    id: '5',
    title: 'Beachfront Bungalow',
    location: 'Bali, Indonesia',
    country: 'Indonesia',
    price: 120,
    rating: 4.6,
    reviews: 445,
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80',
    amenities: ['Wifi', 'Beach Access', 'Breakfast', 'Pool'],
    type: 'Bungalow',
    superhost: false,
  },
  {
    id: '6',
    title: 'Arctic Glass Igloo',
    location: 'Lapland, Finland',
    country: 'Finland',
    price: 520,
    rating: 4.9,
    reviews: 167,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
    amenities: ['Wifi', 'Aurora View', 'Breakfast', 'Spa'],
    type: 'Igloo',
    superhost: true,
  },
];

const amenitiesList = [
  { icon: Wifi, label: 'Wifi' },
  { icon: Car, label: 'Free Parking' },
  { icon: Coffee, label: 'Breakfast' },
  { icon: Dumbbell, label: 'Gym' },
  { icon: Waves, label: 'Pool' },
  { icon: Sparkles, label: 'Spa' },
];

export default function StaysPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Search Section */}
      <section className="bg-primary-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-4 md:p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Where are you going?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-0 focus:ring-2 focus:ring-primary-500 text-gray-900"
                />
              </div>
              <div className="hidden md:block w-px bg-gray-200" />
              <div className="flex-1 relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Check in - Check out"
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-0 focus:ring-2 focus:ring-primary-500 text-gray-900"
                />
              </div>
              <div className="hidden md:block w-px bg-gray-200" />
              <div className="relative">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select className="w-full md:w-48 pl-12 pr-8 py-3 rounded-xl bg-gray-50 border-0 focus:ring-2 focus:ring-primary-500 text-gray-900 appearance-none cursor-pointer">
                  <option>2 Guests</option>
                  <option>1 Guest</option>
                  <option>3 Guests</option>
                  <option>4+ Guests</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
              <Button size="lg" className="md:w-auto px-8">
                <Search className="w-5 h-5 mr-2" />
                Search
              </Button>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-gray-100">
              {amenitiesList.map((amenity) => {
                const Icon = amenity.icon;
                return (
                  <button
                    key={amenity.label}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-sm text-gray-700"
                  >
                    <Icon className="w-4 h-4" />
                    {amenity.label}
                  </button>
                );
              })}
              <button className="flex items-center gap-2 px-4 py-2 rounded-full border-2 border-gray-200 hover:border-primary-500 transition-colors text-sm text-gray-600">
                <Filter className="w-4 h-4" />
                More Filters
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Stays Worldwide</h1>
              <p className="text-gray-600 mt-1">2,500+ properties to choose from</p>
            </div>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <select className="px-4 py-2 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-primary-500 text-gray-700">
                <option>Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Highest Rated</option>
              </select>
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2.5 ${viewMode === 'grid' ? 'bg-primary-50 text-primary-600' : 'bg-white text-gray-500'}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2.5 ${viewMode === 'list' ? 'bg-primary-50 text-primary-600' : 'bg-white text-gray-500'}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Grid View */}
          {viewMode === 'grid' ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {stays.map((stay) => (
                <Link key={stay.id} href={`/stays/${stay.id}`}>
                  <Card className="group cursor-pointer overflow-hidden" padding="none" hover>
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={stay.image}
                        alt={stay.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <button
                        className="absolute top-4 right-4 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-colors"
                        onClick={(e) => e.preventDefault()}
                      >
                        <Heart className="w-5 h-5 text-gray-600 hover:text-red-500" />
                      </button>
                      {stay.superhost && (
                        <div className="absolute top-4 left-4 px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">
                          Superhost
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                            {stay.title}
                          </h3>
                          <p className="text-sm text-gray-500 flex items-center mt-1">
                            <MapPin className="w-4 h-4 mr-1" />
                            {stay.location}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                          <span className="font-medium text-gray-900">{stay.rating}</span>
                          <span className="text-gray-500 text-sm">({stay.reviews})</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {stay.amenities.slice(0, 3).map((amenity) => (
                          <span
                            key={amenity}
                            className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                        <div>
                          <span className="text-2xl font-bold text-gray-900">${stay.price}</span>
                          <span className="text-gray-500"> / night</span>
                        </div>
                        <Link href={`/stays/${stay.id}`}>
                          <Button variant="ghost" size="sm">
                            View Details
                            <ArrowRight className="w-4 h-4 ml-1" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            // List View
            <div className="space-y-6">
              {stays.map((stay) => (
                <Link key={stay.id} href={`/stays/${stay.id}`}>
                  <Card className="group cursor-pointer overflow-hidden" padding="none" hover>
                    <div className="flex flex-col md:flex-row">
                      <div className="relative md:w-80 h-64 md:h-auto overflow-hidden">
                        <img
                          src={stay.image}
                          alt={stay.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        {stay.superhost && (
                          <div className="absolute top-4 left-4 px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">
                            Superhost
                          </div>
                        )}
                      </div>
                      <div className="flex-1 p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <span className="text-sm text-primary-600 font-medium">{stay.type}</span>
                              <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors mt-1">
                                {stay.title}
                              </h3>
                              <p className="text-gray-500 flex items-center mt-1">
                                <MapPin className="w-4 h-4 mr-1" />
                                {stay.location}
                              </p>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                              <span className="font-bold text-gray-900">{stay.rating}</span>
                              <span className="text-gray-500">({stay.reviews})</span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2 mt-4">
                            {stay.amenities.map((amenity) => (
                              <span
                                key={amenity}
                                className="text-sm px-3 py-1 bg-gray-100 text-gray-600 rounded-full"
                              >
                                {amenity}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                          <div>
                            <span className="text-2xl font-bold text-gray-900">${stay.price}</span>
                            <span className="text-gray-500"> / night</span>
                          </div>
                          <Button variant="outline">
                            View Details
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Properties
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

