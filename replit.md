# English Flashcard Learning Application

## Overview

This is a gamified English vocabulary learning application targeting Vietnamese speakers. The app uses an interactive flashcard system inspired by Duolingo's learning patterns and Anki's spaced repetition methodology. Users can study English vocabulary through flip-card interactions, view Vietnamese translations, example sentences, and practice typing the words. The application features a dark-themed, modern interface with progress tracking and session management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and data fetching
- Tailwind CSS for utility-first styling with custom dark theme configuration

**UI Component System**
- shadcn/ui component library (New York style variant) built on Radix UI primitives
- Custom component structure using class-variance-authority for consistent variant management
- Comprehensive UI component library including cards, buttons, inputs, badges, progress bars, and form controls
- Path aliases configured for clean imports (`@/components`, `@/lib`, `@/hooks`)

**Design System**
- Dark-mode-first design with HSL-based color system for theme consistency
- Custom CSS variables for colors, spacing, and shadows defined in global styles
- Typography system using Inter (UI elements) and Merriweather (vocabulary words) from Google Fonts
- Responsive layout with mobile-first breakpoints (768px mobile threshold)
- 3D flip animation for flashcards using CSS transforms with perspective effects

**State Management Strategy**
- TanStack Query for server state (flashcards, session data) with infinite stale time
- Local React state for UI interactions (current card index, practice input, flip state)
- Query client configured with optimistic updates and manual cache invalidation
- Custom hooks pattern for reusable logic (useToast, useIsMobile)

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server framework
- TypeScript for type safety across the stack
- Custom middleware for JSON request logging and response capture
- Development hot-reload using tsx

**API Design**
- RESTful API endpoints under `/api` namespace
- Resource-based routing for flashcards (`/api/flashcards`, `/api/flashcards/:id`)
- Session management endpoint (`/api/session`) for progress tracking
- Zod schema validation for request body validation
- Consistent error handling with appropriate HTTP status codes

**Data Layer**
- In-memory storage implementation (MemStorage class) for development
- Interface-based storage abstraction (IStorage) allowing for future database implementations
- Drizzle ORM configured for PostgreSQL (production-ready schema defined)
- Pre-seeded flashcard data for immediate functionality

**Database Schema (Drizzle ORM)**
- `flashcards` table: Stores vocabulary words with Vietnamese translations, English definitions, pronunciation (IPA), example sentences, word types, categories, and difficulty levels
- `sessions` table: Tracks user progress with review count and current card index
- UUID primary keys using PostgreSQL's `gen_random_uuid()`
- Schema validation using drizzle-zod for type-safe database operations

### External Dependencies

**Database**
- PostgreSQL configured via Neon serverless driver (@neondatabase/serverless)
- Connection string expected via DATABASE_URL environment variable
- Drizzle Kit for schema migrations and database management

**UI Libraries**
- Radix UI primitives for accessible, unstyled component foundations (accordion, dialog, dropdown, popover, tooltip, etc.)
- Embla Carousel for potential carousel interactions
- Lucide React for consistent icon system
- cmdk for command palette functionality

**Development Tools**
- Replit-specific plugins: runtime error overlay, cartographer, dev banner (development mode only)
- PostCSS with Tailwind CSS and Autoprefixer for CSS processing
- ESBuild for production server bundling

**Validation & Forms**
- Zod for runtime type validation and schema definition
- React Hook Form with @hookform/resolvers for form management
- Drizzle-zod for deriving Zod schemas from database tables

**Utilities**
- class-variance-authority (cva) for component variant management
- clsx and tailwind-merge for conditional className handling
- date-fns for date manipulation and formatting
- nanoid for unique ID generation