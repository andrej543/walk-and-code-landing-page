# Walk and code landing page

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/dragonassistant/v0-walk-and-code-landing-page)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/b1TGppuLuZH)

## Overview

This repository will stay in sync with your deployed chats on [v0.app](https://v0.app).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.app](https://v0.app).

## Onboarding Module (New)

The project now includes a complete onboarding flow for new users.

### Routes
- `/onboarding/welcome`: Entry point
- `/onboarding/auth`: Authentication (mocked)
- `/onboarding/github`: GitHub API key connection
- `/onboarding/cursor`: Cursor API key connection
- `/onboarding/repo`: Repository selection/creation
- `/onboarding/env`: Environment variables configuration
- `/onboarding/billing`: Billing setup (Waiver/Stripe)
- `/onboarding/first-session`: Session launcher

### How to Run
1. Start the development server: `npm run dev` or `pnpm dev`
2. Navigate to `http://localhost:3000`
3. Click "Private Beta Access" in the top right header to start the flow.

### Testing
The onboarding module includes comprehensive tests:

#### Running Tests
```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage

# Run only store and API tests (currently working)
pnpm test -- __tests__/store/ __tests__/api/
```

#### Test Coverage
- **Store Tests** (`__tests__/store/`): Zustand state management
  - Onboarding store state management
  - User data updates
  - Authentication state
  - GitHub, Cursor, and billing state
  - Environment variables management
  - Store reset functionality

- **API Tests** (`__tests__/api/`): Backend endpoint mocks
  - GitHub API key validation and repo management
  - Cursor API key validation
  - Billing waiver application and payment methods
  - Session creation

#### Test Results
```
Test Suites: 5 passed, 5 total
Tests:       29 passed, 29 total
Snapshots:   0 total
Time:        7.13 s
```

All core business logic tests are passing, covering:
- State management across the entire onboarding flow
- API endpoint validation and error handling
- Repository creation with proper naming conventions
- Billing logic with waiver codes
- Session initialization

### Implementation Details
- State Management: Zustand (`store/onboarding-store.ts`)
- API Mocks: `app/api/onboarding/*`
- UI Components: Shadcn UI + Tailwind

## Deployment

Your project is live at:

**[https://vercel.com/dragonassistant/v0-walk-and-code-landing-page](https://vercel.com/dragonassistant/v0-walk-and-code-landing-page)**

## Build your app

Continue building your app on:

**[https://v0.app/chat/b1TGppuLuZH](https://v0.app/chat/b1TGppuLuZH)**

## How It Works

1. Create and modify your project using [v0.app](https://v0.app)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository
