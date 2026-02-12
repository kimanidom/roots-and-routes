'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, Button } from '@/components/ui';
import {
  Search,
  MapPin,
  Star,
  Heart,
  CheckCircle,
  Calendar,
  Globe,
  Clock,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';

const guides = [
  {
    id: '1',
    name: 'Marco Rossi',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    country: 'Italy',
    city: 'Rome',
    languages: ['Italian', 'English', 'Spanish'],
    rating: 4.9,
    reviews: 234,
    ratePerDay: 150,
    bio: 'Professional archaeologist with 15 years of experience leading tours through Rome and the Vatican.',
    specialties: ['History', 'Art', 'Archaeology'],
    verified: true,
    yearsExperience: 15,
    toursCompleted: 1250,
  },
  {
    id: '2',
    name: 'Yuki Tanaka',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    country: 'Japan',
    city: 'Tokyo',
    languages: ['Japanese', 'English', 'Mandarin'],
    rating: 4.8,
    reviews: 189,
    ratePerDay: 180,
    bio: 'Born and raised in Tokyo, I love sharing the hidden gems of my city with visitors from around the world.',
    specialties: ['Food Tours', 'Culture', 'Technology'],
    verified: true,
    yearsExperience: 8,
    toursCompleted: 890,
  },
  {
    id: '3',
    name: 'Ahmed Hassan',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    country: 'Egypt',
    city: 'Cairo',
    languages: ['Arabic', 'English', 'French', 'German'],
    rating: 4.9,
    reviews: 312,
    ratePerDay: 120,
    bio: 'Egyptologist passionate about ancient history. I have been guiding visitors through the pyramids for over 20 years.',
    specialties: ['Ancient Egypt', 'Pyramids', 'Museums'],
    verified: true,
    yearsExperience: 22,
    toursCompleted: 2100,
  },
  {
    id: '4',
    name: 'Sophie Dubois',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    country: 'France',
    city: 'Paris',
    languages: ['French', 'English', 'Italian'],
    rating: 4.7,
    reviews: 156,
    ratePerDay: 200,
    bio: 'Art historian and fashion enthusiast. Let me show you the浪漫 side of Paris beyond the tourist spots.',
    specialties: ['Art', 'Fashion', 'Wine & Gastronomy'],
    verified: true,
    yearsExperience: 10,
    toursCompleted: 680,
  },
  {
    id: '5',
    name: 'Carlos Mendez',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    country: 'Mexico',
    city: 'Mexico City',
    languages: ['Spanish', 'English', 'Portuguese'],
    rating: 4.8,
    reviews: 203,
    ratePerDay: 100,
    bio: 'Foodie and history buff. Join me for an authentic culinary and cultural journey through Mexico City.',
    specialties: ['Food Tours', 'History', 'Markets'],
    verified: true,
    yearsExperience: 12,
    toursCompleted: 1100,
  },
  {
    id: '6',
    name: 'Emma Wilson',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
    country: 'New Zealand',
    city: 'Queenstown',
    languages: ['English', 'Maori'],
    rating: 4.9,
    reviews: 278,
    ratePerDay: 250,
    bio: 'Adventure guide and nature photographer. Explore the stunning landscapes of New Zealand with me.',
    specialties: ['Adventure', 'Nature', 'Photography'],
    verified: true,
    yearsExperience: 7,
    toursCompleted: 520,
  },
];

export default function GuidesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Find Your Local Expert
          </h1>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Connect with verified local guides who will show you the authentic side of every destination
          </p>
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by destination, language, or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl border-0 focus:ring-2 focus:ring-white text-gray-900"
            />
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Top Rated Guides</h2>
              <p className="text-gray-600">500+ verified local experts</p>
            </div>
            <select className="px-4 py-2 rounded-xl border border-gray-200 bg-white">
              <option>Recommended</option>
              <option>Price: Low to High</option>
              <option>Highest Rated</option>
              <option>Most Reviews</option>
            </select>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {guides.map((guide) => (
              <Card key={guide.id} padding="lg" className="hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={guide.avatar}
                    alt={guide.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900">{guide.name}</h3>
                      {guide.verified && (
                        <CheckCircle className="w-4 h-4 text-primary-500" />
                      )}
                    </div>
                    <p className="text-sm text-gray-500 flex items-center mt-1">
                      <MapPin className="w-3 h-3 mr-1" />
                      {guide.city}, {guide.country}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="font-medium text-gray-900">{guide.rating}</span>
                      <span className="text-gray-500 text-sm">({guide.reviews})</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{guide.bio}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {guide.specialties.slice(0, 3).map((specialty) => (
                    <span
                      key={specialty}
                      className="text-xs px-3 py-1 bg-primary-100 text-primary-700 rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {guide.languages.map((lang) => (
                    <span
                      key={lang}
                      className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full"
                    >
                      {lang}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">${guide.ratePerDay}</span>
                    <span className="text-gray-500 text-sm"> / day</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Heart className="w-4 h-4" />
                    </Button>
                    <Link href={`/guides/${guide.id}`}>
                      <Button size="sm">
                        View Profile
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
              Load More Guides
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Are You a Local Guide?
          </h2>
          <p className="text-primary-100 mb-8">
            Join our community of verified guides and share your passion for your city with travelers
          </p>
          <Button
            variant="secondary"
            size="lg"
            className="bg-white text-primary-600 hover:bg-gray-100"
          >
            Apply Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}

