# Portfolio Website

## Overview

This is a full-stack portfolio website built with React and Express that allows users to showcase projects, interact through comments and likes, and manage content through an admin interface. The application features user authentication through Replit's OIDC system, a modern UI built with shadcn/ui components, and a PostgreSQL database for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React SPA**: Single-page application using React 18 with TypeScript
- **Routing**: Wouter for client-side routing with conditional access based on authentication
- **State Management**: TanStack React Query for server state management and caching
- **UI Framework**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and responsive design
- **Form Handling**: React Hook Form with Zod validation schemas

### Backend Architecture
- **Express.js Server**: RESTful API with middleware for logging, error handling, and session management
- **Database Layer**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Authentication**: Passport.js with OpenID Connect integration for Replit authentication
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple
- **API Structure**: Route-based organization with role-based access control

### Database Design
- **Users Table**: Stores user profiles with admin flags for authorization
- **Projects Table**: Portfolio projects with categories, status, and engagement metrics
- **Categories Table**: Project organization with customizable colors and descriptions
- **Comments System**: User comments on projects with relationship to users
- **Contact Messages**: Form submissions for portfolio contact
- **About Content**: Configurable portfolio content and skills display
- **Sessions Table**: Secure session storage for authentication persistence

### Authentication & Authorization
- **Replit OIDC**: OpenID Connect integration for seamless authentication
- **Role-Based Access**: Admin users have content management privileges
- **Session Security**: HTTP-only cookies with secure flags and TTL management
- **Route Protection**: Authentication middleware protecting sensitive endpoints

### Development Architecture
- **Monorepo Structure**: Shared schema between client and server in TypeScript
- **Build System**: Vite for frontend bundling with hot module replacement
- **Database Migrations**: Drizzle Kit for schema management and migrations
- **Path Aliases**: TypeScript path mapping for clean imports across layers

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL connection pooling for Neon database
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect support
- **@tanstack/react-query**: Server state management and caching
- **express**: Node.js web framework for API server
- **passport**: Authentication middleware with OpenID Connect strategy

### UI and Styling
- **@radix-ui/react-***: Headless UI components for accessibility
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx**: Conditional className utilities

### Authentication Services
- **openid-client**: OpenID Connect client implementation
- **express-session**: Session middleware for Express
- **connect-pg-simple**: PostgreSQL session store adapter

### Development Tools
- **tsx**: TypeScript execution for development server
- **esbuild**: JavaScript bundler for production builds
- **@replit/vite-plugin-***: Replit-specific development plugins
- **drizzle-kit**: Database schema management and migration tools

### Form and Validation
- **react-hook-form**: Performant form library with validation
- **@hookform/resolvers**: Integration between React Hook Form and Zod
- **zod**: Runtime type validation and schema parsing