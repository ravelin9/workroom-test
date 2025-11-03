# Workroom Authentication App

A modern authentication flow implementation with JWT token management, built with React Router 7, TypeScript, Redux Toolkit, and SCSS Modules.

## Features

- 🔐 Complete authentication flow (login/register)
- 🎨 Dark theme UI with purple accents
- 🔒 JWT token management with localStorage persistence
- ✨ Form validation with React Hook Form + Zod
- 🎯 Type-safe Redux state management with RTK Query
- 📱 Responsive design (desktop & mobile)
- 🚀 Server-side rendering with React Router 7
- ⚡️ Hot Module Replacement (HMR)
- 🎨 SCSS Modules for component styling

## Tech Stack

- **React** 19.1.1 + **React Router** 7.9.2
- **TypeScript** with strict mode
- **Redux Toolkit** 2.9.2 + **RTK Query** for state management
- **React Hook Form** 7.66.0 + **Zod** 4.1.12 for form validation
- **SCSS/Sass** 1.93.3 with CSS Modules
- **Vite** 7.1.7 for build tooling

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

### Test Credentials

Use these credentials to test the login functionality:

- **Email**: `user@example.com`
- **Password**: `Test1234!`

## Available Commands

```bash
npm run dev          # Start development server
npm run build        # Create production build
npm run start        # Run production build
npm run typecheck    # Run TypeScript type checking
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors
npm run format       # Format code with Prettier
```

## Project Structure

```
app/
├── assets/              # Static assets (icons, images)
├── components/          # Reusable UI components
│   ├── Button/
│   ├── TextField/
│   ├── PasswordField/
│   ├── GoogleSignInButton/
│   ├── Logo/
│   ├── Toast/
│   ├── HeroSection/
│   └── guards/         # Route guards (PublicRoute, PrivateRoute)
├── features/           # Redux slices
│   └── auth/          # Auth slice with reducers
├── pages/             # Page components
│   ├── LoginPage/
│   ├── RegistrationPage/
│   └── HomePage/
├── routes/            # React Router 7 routes
│   ├── index.tsx
│   ├── login.tsx
│   ├── register.tsx
│   └── home.tsx
├── services/          # API services
│   └── authApi.ts    # RTK Query auth endpoints
├── store/            # Redux store configuration
│   ├── index.ts
│   └── hooks.ts      # Typed Redux hooks
├── styles/           # Global styles and tokens
│   └── _tokens.scss  # Design system variables
├── types/            # TypeScript type definitions
│   └── auth.ts
├── app.css           # Global CSS with Tailwind
└── root.tsx          # App root with Redux provider
```

## How It Works

### Authentication Flow

1. User submits credentials via React Hook Form
2. Form validation with Zod schemas
3. RTK Query mutation dispatched to mock API
4. Mock API validates credentials (800ms delay)
5. On success: `authSlice.setCredentials` updates Redux state and localStorage
6. Route guard redirects to `/home`
7. Token persists in localStorage (`app.auth.token` and `app.auth.user`)
8. On logout: state cleared, localStorage cleaned, redirect to `/login`

### Route Protection

- **PublicRoute**: Redirects authenticated users to `/home`
- **PrivateRoute**: Redirects unauthenticated users to `/login`
- Routes automatically check token and authentication state

### State Management

- **Redux Toolkit** for global state
- **RTK Query** for API calls with automatic caching
- **localStorage sync** for token persistence
- Automatic hydration on app initialization

### Form Validation

All forms use **React Hook Form** + **Zod** with validation rules:
- Email: required, valid format
- Password: required, minimum 8 characters, strength check
- Real-time validation with inline error messages

### Styling

- **SCSS Modules** for component-scoped styles
- **Design tokens** in `styles/_tokens.scss` (colors, typography, spacing)
- **Circe font family** with multiple weights
- Dark theme with purple accents
- Responsive breakpoints for mobile/tablet/desktop

## Mock API

The app uses a mock API for demonstration:
- Simulates 800ms network delay
- Valid credentials: `user@example.com` / `Test1234!`
- Returns mock JWT token and user data
- Easily replaceable with real API endpoints

---

Built with React Router 7, Redux Toolkit, and TypeScript.
