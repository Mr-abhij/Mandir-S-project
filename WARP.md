# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is **Pilgrim Flow Pilot** - a Smart Pilgrim Queue Management System built for temple crowd management. It's a React-based web application that provides digital token booking, real-time crowd monitoring, and AI-powered forecasting for temple visitors.

The project is built using Lovable.dev and integrates with a planned Flask backend for production deployment.

## Development Commands

### Essential Commands
```powershell
# Install dependencies
npm install

# Start development server (runs on localhost:8080)
npm run dev

# Build for production
npm run build

# Build for development
npm run build:dev

# Run linter
npm run lint

# Preview production build
npm run preview
```

### Development Server
- The development server runs on **port 8080** (configured in `vite.config.ts`)
- Uses Vite with React SWC plugin for fast hot reloading
- Includes component tagging for development mode via `lovable-tagger`

## Architecture & Code Structure

### Core Tech Stack
- **Frontend**: React 18 + TypeScript + Vite
- **UI Framework**: shadcn/ui components with Radix UI primitives
- **Styling**: Tailwind CSS with custom temple-themed variants
- **State Management**: React Query (@tanstack/react-query) for server state
- **Routing**: React Router DOM
- **Forms**: React Hook Form with Zod validation
- **Backend API**: Mock API layer (intended for Flask backend integration)

### Project Structure
```
src/
├── components/
│   ├── ui/                 # shadcn/ui components (reusable primitives)
│   ├── pilgrim/           # Pilgrim-specific features
│   ├── authority/         # Admin/authority components
│   ├── public/           # Public display components (LED board, kiosk)
│   └── layout/           # Navigation and layout components
├── pages/                # Route components
├── lib/
│   ├── api.ts           # API layer with TypeScript interfaces
│   └── utils.ts         # Utility functions
└── hooks/               # Custom React hooks
```

### Key Architecture Patterns

#### Component Organization
- **UI Components**: Located in `src/components/ui/` - these are shadcn/ui components, do not modify directly
- **Feature Components**: Organized by user type (pilgrim, authority, public)
- **Page Components**: Top-level route handlers in `src/pages/`

#### API Layer (`src/lib/api.ts`)
- Centralized API interface with TypeScript definitions
- Currently uses mock data with `Promise`-based delays to simulate network requests
- Structured for easy Flask backend integration
- Key interfaces: `User`, `Token`, `CrowdStatus`, `TokenStats`, `ForecastData`

#### State Management
- React Query for server state and caching
- Local component state for UI interactions
- Toast notifications via sonner

#### Styling System
- Tailwind CSS with custom temple-themed classes
- CSS custom properties for theming (see `src/index.css`)
- Custom variants: `temple-card`, `temple-heading`, `temple-gradient`, `temple-transition`
- Dark mode support via `next-themes`

### User Flows & Features

#### Pilgrim Features
1. **Digital Token Booking** (`/book-token`) - QR code generation for darshan slots
2. **My Tokens** (`/my-tokens`) - View and manage booked tokens
3. **Live Crowd Status** (`/crowd-status`) - Real-time temple occupancy
4. **AI Forecast** (`/forecast`) - Predictive crowd analytics
5. **Smart Alerts** (`/alerts`) - Personalized notifications

#### Authority Features
1. **Admin Login** (`/authority`) - Credential-based access
2. **Dashboard** (`/authority/dashboard`) - Token statistics and crowd management

#### Public Displays
1. **LED Board** (`/public/led-board`) - Public information display
2. **Offline Kiosk** (`/public/kiosk`) - Standalone booking terminal

## Development Guidelines

### Component Development
- Follow the established component structure in `src/components/`
- Use TypeScript interfaces defined in `src/lib/api.ts` for data typing
- Implement loading states and error handling for all API calls
- Use the custom toast system for user feedback

### API Integration
- Mock API calls are in `src/lib/api.ts` with `// Mock API call` comments
- Replace mock implementations with actual Flask endpoint calls
- Maintain existing TypeScript interfaces when integrating real backend
- Expected Flask endpoints are documented in API comments

### Styling
- Use existing Tailwind utility classes and custom temple theme variants
- Extend theme in `tailwind.config.ts` if new design tokens are needed
- Follow the established visual hierarchy with `temple-*` utility classes

### Route Structure
- All routes are defined in `src/App.tsx`
- New pages should be added to `src/pages/` and imported in App.tsx
- Follow the existing naming convention: `PageName + Page.tsx`

## Backend Integration Notes

The frontend is designed to integrate with a Flask backend. Key integration points:

### Expected API Endpoints
- `POST /api/book-token` - Token booking
- `GET /api/my-tokens/:phone` - User's tokens
- `GET /api/crowd-status` - Live crowd data
- `GET /api/forecast` - AI predictions
- `POST /api/admin/login` - Authority authentication
- `GET /api/token-stats` - Dashboard statistics

### Data Flow
- All API calls go through the centralized `api` object in `src/lib/api.ts`
- React Query handles caching and revalidation
- Mock delays simulate real network conditions for development

## Special Considerations

### Lovable.dev Integration
- This project was created with Lovable.dev platform
- Changes made via Lovable are automatically committed
- The `lovable-tagger` plugin in development helps track component usage

### Theme System
- Custom CSS properties in `src/index.css` define temple-specific colors
- Dark/light mode toggle supported
- Extended color palette includes `primary-glow`, `warning`, `success` variants

### Mobile Responsiveness
- All components are designed mobile-first
- Uses Tailwind responsive prefixes (`md:`, `lg:`, etc.)
- Touch-friendly interface for kiosk and mobile users