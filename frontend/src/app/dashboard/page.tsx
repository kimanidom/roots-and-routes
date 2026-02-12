'use client';

import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui';
import {
  Home,
  Compass,
  Users,
  Plane,
  Sparkles,
  Calendar,
  DollarSign,
  TrendingUp,
  Bell,
  Search,
  Menu,
  ChevronRight,
  MapPin,
  Star,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
  Settings,
  LogOut,
  Heart,
  Globe,
} from 'lucide-react';

// Stats Card Component
const StatsCard = ({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  iconBg,
}: {
  title: string;
  value: string;
  change: string;
  changeType: 'up' | 'down';
  icon: React.ElementType;
  iconBg: string;
}) => (
  <Card padding="lg">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
        <div className="flex items-center mt-2">
          {changeType === 'up' ? (
            <ArrowUpRight className="w-4 h-4 text-green-500" />
          ) : (
            <ArrowDownRight className="w-4 h-4 text-red-500" />
          )}
          <span
            className={`text-sm font-medium ${
              changeType === 'up' ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {change}
          </span>
          <span className="text-sm text-gray-500 ml-1">vs last month</span>
        </div>
      </div>
      <div className={`p-3 rounded-xl ${iconBg}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
    </div>
  </Card>
);

// Booking Card Component
const BookingCard = ({
  image,
  title,
  location,
  date,
  status,
  price,
}: {
  image: string;
  title: string;
  location: string;
  date: string;
  status: 'confirmed' | 'pending' | 'completed';
  price: string;
}) => {
  const statusColors = {
    confirmed: 'bg-green-100 text-green-700',
    pending: 'bg-yellow-100 text-yellow-700',
    completed: 'bg-gray-100 text-gray-700',
  };

  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
      <img
        src={image}
        alt={title}
        className="w-20 h-20 rounded-xl object-cover"
      />
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-900 truncate">{title}</h4>
        <div className="flex items-center text-sm text-gray-500 mt-1">
          <MapPin className="w-4 h-4 mr-1" />
          {location}
        </div>
        <div className="flex items-center text-sm text-gray-500 mt-1">
          <Clock className="w-4 h-4 mr-1" />
          {date}
        </div>
      </div>
      <div className="text-right">
        <span
          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}
        >
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
        <p className="font-semibold text-gray-900 mt-2">{price}</p>
      </div>
    </div>
  );
};

