# Feature Voting System

A full-stack feature voting application that allows users to post feature requests and upvote others. Built as a take-home assessment demonstrating end-to-end development across API, mobile, and web platforms.

## Purpose and Features

This application enables users to:
- **Create features**: Submit new feature requests with a title and optional description
- **View features**: Browse all submitted features sorted by vote count with pagination support
- **Upvote features**: Vote for features they want to see implemented
- **Navigate pages**: Use pagination controls to browse through features (5 per page by default)

The system is designed with simplicity and clarity in mind, prioritizing working functionality over advanced features.

## Architecture

The project consists of three separate applications:

### 1. API (`/api`)
- **Framework**: Nest.js with TypeScript
- **Database**: PostgreSQL with TypeORM
- **Features**:
  - RESTful API endpoints for feature management
  - Pagination support with page and limit query parameters
  - Data validation using class-validator
  - CORS enabled for cross-origin requests
  - TypeORM entities and repositories

**Endpoints**:
- `GET /features?page=1&limit=5` - List features with pagination (sorted by votes)
- `POST /features` - Create a new feature
- `PATCH /features/:id/vote` - Upvote a feature

### 2. Mobile App (`/app`)
- **Framework**: Expo/React Native with TypeScript
- **State Management**: TanStack Query (React Query)
- **Features**:
  - Cross-platform mobile application (iOS, Android, Web)
  - Real-time data fetching and mutations
  - Optimistic UI updates
  - Pagination controls with Previous/Next buttons
  - SafeAreaView for proper screen boundaries

### 3. Web App (`/web`)
- **Framework**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS
- **Features**:
  - Server-side rendering for initial data load
  - Client-side mutations for interactivity
  - Pagination controls with Previous/Next buttons
  - Responsive design with improved contrast for readability

## Tech Stack

- **Backend**: Nest.js, TypeORM, PostgreSQL, class-validator
- **Mobile**: Expo, React Native, TanStack Query, Axios
- **Web**: Next.js 16, React 19, Tailwind CSS, Axios
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (`npm install -g pnpm`)
- PostgreSQL database

### Environment Setup

#### API

1. Navigate to the API directory:
   ```bash
   cd api
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Create a `.env` file with your database configuration:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   DB_NAME=feature_voting
   PORT=3000
   ```

4. Start the API server:
   ```bash
   pnpm start:dev
   ```

   The API will be available at `http://localhost:3000`

#### Mobile App

1. Navigate to the app directory:
   ```bash
   cd app
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. (Optional) Set the API URL in your environment:
   ```env
   EXPO_PUBLIC_API_URL=http://localhost:3000
   ```

4. Start the Expo development server:
   ```bash
   pnpm start
   ```

   Then press:
   - `i` for iOS simulator
   - `a` for Android emulator
   - `w` for web browser

#### Web App

1. Navigate to the web directory:
   ```bash
   cd web
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. (Optional) Set the API URL in your environment:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

4. Start the development server:
   ```bash
   pnpm dev
   ```

   The web app will be available at `http://localhost:3001` (or the next available port)

## How AI Was Used

This project was implemented with the assistance of AI (Cursor's Auto agent) to accelerate development and ensure best practices. The AI was used for:

### 1. Architecture Design
- Proposed a minimal, realistic architecture that could be implemented in ~2 hours
- Suggested database schema with a single `features` table
- Recommended technology choices and project structure

### 2. Code Implementation
- **API**: Generated TypeORM entities, DTOs, controllers, and services following Nest.js conventions
- **Mobile App**: Created React Native components with TanStack Query integration
- **Web App**: Built Next.js pages with server-side rendering and client-side mutations

### 3. Code Quality
- Added validation using class-validator decorators
- Implemented proper TypeScript typing throughout
- Applied consistent code formatting and linting rules
- Fixed linting errors and type safety issues

### 4. UI/UX Improvements
- Enhanced styling for better readability and contrast
- Implemented SafeAreaView for mobile devices
- Added loading states and error handling

### 5. Documentation
- Generated this README file
- Created structured prompts.txt for audit trail

All AI-generated code was reviewed and accepted by the developer, ensuring it meets the project requirements and follows best practices. The development process was iterative, with the AI responding to specific prompts and implementing features incrementally.

## Trade-offs and Design Decisions

Given the time limitations and scope of this assessment, several design decisions were made to prioritize working functionality:

### Simplicity Over Complexity
- **Single-table database schema**: Features are stored in a single table without normalization for related entities (e.g., users, categories)
- **No duplicate vote prevention**: Users can upvote the same feature multiple times
- **No real-time updates**: Features require manual refresh to see new votes
- **Minimal error handling**: Basic error handling is implemented, but comprehensive error recovery is not included
- **No data persistence for client state**: Pagination state is lost on page refresh

### Authentication Not Implemented
- **No user authentication**: The system operates without user accounts or authentication
- **Anonymous voting**: All users can create features and vote without identification
- **No user-specific features**: Features like "my features" or vote history are not available

### Pagination Implementation
- **Simple offset-based pagination**: Uses page/limit parameters rather than cursor-based pagination
- **Default limit of 5**: Small page size chosen for demonstration purposes
- **No advanced pagination features**: No page number input, no "jump to page", no page size selector

These trade-offs were intentional to deliver a complete, working application within the time constraints while demonstrating core development skills across the full stack.

## Project Structure

```
hands-on-challenge/
├── api/                 # Nest.js backend API
│   ├── src/
│   │   ├── feature/    # Feature module (entity, DTO, controller, service)
│   │   └── main.ts      # Application entry point
│   └── package.json
├── app/                 # Expo/React Native mobile app
│   ├── app/            # App screens and navigation
│   ├── services/       # API client services
│   ├── types/          # TypeScript type definitions
│   └── package.json
├── web/                 # Next.js web application
│   ├── app/            # Next.js app directory
│   │   ├── components/ # React components
│   │   └── page.tsx    # Home page
│   ├── services/       # API client services
│   ├── types/          # TypeScript type definitions
│   └── package.json
└── prompts.txt         # Audit trail of AI prompts used
```

## License

This project is private and created for assessment purposes.

