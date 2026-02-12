# 🌿 ROOTS & ROUTES

## Your Trusted Companion for Unforgettable Travel Experiences

A comprehensive full-stack travel platform built with Next.js, Express, and PostgreSQL. Discover the world's most incredible destinations, book stays, tours, flights, and connect with local experts.

![Roots & Routes Banner](https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80)

---

## 🚀 Features

### Core Features
- 🏨 **Stays & Accommodations** - Hotels, apartments, villas, and unique properties
- 🗺️ **Tours & Experiences** - Curated tours and local adventures
- 👨‍🏫 **Local Guides** - Verified local experts for personalized experiences
- ✈️ **Flight Booking** - Search and book flights worldwide
- 🎓 **Student Housing** - Affordable accommodations for international students
- 💳 **Secure Payments** - Stripe integration for safe transactions
- 👤 **User Dashboard** - Manage bookings, favorites, and profile

### Technical Features
- 🔐 **JWT Authentication** - Secure user authentication and authorization
- 📱 **Responsive Design** - Mobile-first approach for all devices
- 🎨 **Modern UI** - Beautiful, accessible interface with Tailwind CSS
- 🌐 **RESTful API** - Well-structured backend API
- 📊 **Analytics Dashboard** - Admin panel for platform management

---

## 🏗️ Architecture

```
roots-and-routes/
├── frontend/                 # Next.js Frontend
│   ├── src/
│   │   ├── app/            # App Router pages
│   │   ├── components/      # React components
│   │   ├── services/        # API services
│   │   ├── types/           # TypeScript types
│   │   └── lib/             # Utilities
│   └── public/              # Static assets
│
├── backend/                  # Express Backend
│   ├── src/
│   │   ├── config/          # Configuration
│   │   ├── middleware/      # Express middleware
│   │   ├── modules/         # Feature modules
│   │   │   ├── auth/
│   │   │   ├── stays/
│   │   │   ├── students/
│   │   │   ├── guides/
│   │   │   ├── tours/
│   │   │   ├── flights/
│   │   │   ├── payments/
│   │   │   ├── admin/
│   │   │   └── waitlist/
│   │   └── server.ts        # Express server
│   └── prisma/              # Database schema
│
└── README.md
```

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **State**: React Hooks

### Backend
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **Authentication**: JWT + bcrypt
- **Payments**: Stripe API
- **Validation**: Zod

---

## 📦 Installation

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Setup

1. **Clone the repository**
```bash
cd /home/dominic/roots-and-routes
```

2. **Install Frontend Dependencies**
```bash
cd frontend
npm install
```

3. **Install Backend Dependencies**
```bash
cd ../backend
npm install
```

4. **Setup Environment Variables**

Create `.env` file in backend directory:
```env
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/roots_routes"

# JWT
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Frontend URL
FRONTEND_URL="http://localhost:3000"

# Node Environment
NODE_ENV="development"
PORT=3001
```

5. **Setup Database**
```bash
npx prisma generate
npx prisma migrate dev --name init
```

6. **Start Development Servers**

Frontend:
```bash
cd ../frontend
npm run dev
```

Backend (in another terminal):
```bash
cd backend
npm run dev
```

---

## 🔗 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |
| POST | /api/auth/logout | Logout user |

### Stays
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/stays | List all stays |
| GET | /api/stays/:id | Get stay details |
| POST | /api/stays | Create stay (host) |
| PUT | /api/stays/:id | Update stay |
| DELETE | /api/stays/:id | Delete stay |
| POST | /api/stays/:id/book | Book a stay |

### Guides
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/guides | List all guides |
| GET | /api/guides/:id | Get guide profile |
| PUT | /api/guides/:id | Update profile |

### Flights
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/flights/search | Search flights |
| POST | /api/flights/book | Book flight |

### Students
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/students | List student housing |
| POST | /api/students | List property (host) |

### Payments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/payments/create | Create payment intent |
| POST | /api/payments/webhook | Stripe webhook |

---

## 🎨 UI Components

### Buttons
```tsx
import { Button } from '@/components/ui';

<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>

<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

<Button isLoading>Loading</Button>
```

### Cards
```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui';

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>
    Card content here
  </CardContent>
</Card>
```

### Input
```tsx
import { Input } from '@/components/ui';

<Input 
  label="Email"
  placeholder="Enter your email"
  error="Invalid email"
  leftIcon={<Mail />}
/>
```

---

## 📱 Responsive Design

The platform is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

---

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting on API endpoints
- CORS configuration
- Helmet.js security headers
- Input validation with Zod
- SQL injection prevention via Prisma

---

## 🧪 Testing

```bash
# Run frontend tests
cd frontend
npm test

# Run backend tests
cd backend
npm test
```

---

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📞 Support

For support, email support@rootsandroutes.com or join our Discord community.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Prisma](https://www.prisma.io/)
- [Unsplash](https://unsplash.com/) for beautiful images
- [Lucide](https://lucide.dev/) for icons

---

**Built with ❤️ by Roots & Routes Team**

*Your passport to unforgettable adventures around the world.*