// Recent Activity Item
const ActivityItem = ({
  icon: Icon,
  iconBg,
  title,
  description,
  time,
}: {
  icon: React.ElementType;
  iconBg: string;
  title: string;
  description: string;
  time: string;
}) => (
  <div className="flex items-start gap-4">
    <div className={`p-2 rounded-lg ${iconBg}`}>
      <Icon className="w-4 h-4 text-white" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-medium text-gray-900">{title}</p>
      <p className="text-sm text-gray-500 truncate">{description}</p>
    </div>
    <span className="text-xs text-gray-400 whitespace-nowrap">{time}</span>
  </div>
);

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Sidebar */}
      <aside className="fixed left-0 top-20 bottom-0 w-64 bg-white border-r border-gray-200 hidden lg:block overflow-y-auto">
        <div className="p-6">
          <nav className="space-y-1">
            {[
              { icon: Home, label: 'Dashboard', href: '/dashboard', active: true },
              { icon: Compass, label: 'My Trips', href: '/dashboard/trips' },
              { icon: Calendar, label: 'Bookings', href: '/dashboard/bookings' },
              { icon: Heart, label: 'Saved Places', href: '/dashboard/saved' },
              { icon: CreditCard, label: 'Payments', href: '/dashboard/payments' },
              { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    item.active
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <Link
              href="/auth/login"
              className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Sign Out</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome back, John! 👋</h1>
              <p className="text-gray-600 mt-1">Here&apos;s what&apos;s happening with your trips</p>
            </div>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                />
              </div>
              <button className="relative p-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Bookings"
              value="24"
              change="+12%"
              changeType="up"
              icon={Compass}
              iconBg="bg-blue-500"
            />
            <StatsCard
              title="Upcoming Trips"
              value="5"
              change="+2"
              changeType="up"
              icon={Calendar}
              iconBg="bg-primary-500"
            />
            <StatsCard
              title="Total Spent"
              value="$8,450"
              change="-$320"
              changeType="down"
              icon={DollarSign}
              iconBg="bg-secondary-500"
            />
            <StatsCard
              title="Reward Points"
              value="2,450"
              change="+320"
              changeType="up"
              icon={TrendingUp}
              iconBg="bg-green-500"
            />
          </div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Bookings */}
            <div className="lg:col-span-2">
              <Card padding="lg">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Upcoming Bookings</h2>
                  <Link
                    href="/dashboard/bookings"
                    className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center"
                  >
                    View All
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
                <div className="space-y-4">
                  <BookingCard
                    image="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&q=80"
                    title="Grand Luxury Hotel"
                    location="Paris, France"
                    date="Dec 15 - Dec 20, 2024"
                    status="confirmed"
                    price="$1,250"
                  />
                  <BookingCard
                    image="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=200&q=80"
                    title="Eiffel Tower Tour"
                    location="Paris, France"
                    date="Dec 16, 2024"
                    status="pending"
                    price="$89"
                  />
                  <BookingCard
                    image="https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=200&q=80"
                    title="Ubud Cultural Experience"
                    location="Bali, Indonesia"
                    date="Jan 10 - Jan 15, 2025"
                    status="confirmed"
                    price="$450"
                  />
                </div>
              </Card>

              {/* Quick Actions */}
              <Card padding="lg" className="mt-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { icon: Plane, label: 'Book Flight', href: '/flights', color: 'bg-sky-500' },
                    { icon: Home, label: 'Find Stay', href: '/stays', color: 'bg-primary-500' },
                    { icon: Compass, label: 'Explore Tours', href: '/tours', color: 'bg-purple-500' },
                    { icon: Users, label: 'Find Guide', href: '/guides', color: 'bg-orange-500' },
                  ].map((action) => {
                    const Icon = action.icon;
                    return (
                      <Link
                        key={action.label}
                        href={action.href}
                        className="flex flex-col items-center justify-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                      >
                        <div className={`p-3 rounded-xl ${action.color} mb-3`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-medium text-gray-700">{action.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </Card>
            </div>

            {/* Right Column - Activity & Rewards */}
            <div className="space-y-8">
              {/* User Profile Card */}
              <Card padding="lg">
                <div className="text-center">
                  <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80"
                    alt="User"
                    className="w-20 h-20 rounded-full object-cover mx-auto mb-4 ring-4 ring-primary-100"
                  />
                  <h3 className="text-xl font-bold text-gray-900">John Doe</h3>
                  <p className="text-gray-500">john@example.com</p>
                  <div className="mt-6 p-4 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white/80 text-sm">Reward Points</span>
                      <Star className="w-5 h-5 text-yellow-300" />
                    </div>
                    <p className="text-3xl font-bold text-white">2,450</p>
                    <p className="text-white/80 text-sm mt-1">Gold Member</p>
                  </div>
                </div>
              </Card>

              {/* Recent Activity */}
              <Card padding="lg">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
                <div className="space-y-4">
                  <ActivityItem
                    icon={Home}
                    iconBg="bg-primary-500"
                    title="Booking Confirmed"
                    description="Grand Luxury Hotel, Paris"
                    time="2 hours ago"
                  />
                  <ActivityItem
                    icon={DollarSign}
                    iconBg="bg-green-500"
                    title="Payment Processed"
                    description="$1,250 - Hotel Booking"
                    time="5 hours ago"
                  />
                  <ActivityItem
                    icon={Star}
                    iconBg="bg-yellow-500"
                    title="Review Received"
                    description="5-star review for your guide"
                    time="1 day ago"
                  />
                  <ActivityItem
                    icon={Globe}
                    iconBg="bg-blue-500"
                    title="New Destination"
                    description="Added Bali to your wishlist"
                    time="2 days ago"
                  />
                </div>
              </Card>

              {/* Recommended */}
              <Card padding="lg">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Recommended for You</h2>
                <div className="relative rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400&q=80"
                    alt="Maldives"
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h4 className="text-white font-bold">Maldives Paradise</h4>
                    <p className="text-white/80 text-sm">Starting from $899</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

