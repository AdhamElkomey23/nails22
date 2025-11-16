# Ambiance Beauty Salon - Booking System

## Overview

A luxury beauty salon website with an integrated booking system. The application features a sophisticated, minimalist design inspired by premium beauty brands (Glossier, Aesop) with a focus on elegant presentation and seamless appointment booking. The platform showcases salon services (hair washing, styling, treatments, coloring) with high-quality imagery and enables clients to book appointments directly through an intuitive interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript
- Single-page application (SPA) using Vite as the build tool
- Client-side routing implemented with Wouter for lightweight navigation
- Component-based architecture with shadcn/ui design system

**UI Design System**:
- Design philosophy: "Luxurious Restraint" with generous whitespace and refined typography
- Typography: Playfair Display (serif) for headers, Montserrat (sans-serif) for body text
- Color scheme: Neutral tones (30° hue) with warm accents
- Styling: Tailwind CSS with custom design tokens and CSS variables
- Component library: Radix UI primitives wrapped in custom shadcn/ui components

**State Management**:
- TanStack Query (React Query) for server state management and API caching
- React Hook Form with Zod validation for form handling
- Local component state using React hooks

**Page Structure**:
- Single-page home layout with 7 sections (Hero, Introduction, Services, Testimonials, Gallery, Booking, Contact)
- Full-screen hero section with luxury imagery and prominent CTA
- Grid-based service showcase with imagery and pricing
- Integrated booking form with calendar date selection

### Backend Architecture

**Server Framework**: Express.js (Node.js)
- RESTful API design pattern
- Middleware stack: JSON body parsing, request logging, error handling
- Development: Hot module replacement via Vite middleware integration
- Production: Static file serving from compiled bundle

**API Endpoints**:
- `POST /api/bookings` - Create new booking (with Zod schema validation)
- `GET /api/bookings` - Retrieve all bookings
- `GET /api/bookings/:id` - Retrieve specific booking by ID

**Request Validation**:
- Zod schemas for runtime type validation
- Schema defined in shared directory for type safety across client/server
- User-friendly error messages via zod-validation-error

### Data Storage

**Current Implementation**: In-memory storage (MemStorage class)
- Bookings stored in Map data structure keyed by UUID
- Temporary storage that resets on server restart
- Suitable for development and demonstration

**Database Schema** (Drizzle ORM):
- Configured for PostgreSQL via Neon serverless driver
- Schema location: `shared/schema.ts`
- Bookings table structure:
  - `id`: UUID primary key (auto-generated)
  - `service`: Text (required) - selected service type
  - `date`: Text (required) - appointment date
  - `time`: Text (required) - appointment time slot
  - `name`: Text (required) - client name (min 2 characters)
  - `email`: Text (required) - validated email format
  - `phone`: Text (required) - phone number (min 10 characters)
  - `specialRequests`: Text (optional) - additional client notes
  - `createdAt`: Timestamp (auto-generated)

**Migration Strategy**:
- Drizzle Kit configured for schema migrations
- Migration files output to `./migrations` directory
- Push command: `npm run db:push` applies schema to database

### Authentication & Authorization

**Current State**: No authentication implemented
- Public booking API accessible without authentication
- Suitable for customer-facing booking interface

**Future Considerations**:
- Admin authentication would be needed for booking management dashboard
- Session management via connect-pg-simple (already included)

## External Dependencies

### Third-Party Services

**Database**: 
- Neon Serverless PostgreSQL (configured but not actively used)
- Connection via `@neondatabase/serverless` driver
- DATABASE_URL environment variable required for activation

**Design & UI Libraries**:
- Radix UI: Accessible component primitives (dialogs, popovers, forms, etc.)
- shadcn/ui: Pre-styled component system built on Radix
- Tailwind CSS: Utility-first styling framework
- Embla Carousel: Touch-friendly carousel component

**Form & Validation**:
- React Hook Form: Performance-optimized form handling
- Zod: TypeScript-first schema validation
- @hookform/resolvers: Integration between Hook Form and Zod

**Data Fetching**:
- TanStack Query: Asynchronous state management with caching
- Built-in retry logic and background refetching

**Development Tools**:
- Replit-specific plugins: Runtime error overlay, cartographer, dev banner
- TypeScript: Type safety across entire stack
- ESBuild: Fast server-side bundling for production

### Asset Management

**Images**: 
- Generated salon imagery stored in `attached_assets/generated_images/`
- Service photos, testimonials, interior shots, and transformation showcases
- Imported via Vite's asset handling with automatic optimization

**Fonts**:
- Google Fonts: Playfair Display and Montserrat
- Preconnected in HTML for performance optimization