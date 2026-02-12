'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button, Input, Card } from '@/components/ui';
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Home,
  Compass,
  Users as UsersIcon,
  Plane,
  Sparkles,
  Star,
  ArrowRight,
  CheckCircle2,
  Globe,
  Shield,
  CreditCard,
  TrendingUp,
  Award,
  Heart,
  Play,
  Quote,
} from 'lucide-react';

// Hero Section
const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-gray-900/90" />
      </div>

      {/* Animated Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <Globe className="w-4 h-4 text-primary-400" />
            <span className="text-white/90 text-sm font-medium">
              Explore 190+ Countries Worldwide
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 animate-slide-up">
            Discover Your Next{' '}
            <span className="relative">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-secondary-400">
                Adventure
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-primary-500"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 6 Q50 12 100 6 T200 6"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="3"
                  className="opacity-50"
                />
              </svg>
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Unforgettable journeys, trusted guides, and authentic experiences.
            Your passport to the world&apos;s most incredible destinations.
          </p>

          {/* Search Box */}
          <div className="max-w-4xl mx-auto animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="bg-white rounded-2xl shadow-2xl p-2 md:p-3">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Where do you want to go?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-0 focus:ring-2 focus:ring-primary-500 text-gray-900 placeholder-gray-400"
                  />
                </div>
                <div className="hidden md:block w-px bg-gray-200" />
                <div className="flex-1 relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Add dates"
                    className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-0 focus:ring-2 focus:ring-primary-500 text-gray-900 placeholder-gray-400"
                  />
                </div>
                <div className="hidden md:block w-px bg-gray-200" />
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select className="w-full md:w-40 pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-0 focus:ring-2 focus:ring-primary-500 text-gray-900 appearance-none cursor-pointer">
                    <option>2 Guests</option>
                    <option>1 Guest</option>
                    <option>3 Guests</option>
                    <option>4+ Guests</option>
                  </select>
                </div>
                <Button size="lg" className="md:w-auto px-8">
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            {[
              { value: '50K+', label: 'Destinations' },
              { value: '100K+', label: 'Happy Travelers' },
              { value: '500+', label: 'Expert Guides' },
              { value: '24/7', label: 'Support' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white rounded-full animate-scroll" />
        </div>
      </div>
    </section>
  );
};

// Services Section
const ServicesSection = () => {
  const services = [
    {
      icon: Home,
      title: 'Stays & Hotels',
      description: 'Find the perfect accommodation from luxury resorts to cozy apartments',
      color: 'bg-blue-500',
      href: '/stays',
    },
    {
      icon: Compass,
      title: 'Tours & Experiences',
      description: 'Discover unique tours and unforgettable experiences around the world',
      color: 'bg-purple-500',
      href: '/tours',
    },
    {
      icon: UsersIcon,
      title: 'Local Guides',
      description: 'Connect with certified local guides who know every hidden gem',
      color: 'bg-orange-500',
      href: '/guides',
    },
    {
      icon: Plane,
      title: 'Flights',
      description: 'Search and book flights to your dream destinations at best prices',
      color: 'bg-sky-500',
      href: '/flights',
    },
    {
      icon: Sparkles,
      title: 'Student Housing',
      description: 'Find affordable and comfortable housing for students abroad',
      color: 'bg-green-500',
      href: '/students',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Everything You Need to
            <span className="block text-primary-600">Travel the World</span>
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            From planning to booking and experiencing, we have all your travel needs covered
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Link key={service.title} href={service.href}>
                <Card
                  className="h-full group cursor-pointer"
                  padding="lg"
                  hover
                >
                  <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">{service.description}</p>
                  <div className="mt-6 flex items-center text-primary-600 font-medium group-hover:translate-x-2 transition-transform">
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Popular Destinations
const DestinationsSection = () => {
  const destinations = [
    {
      name: 'Paris',
      country: 'France',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80',
      rating: 4.9,
      price: '$1,299',
      tours: 234,
    },
    {
      name: 'Tokyo',
      country: 'Japan',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80',
      rating: 4.8,
      price: '$1,599',
      tours: 189,
    },
    {
      name: 'New York',
      country: 'USA',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80',
      rating: 4.7,
      price: '$1,199',
      tours: 312,
    },
    {
      name: 'Bali',
      country: 'Indonesia',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
      rating: 4.9,
      price: '$899',
      tours: 278,
    },
    {
      name: 'Rome',
      country: 'Italy',
      image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&q=80',
      rating: 4.8,
      price: '$1,399',
      tours: 256,
    },
    {
      name: 'Santorini',
      country: 'Greece',
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80',
      rating: 4.9,
      price: '$1,499',
      tours: 198,
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              Popular Destinations
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
              Most Loved Destinations
            </h2>
          </div>
          <Link
            href="/destinations"
            className="mt-6 md:mt-0 inline-flex items-center text-primary-600 font-medium hover:translate-x-2 transition-transform"
          >
            View All Destinations
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>

        {/* Destinations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <Link key={destination.name} href={`/destinations/${destination.name.toLowerCase()}`}>
              <Card className="group cursor-pointer overflow-hidden" padding="none">
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-semibold text-gray-900">
                      {destination.rating}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {destination.name}
                    </h3>
                    <p className="text-white/80 flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {destination.country}
                    </p>
                  </div>
                </div>
                <div className="p-5 flex items-center justify-between bg-white">
                  <div>
                    <p className="text-sm text-gray-500">{destination.tours} tours available</p>
                    <p className="text-xl font-bold text-primary-600">
                      Starting at {destination.price}
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-600 transition-colors">
                    <ArrowRight className="w-5 h-5 text-primary-600 group-hover:text-white" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

// Why Choose Us Section
const FeaturesSection = () => {
  const features = [
    {
      icon: Shield,
      title: 'Secure Booking',
      description: 'Your payment information is always protected with bank-level encryption',
    },
    {
      icon: Award,
      title: 'Best Price Guarantee',
      description: 'Find a lower price? We\'ll match it and give you an extra 10% off',
    },
    {
      icon: TrendingUp,
      title: 'Local Expertise',
      description: 'Our guides and partners are locals who know their destinations inside out',
    },
    {
      icon: Heart,
      title: '24/7 Support',
      description: 'Round-the-clock assistance for all your travel needs and emergencies',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
              Travel with Confidence
              <span className="block text-primary-600">and Peace of Mind</span>
            </h2>
            <p className="mt-6 text-xl text-gray-600">
              We\'ve helped millions of travelers discover the world\'s most incredible places.
              Here\'s what makes us different:
            </p>

            <div className="mt-10 space-y-8">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/auth/register">
                <Button size="lg">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button variant="outline" size="lg">
                <Play className="w-5 h-5 mr-2" />
                Watch Video
              </Button>
            </div>
          </div>

          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&q=80"
                  alt="Travel"
                  className="rounded-2xl shadow-xl w-full h-48 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=400&q=80"
                  alt="Adventure"
                  className="rounded-2xl shadow-xl w-full h-64 object-cover"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=400&q=80"
                  alt="Culture"
                  className="rounded-2xl shadow-xl w-full h-64 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80"
                  alt="Nature"
                  className="rounded-2xl shadow-xl w-full h-48 object-cover"
                />
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center">
                  <Award className="w-7 h-7 text-primary-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">15+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Solo Traveler',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
      content: 'Roots & Routes made my solo trip to Japan absolutely unforgettable. The local guide they recommended knew all the hidden spots that tourists never find!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Family Vacation',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
      content: 'We booked our family reunion through Roots & Routes and everything was perfect. The accommodations were great and the tour guides were amazing with our kids.',
      rating: 5,
    },
    {
      name: 'Emma Wilson',
      role: 'Student Traveler',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
      content: 'Finding affordable student housing abroad was a breeze. Their platform helped me find the perfect place in Barcelona for my semester exchange.',
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Loved by Travelers
            <span className="block text-primary-600">Worldwide</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} padding="lg" className="relative">
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary-100" />
              <div className="flex items-center space-x-4 mb-6">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex space-x-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed">&ldquo;{testimonial.content}&rdquo;</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = () => {
  return (
    <section className="py-24 bg-primary-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Start Your Adventure?
        </h2>
        <p className="text-xl text-primary-100 mb-10">
          Join thousands of happy travelers and discover your next unforgettable experience
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/auth/register">
            <Button
              size="lg"
              className="bg-white text-primary-600 hover:bg-gray-100 shadow-xl"
            >
              Create Free Account
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              Contact Sales
            </Button>
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 flex flex-wrap justify-center gap-8">
          {[
            { icon: Shield, label: 'Secure Payments' },
            { icon: CreditCard, label: 'Best Price Guarantee' },
            { icon: CheckCircle2, label: 'Verified Reviews' },
          ].map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.label}
                className="flex items-center space-x-2 text-primary-100"
              >
                <Icon className="w-5 h-5" />
                <span>{badge.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Main Page Component
export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ServicesSection />
      <DestinationsSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}

