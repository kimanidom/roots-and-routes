'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, Button } from '@/components/ui';
import {
  Search,
  MapPin,
  Star,
  Heart,
  BookOpen,
  Users,
  Calendar,
  ArrowRight,
  CheckCircle,
  GraduationCap,
  Home,
  DollarSign,
} from 'lucide-react';

const studentHosts = [
  {
    id: '1',
    hostName: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    country: 'UK',
    city: 'London',
    university: 'University College London',
    monthlyRate: 800,
    roomType: 'Private',
    rating: 4.8,
    reviews: 45,
    description: 'Modern flat near UCL, perfect for international students. Includes all utilities and weekly cleaning.',
    amenities: ['WiFi', 'Kitchen', 'Laundry', 'Study Room'],
    moveInDate: 'Sept 2024',
    duration: '10 months',
  },
  {
    id: '2',
    hostName: 'Michael Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    country: 'USA',
    city: 'New York',
    university: 'NYU',
    monthlyRate: 1200,
    roomType: 'Shared',
    rating: 4.9,
    reviews: 67,
    description: 'Spacious apartment in Brooklyn, walking distance to NYU. Great community of international students.',
    amenities: ['WiFi', 'Gym', 'Rooftop', 'Concierge'],
    moveInDate: 'Aug 2024',
    duration: '12 months',
  },
  {
    id: '3',
    hostName: 'Emma Wilson',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    country: 'Australia',
    city: 'Melbourne',
    university: 'University of Melbourne',
    monthlyRate: 650,
    roomType: 'Studio',
    rating: 4.7,
    reviews: 34,
    description: 'Cozy studio apartment near the university campus. Perfect for focused study and quiet living.',
    amenities: ['WiFi', 'Kitchenette', 'Study Desk', 'Bike Storage'],
    moveInDate: 'July 2024',
    duration: '6 months',
  },
  {
    id: '4',
    hostName: 'David Park',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    country: 'Canada',
    city: 'Toronto',
    university: 'University of Toronto',
    monthlyRate: 700,
    roomType: 'Private',
    rating: 4.8,
    reviews: 52,
    description: 'Beautiful house with multiple international students. Great for networking and making friends.',
    amenities: ['WiFi', 'Kitchen', 'Library', 'Garden'],
    moveInDate: 'Sept 2024',
    duration: '8 months',
  },
  {
    id: '5',
    hostName: 'Lisa Martin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
    country: 'France',
    city: 'Paris',
    university: 'Sorbonne University',
    monthlyRate: 750,
    roomType: 'Shared',
    rating: 4.6,
    reviews: 28,
    description: 'Charming apartment in the Latin Quarter. Experience authentic Parisian student life!',
    amenities: ['WiFi', 'Kitchen', 'Washer', 'Balcony'],
    moveInDate: 'Oct 2024',
    duration: '10 months',
  },
  {
    id: '6',
    hostName: 'James Taylor',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    country: 'Germany',
    city: 'Berlin',
    university: 'Humboldt University',
    monthlyRate: 550,
    roomType: 'Private',
    rating: 4.9,
    reviews: 41,
    description: 'Modern WG (shared apartment) in vibrant Kreuzberg. Perfect for exploring Berlin\'s student scene.',
    amenities: ['WiFi', 'Kitchen', 'Bike Room', 'Terrace'],
    moveInDate: 'Oct 2024',
    duration: '12 months',
  },
];

export default function StudentsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-secondary-600 to-primary-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GraduationCap className="w-10 h-10 text-white" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Student Housing
            </h1>
          </div>
          <p className="text-xl text-secondary-100 mb-8 max-w-2xl mx-auto">
            Find affordable and comfortable housing near top universities worldwide. Connect with verified hosts and fellow students.
          </p>
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by city, university, or country..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl border-0 focus:ring-2 focus:ring-white text-gray-900"
            />
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4">
            {[
              { label: 'All Countries', icon: '🌍' },
              { label: 'United Kingdom', icon: '🇬🇧' },
              { label: 'United States', icon: '🇺🇸' },
              { label: 'Australia', icon: '🇦🇺' },
              { label: 'Canada', icon: '🇨🇦' },
              { label: 'Germany', icon: '🇩🇪' },
            ].map((filter) => (
              <button
                key={filter.label}
                className="px-4 py-2 rounded-full border border-gray-200 hover:border-primary-500 hover:bg-primary-50 transition-colors text-sm font-medium text-gray-700 flex items-center gap-2"
              >
                <span>{filter.icon}</span>
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Available Listings</h2>
              <p className="text-gray-600">124 verified hosts</p>
            </div>
            <select className="px-4 py-2 rounded-xl border border-gray-200 bg-white">
              <option>Recommended</option>
              <option>Price: Low to High</option>
              <option>Highest Rated</option>
              <option>Newest First</option>
            </select>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {studentHosts.map((host) => (
              <Card key={host.id} padding="lg" className="hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={host.avatar}
                    alt={host.hostName}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900">{host.hostName}</h3>
                      <CheckCircle className="w-4 h-4 text-primary-500" />
                    </div>
                    <p className="text-sm text-gray-500 flex items-center mt-1">
                      <MapPin className="w-3 h-3 mr-1" />
                      {host.city}, {host.country}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="font-medium text-gray-900">{host.rating}</span>
                      <span className="text-gray-500 text-sm">({host.reviews})</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs px-2 py-1 bg-secondary-100 text-secondary-700 rounded-full">
                    {host.roomType} Room
                  </span>
                  <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                    {host.university}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{host.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {host.amenities.slice(0, 3).map((amenity) => (
                    <span
                      key={amenity}
                      className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full"
                    >
                      {amenity}
                    </span>
                  ))}
                  {host.amenities.length > 3 && (
                    <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                      +{host.amenities.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {host.moveInDate}
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    {host.duration}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">${host.monthlyRate}</span>
                    <span className="text-gray-500 text-sm"> / month</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Heart className="w-4 h-4" />
                    </Button>
                    <Link href={`/students/${host.id}`}>
                      <Button size="sm">
                        View Details
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Listings
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Home className="w-16 h-16 text-white mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-4">
            Have Extra Space?
          </h2>
          <p className="text-primary-100 mb-8">
            Become a student host and earn extra income while helping international students find their perfect home away from home.
          </p>
          <Button
            variant="secondary"
            size="lg"
            className="bg-white text-primary-600 hover:bg-gray-100"
          >
            Become a Host
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}

