# BehaviorGames Fullstack Architecture Document

**Version:** 0.1  
**Last Updated:** November 19, 2025  
**Architect:** Winston

---

## Change Log

| Date | Version | Description | Author |
|------|---------|-------------|--------|
| 2025-11-19 | 0.1 | Initial architecture document | Winston (Architect) |

---

## Introduction

This document outlines the complete fullstack architecture for **BehaviorGames**, a web-based behavioral assessment platform that tests 10 personality traits through gamified mini-experiences. It serves as the single source of truth for AI-driven development, ensuring consistency across the entire technology stack.

This unified approach combines what would traditionally be separate backend and frontend architecture documents, streamlining the development process for a modern fullstack application where these concerns are increasingly intertwined.

### Starter Template or Existing Project

**N/A - Greenfield project**

This is a new project built from scratch using Vite + TypeScript as the foundation with Phaser.js added for game rendering. This provides modern tooling (fast HMR, ES modules) while maintaining flexibility for the unique data collection requirements of behavioral assessment.

---

## High Level Architecture

### Technical Summary

**BehaviorGames** is a browser-based gamified behavioral assessment platform built as a client-side single-page application (SPA) with progressive enhancement toward fullstack capabilities. The MVP architecture prioritizes rapid development with a local-first approach, using Phaser.js for game rendering and browser localStorage for data persistence. The frontend handles all game logic, data collection, and scoring algorithms client-side, with a clear path to introduce a Node.js backend for user accounts, comparative analytics, and research validation in post-MVP phases.

The architecture employs a modular game system where each of 10 behavioral assessment mini-games operates independently but shares a common data collection framework, scoring engine, and UI shell. Games are built using Phaser.js 3.x for consistent 2D rendering, with TypeScript providing type safety across shared behavioral metrics and data structures.

### Platform and Infrastructure Choice

**Platform:** Vercel (Static Hosting for MVP)

**Key Services (MVP):**
- Vercel CDN (global edge network)
- Browser localStorage (data persistence)
- GitHub (version control + automatic deployments)

**Future Services (Post-MVP):**
- Vercel Serverless Functions (API endpoints)
- Supabase PostgreSQL (user data, behavioral results)
- Supabase Auth (user accounts)
- Supabase Storage (game assets)

**Deployment Host and Regions:** Global edge network via Vercel CDN (automatic geographic distribution)

**Rationale:** Vercel provides zero-configuration deployment for Vite projects with automatic CDN distribution. When backend is needed, Vercel Serverless Functions + Supabase offers an excellent developer experience with PostgreSQL (ideal for research data analysis), built-in authentication, and affordable scaling.

### Repository Structure

**Structure:** Simple monolithic repository (single package)

**Rationale:** MVP has no separate backend service. All code is frontend + shared utilities. This is easier for solo development in the 1-week timeline. Can migrate to monorepo (Turborepo) when adding dedicated backend service post-MVP.

**Package Organization:**
```
behavior-games/          # Single package
├── src/                 # Application source
├── public/              # Static assets
├── tests/               # All tests
└── docs/                # Documentation
```

### High Level Architecture Diagram

```mermaid
graph TB
    subgraph "User Device (Browser)"
        A[User] --> B[Web Application]
        B --> C[Landing Page / Game Selector]
        C --> D[Game Loader]
        D --> E1[Phaser Game Engine]
        E1 --> F1[Game 1: Competence]
        E1 --> F2[Game 2: Low Impulsivity]
        E1 --> F3[Game 3: Stress Vulnerability]
        E1 --> F4[Games 4-10: Future]
        
        F1 --> G[Data Collection Module]
        F2 --> G
        F3 --> G
        F4 --> G
        
        G --> H[Scoring Engine]
        H --> I[Browser localStorage]
        H --> J[Results Dashboard]
        J --> K[Behavioral Profile Display]
        K --> L[Radar Chart / Visualizations]
    end
    
    subgraph "Future Backend (Post-MVP)"
        M[Vercel Edge Functions]
        N[Supabase PostgreSQL]
        O[Supabase Auth]
        P[Comparative Analytics]
    end
    
    I -.->|Future: Sync Data| M
    M -.-> N
    M -.-> O
    N -.-> P
    P -.-> J
    
    subgraph "Hosting & CDN"
        Q[Vercel CDN Edge Network]
        Q --> B
        R[GitHub Repository]
        R -.->|Auto Deploy| Q
    end
    
    style B fill:#e1f5ff
    style E1 fill:#fff3cd
    style G fill:#d4edda
    style H fill:#d4edda
    style I fill:#f8d7da
    style M fill:#e2e3e5
    style N fill:#e2e3e5
```

### Architectural Patterns

- **Client-Side SPA:** All game logic, data processing, and scoring runs in browser - _Rationale:_ Eliminates backend dependency for MVP, enables offline capability, reduces hosting costs to near-zero

- **Local-First Architecture:** Browser localStorage as primary data store with future sync capability - _Rationale:_ Immediate data persistence without backend, supports privacy-conscious users, enables progressive enhancement to cloud sync

- **Component-Based UI:** Modular React components separate from game logic - _Rationale:_ Enables consistent UX across landing pages, game UI overlays, and results dashboard

- **Scene-Based Game Architecture:** Each game is a Phaser Scene with shared systems - _Rationale:_ Phaser's native architecture, allows independent game development while sharing data collection infrastructure

- **Strategy Pattern for Games:** Each game implements common `BehavioralGame` interface - _Rationale:_ Enables generic game loader, consistent data collection, and easy addition of new games

- **Observer Pattern for Data Collection:** Games emit behavioral events captured by central tracker - _Rationale:_ Decouples game mechanics from analytics, allows flexible metric definitions

- **Progressive Enhancement:** Build for local-first, enhance with backend features later - _Rationale:_ Aligns with MVP-first approach, reduces risk by validating core concept before infrastructure investment

- **Functional Core, Imperative Shell:** Pure functions for scoring algorithms, side effects at boundaries - _Rationale:_ Enables thorough testing of behavioral analysis logic independent of game rendering

---

## Tech Stack

This is the **DEFINITIVE** technology selection for the entire project. All development must use these exact versions.

### Technology Stack Table

| Category | Technology | Version | Purpose | Rationale |
|----------|-----------|---------|---------|-----------|
| Frontend Language | TypeScript | 5.3+ | Type-safe development | Essential for shared data types across games, prevents runtime errors in scoring logic |
| Frontend Framework | React | 18.2+ | UI components and routing | Industry standard, excellent ecosystem, works well with Phaser for UI overlays |
| Game Engine | Phaser.js | 3.70+ | 2D game rendering and physics | Comprehensive game framework, excellent documentation, perfect for 2D mini-games |
| UI Component Library | shadcn/ui | Latest | Pre-built accessible components | Tailwind-based, customizable, tree-shakeable, no runtime cost |
| State Management | Zustand | 4.4+ | Global state (user progress, results) | Lightweight, simple API, perfect for non-game state management |
| Routing | React Router | 6.20+ | Page navigation | Standard routing solution for React SPAs |
| Build Tool | Vite | 5.0+ | Dev server and production builds | Fast HMR, modern ES modules, excellent TypeScript support |
| Package Manager | pnpm | 8.0+ | Dependency management | Fast, disk-efficient, strict dependency resolution |
| CSS Framework | Tailwind CSS | 3.4+ | Utility-first styling | Rapid styling, consistent design system, small bundle with purging |
| Charts/Visualization | Chart.js | 4.4+ | Radar charts for behavioral profiles | Lightweight, canvas-based, excellent for radar/spider charts |
| Data Storage (MVP) | localStorage API | Browser Native | Client-side persistence | Zero setup, sufficient for MVP, synchronous API |
| Data Storage (Future) | Supabase | Latest | PostgreSQL + Auth + Storage | Excellent TypeScript support, PostgreSQL ideal for research data |
| Frontend Testing | Vitest | 1.0+ | Unit tests for scoring/logic | Fast, Vite-native, Jest-compatible API |
| Component Testing | Testing Library | Latest | React component tests | Best practices for testing user behavior |
| E2E Testing | Playwright | 1.40+ | Full user journey tests | Modern, reliable, multi-browser support |
| Linting | ESLint | 8.55+ | Code quality | TypeScript-aware linting |
| Formatting | Prettier | 3.1+ | Code formatting | Consistent code style |
| Type Checking | TypeScript Compiler | 5.3+ | Static type checking | Catches errors at compile time |
| CI/CD | GitHub Actions | Latest | Automated testing and deployment | Free for public repos, integrates with Vercel |
| Hosting (MVP) | Vercel | Latest | Static site hosting + CDN | Zero-config deployment, automatic HTTPS, edge network |
| Backend (Future) | Node.js + Vercel Functions | 20 LTS | Serverless API endpoints | TypeScript support, scales to zero, same platform as frontend |
| API Style (Future) | REST + tRPC | tRPC 10+ | Type-safe API calls | End-to-end TypeScript safety, no codegen needed |
| Monitoring (Future) | Vercel Analytics | Built-in | Performance monitoring | Built into hosting platform |
| Error Tracking (Future) | Sentry | Latest | Error tracking and reporting | Industry standard, excellent React/Phaser integration |

---

## Data Models

Core data structures that define behavioral assessment data, shared across all games.

### BehavioralEvent

**Purpose:** Represents a single behavioral action during gameplay that contributes to trait scoring.

**Key Attributes:**
- `gameId`: string - Identifier of the game (e.g., "impulsivity", "competence")
- `timestamp`: number - Unix timestamp in milliseconds
- `eventType`: string - Category of event (e.g., "decision", "interaction", "error")
- `data`: Record<string, any> - Game-specific event data
- `sessionId`: string - Unique session identifier
- `gameState`: Record<string, any> - Relevant game state at time of event

#### TypeScript Interface

```typescript
interface BehavioralEvent {
  gameId: string;
  timestamp: number;
  eventType: string;
  data: Record<string, any>;
  sessionId: string;
  gameState?: Record<string, any>;
}
```

#### Relationships
- Multiple events belong to one GameSession
- Events are analyzed by ScoringEngine to produce TraitScore

---

### GameSession

**Purpose:** Represents a single playthrough of a game, containing metadata and all behavioral events.

**Key Attributes:**
- `sessionId`: string - Unique identifier (UUID)
- `gameId`: string - Which game was played
- `userId`: string | null - User identifier (null for anonymous MVP)
- `startTime`: number - Session start timestamp
- `endTime`: number | null - Session end timestamp (null if incomplete)
- `events`: BehavioralEvent[] - All events captured during session
- `completed`: boolean - Whether game was finished
- `rawScore`: number - Final game score (0-100)
- `metadata`: Record<string, any> - Additional session data

#### TypeScript Interface

```typescript
interface GameSession {
  sessionId: string;
  gameId: string;
  userId: string | null;
  startTime: number;
  endTime: number | null;
  events: BehavioralEvent[];
  completed: boolean;
  rawScore: number;
  metadata?: Record<string, any>;
}
```

#### Relationships
- One session contains many BehavioralEvents
- Multiple sessions contribute to UserProfile
- Each session produces one TraitScore

---

### TraitScore

**Purpose:** Represents the computed score for a specific behavioral trait from a game session.

**Key Attributes:**
- `traitId`: string - Behavioral trait identifier
- `score`: number - Normalized score (0-100)
- `confidence`: number - Confidence level in score (0-1)
- `metrics`: Record<string, number> - Individual metric scores
- `sessionId`: string - Source session reference
- `computedAt`: number - When score was calculated

#### TypeScript Interface

```typescript
interface TraitScore {
  traitId: string;
  score: number;
  confidence: number;
  metrics: Record<string, number>;
  sessionId: string;
  computedAt: number;
}

// Trait IDs (from brainstorming session)
type TraitId = 
  | 'impulsivity'
  | 'competence'
  | 'stress_vulnerability'
  | 'openness_to_feelings'
  | 'straightforwardness'
  | 'warmth'
  | 'positive_emotions'
  | 'angry_hostility'
  | 'anxiety'
  | 'depression';
```

#### Relationships
- One TraitScore per GameSession per Trait
- Multiple TraitScores combine to form UserProfile

---

### UserProfile

**Purpose:** Aggregated behavioral profile across all games played by a user.

**Key Attributes:**
- `userId`: string - User identifier (UUID for future, generated client-side for MVP)
- `createdAt`: number - Profile creation timestamp
- `lastUpdated`: number - Last activity timestamp
- `traitScores`: Map<TraitId, TraitScore> - Latest score per trait
- `sessionHistory`: string[] - Array of sessionIds
- `completedGames`: string[] - Array of completed gameIds

#### TypeScript Interface

```typescript
interface UserProfile {
  userId: string;
  createdAt: number;
  lastUpdated: number;
  traitScores: Map<TraitId, TraitScore>;
  sessionHistory: string[];
  completedGames: string[];
}
```

#### Relationships
- One profile aggregates many TraitScores
- One profile references many GameSessions
- In MVP, stored in localStorage; post-MVP, synced to Supabase

---

### GameConfig

**Purpose:** Configuration for each behavioral assessment game, defining mechanics and scoring parameters.

**Key Attributes:**
- `gameId`: string - Unique game identifier
- `displayName`: string - Human-readable name
- `traitId`: TraitId - Which trait this game measures
- `duration`: number - Game duration in milliseconds
- `description`: string - Game description
- `instructions`: string - Player instructions
- `scoringConfig`: ScoringConfig - Scoring algorithm configuration

#### TypeScript Interface

```typescript
interface ScoringConfig {
  metrics: Array<{
    name: string;
    weight: number;
    calculator: string; // Function name to calculate metric
  }>;
}

interface GameConfig {
  gameId: string;
  displayName: string;
  traitId: TraitId;
  duration: number;
  description: string;
  instructions: string;
  scoringConfig: ScoringConfig;
}
```

#### Relationships
- GameConfig defines how GameSession is scored
- One GameConfig per game

---

## API Specification

**N/A for MVP** - No backend API in initial version. All data operations use browser localStorage.

### Future API (Post-MVP)

When backend is introduced, will use **tRPC** for end-to-end TypeScript safety:

```typescript
// Future tRPC Router Structure
export const appRouter = router({
  // User management
  user: {
    getProfile: procedure.query(/* ... */),
    updateProfile: procedure.mutation(/* ... */),
  },
  
  // Game sessions
  sessions: {
    save: procedure.mutation(/* ... */),
    getHistory: procedure.query(/* ... */),
  },
  
  // Analytics
  analytics: {
    getComparativeData: procedure.query(/* ... */),
    getPopulationNorms: procedure.query(/* ... */),
  },
});
```

Authentication will use Supabase Auth with JWT tokens.

---

## Components

System components across the fullstack (primarily frontend for MVP).

### Landing Page Component

**Responsibility:** Entry point, game selection, user onboarding

**Key Interfaces:**
- Displays available games with completion status
- Shows user's behavioral profile preview
- Provides navigation to game launcher or results dashboard

**Dependencies:** 
- Zustand store (user profile state)
- React Router (navigation)
- localStorage (read user data)

**Technology Stack:** React + TypeScript + Tailwind CSS

---

### Game Loader Component

**Responsibility:** Initializes and manages Phaser game lifecycle

**Key Interfaces:**
- `loadGame(gameId: string): void` - Loads specified game
- `onGameComplete(callback: Function): void` - Registers completion handler
- `pauseGame(): void` - Pauses active game
- `resumeGame(): void` - Resumes paused game

**Dependencies:**
- Phaser.js (game engine)
- DataCollector (event tracking)
- Specific game scene modules

**Technology Stack:** React wrapper around Phaser canvas

---

### Phaser Game Scenes

**Responsibility:** Individual game implementations as Phaser scenes

**Key Interfaces:**
- All implement `IBehavioralGame` interface
- `init(config: GameConfig): void` - Initialize with configuration
- `emitEvent(event: BehavioralEvent): void` - Send behavioral events
- `calculateScore(): number` - Compute raw game score

**Dependencies:**
- Phaser Scene base class
- DataCollector service
- Game-specific assets

**Technology Stack:** Phaser.js 3.x + TypeScript

**MVP Games:**
1. **CompetenceGame** (Pattern Master) - Pattern recognition, learning measurement
2. **ImpulsivityGame** (Patience Tower Defense) - Delayed gratification testing
3. **StressGame** (Chaos Control) - Performance under pressure

---

### Data Collection Module

**Responsibility:** Central event tracking system for all games

**Key Interfaces:**
- `trackEvent(event: BehavioralEvent): void` - Record behavioral event
- `startSession(gameId: string): string` - Begin new session, return sessionId
- `endSession(sessionId: string): void` - Finalize session
- `getSessionEvents(sessionId: string): BehavioralEvent[]` - Retrieve events

**Dependencies:**
- StorageManager (persistence)
- Event validation schemas

**Technology Stack:** TypeScript service (singleton)

---

### Scoring Engine

**Responsibility:** Analyze game sessions and calculate trait scores

**Key Interfaces:**
- `calculateScore(session: GameSession): TraitScore` - Compute trait score
- `getMetricCalculators(gameId: string): MetricCalculator[]` - Get scoring functions
- `validateScore(score: TraitScore): boolean` - Validate score integrity

**Dependencies:**
- GameConfig definitions
- Metric calculation functions
- Statistical utilities

**Technology Stack:** Pure TypeScript functions (fully testable)

---

### Storage Manager

**Responsibility:** Abstract data persistence layer

**Key Interfaces:**
- `saveSession(session: GameSession): Promise<void>` - Persist session
- `getProfile(): Promise<UserProfile>` - Load user profile
- `updateProfile(profile: UserProfile): Promise<void>` - Update profile
- `getAllSessions(): Promise<GameSession[]>` - Retrieve all sessions

**Dependencies:**
- localStorage API (MVP)
- Future: Supabase client

**Technology Stack:** TypeScript service with adapter pattern

---

### Results Dashboard Component

**Responsibility:** Display behavioral profile and analysis

**Key Interfaces:**
- Radar chart of all trait scores
- Individual game breakdowns
- Session history timeline
- Export functionality

**Dependencies:**
- Chart.js (visualizations)
- UserProfile from state
- StorageManager

**Technology Stack:** React + TypeScript + Chart.js + Tailwind

---

### Component Diagram

```mermaid
graph TD
    A[Landing Page] --> B[Game Loader]
    B --> C[Phaser Game Engine]
    C --> D1[Competence Game]
    C --> D2[Impulsivity Game]
    C --> D3[Stress Game]
    
    D1 --> E[Data Collector]
    D2 --> E
    D3 --> E
    
    E --> F[Storage Manager]
    F --> G[(localStorage)]
    
    E --> H[Scoring Engine]
    H --> I[Metric Calculators]
    
    A --> J[Results Dashboard]
    J --> K[Chart.js Visualizations]
    J --> F
    
    L[Zustand Store] --> A
    L --> J
    F --> L
    
    style C fill:#fff3cd
    style E fill:#d4edda
    style H fill:#d4edda
    style F fill:#d1ecf1
```

---

## External APIs

**N/A for MVP** - No external API integrations required for initial version.

### Future Integrations (Post-MVP)

Potential external APIs for enhanced functionality:

#### Supabase API

- **Purpose:** Backend services (database, auth, storage)
- **Documentation:** https://supabase.com/docs
- **Base URL(s):** Project-specific (e.g., `https://[project-id].supabase.co`)
- **Authentication:** API Key + JWT tokens
- **Rate Limits:** Free tier - 500MB database, 50K monthly active users

**Key Endpoints Used:**
- `POST /auth/v1/signup` - User registration
- `POST /auth/v1/token` - Authentication
- `GET /rest/v1/profiles` - User profile data
- `POST /rest/v1/sessions` - Save game sessions

**Integration Notes:** Will use `@supabase/supabase-js` client library for TypeScript integration.

---

## Core Workflows

Key system workflows illustrated with sequence diagrams.

### Game Play and Scoring Workflow

```mermaid
sequenceDiagram
    actor User
    participant LP as Landing Page
    participant GL as Game Loader
    participant PG as Phaser Game
    participant DC as Data Collector
    participant SE as Scoring Engine
    participant SM as Storage Manager
    participant RD as Results Dashboard

    User->>LP: Select Game
    LP->>GL: loadGame(gameId)
    GL->>DC: startSession(gameId)
    DC-->>GL: sessionId
    GL->>PG: initialize(config, sessionId)
    
    loop During Gameplay (5 minutes)
        User->>PG: Interact with game
        PG->>DC: emitEvent(behavioralEvent)
        DC->>SM: persist event to localStorage
    end
    
    PG->>DC: endSession(sessionId)
    DC->>SM: finalize session
    DC->>SE: calculateScore(session)
    SE->>SE: analyze events
    SE->>SE: compute metrics
    SE-->>DC: traitScore
    DC->>SM: save score to profile
    SM->>SM: update UserProfile
    
    GL->>RD: navigate to results
    RD->>SM: getProfile()
    SM-->>RD: userProfile
    RD->>User: Display behavioral profile
```

### Data Collection Event Flow

```mermaid
sequenceDiagram
    participant Game as Phaser Game
    participant DC as Data Collector
    participant Val as Event Validator
    participant Queue as Event Queue
    participant SM as Storage Manager
    participant LS as localStorage

    Game->>DC: emitEvent(event)
    DC->>Val: validate(event)
    
    alt Valid Event
        Val-->>DC: valid
        DC->>Queue: enqueue(event)
        Queue->>SM: persist(event)
        SM->>LS: setItem(key, data)
        LS-->>SM: success
        SM-->>Queue: confirmed
    else Invalid Event
        Val-->>DC: invalid
        DC->>DC: log error
        DC-->>Game: error callback
    end
```

### First-Time User Onboarding

```mermaid
sequenceDiagram
    actor User
    participant LP as Landing Page
    participant SM as Storage Manager
    participant Store as Zustand Store
    participant LS as localStorage

    User->>LP: Visit site
    LP->>SM: getProfile()
    SM->>LS: getItem('userProfile')
    
    alt No Profile Found
        LS-->>SM: null
        SM->>SM: createProfile()
        SM->>LS: setItem('userProfile', newProfile)
        SM-->>Store: newProfile
        Store-->>LP: empty profile state
        LP->>User: Show onboarding + all games available
    else Profile Exists
        LS-->>SM: profileData
        SM-->>Store: existingProfile
        Store-->>LP: profile with completion status
        LP->>User: Show progress + available games
    end
```

---

## Database Schema

**N/A for MVP** - Using localStorage with JSON serialization. No relational database in initial version.

### Future Schema (Post-MVP with Supabase PostgreSQL)

When adding backend, will use the following schema:

```sql
-- Users table (managed by Supabase Auth)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- User profiles
CREATE TABLE profiles (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  last_updated TIMESTAMP DEFAULT NOW(),
  completed_games TEXT[] DEFAULT '{}',
  CONSTRAINT profiles_user_id_fkey FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Game sessions
CREATE TABLE game_sessions (
  session_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  game_id TEXT NOT NULL,
  start_time TIMESTAMP NOT NULL,
  end_time TIMESTAMP,
  completed BOOLEAN DEFAULT false,
  raw_score NUMERIC(5,2),
  metadata JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_game_sessions_user_id ON game_sessions(user_id);
CREATE INDEX idx_game_sessions_game_id ON game_sessions(game_id);

-- Behavioral events
CREATE TABLE behavioral_events (
  event_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES game_sessions(session_id) ON DELETE CASCADE,
  timestamp BIGINT NOT NULL,
  event_type TEXT NOT NULL,
  data JSONB NOT NULL,
  game_state JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_behavioral_events_session_id ON behavioral_events(session_id);
CREATE INDEX idx_behavioral_events_timestamp ON behavioral_events(timestamp);

-- Trait scores
CREATE TABLE trait_scores (
  score_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES game_sessions(session_id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  trait_id TEXT NOT NULL,
  score NUMERIC(5,2) NOT NULL CHECK (score >= 0 AND score <= 100),
  confidence NUMERIC(3,2) CHECK (confidence >= 0 AND confidence <= 1),
  metrics JSONB NOT NULL,
  computed_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_trait_scores_user_id ON trait_scores(user_id);
CREATE INDEX idx_trait_scores_trait_id ON trait_scores(trait_id);
CREATE UNIQUE INDEX idx_trait_scores_session_trait ON trait_scores(session_id, trait_id);

-- Row Level Security (RLS) policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE behavioral_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE trait_scores ENABLE ROW LEVEL SECURITY;

-- Users can only access their own data
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own sessions" ON game_sessions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own sessions" ON game_sessions
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

---

## Frontend Architecture

### Component Architecture

#### Component Organization

```
src/
├── components/
│   ├── ui/                    # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   └── ...
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── MainLayout.tsx
│   ├── games/
│   │   ├── GameCard.tsx       # Game selection card
│   │   ├── GameLoader.tsx     # Phaser game wrapper
│   │   └── GameInstructions.tsx
│   ├── results/
│   │   ├── RadarChart.tsx     # Trait visualization
│   │   ├── TraitBreakdown.tsx
│   │   ├── SessionHistory.tsx
│   │   └── ExportButton.tsx
│   └── onboarding/
│       ├── Welcome.tsx
│       └── Tutorial.tsx
├── pages/
│   ├── Home.tsx               # Landing page
│   ├── GamePlay.tsx           # Game container
│   └── Results.tsx            # Results dashboard
```

#### Component Template

Standard component structure for consistency:

```typescript
import { FC } from 'react';

interface ComponentNameProps {
  // Props definition
  prop1: string;
  prop2?: number;
  onAction?: () => void;
}

export const ComponentName: FC<ComponentNameProps> = ({ 
  prop1, 
  prop2 = 0,
  onAction 
}) => {
  // Component logic
  
  return (
    <div className="component-container">
      {/* JSX */}
    </div>
  );
};
```

### State Management Architecture

#### State Structure

Using Zustand for global state management:

```typescript
// src/stores/userStore.ts
interface UserState {
  profile: UserProfile | null;
  currentSession: GameSession | null;
  isLoading: boolean;
  
  // Actions
  loadProfile: () => Promise<void>;
  updateProfile: (profile: UserProfile) => void;
  startGame: (gameId: string) => void;
  endGame: (score: TraitScore) => void;
  clearData: () => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  profile: null,
  currentSession: null,
  isLoading: false,
  
  loadProfile: async () => {
    set({ isLoading: true });
    const storageManager = StorageManager.getInstance();
    const profile = await storageManager.getProfile();
    set({ profile, isLoading: false });
  },
  
  updateProfile: (profile) => set({ profile }),
  
  startGame: (gameId) => {
    const sessionId = crypto.randomUUID();
    const session: GameSession = {
      sessionId,
      gameId,
      userId: get().profile?.userId || null,
      startTime: Date.now(),
      endTime: null,
      events: [],
      completed: false,
      rawScore: 0,
    };
    set({ currentSession: session });
  },
  
  endGame: (score) => {
    const session = get().currentSession;
    if (session) {
      session.endTime = Date.now();
      session.completed = true;
      session.rawScore = score.score;
      // Save via storage manager
      set({ currentSession: null });
    }
  },
  
  clearData: () => set({ profile: null, currentSession: null }),
}));
```

#### State Management Patterns

- **Separation of Concerns:** Game state (Phaser) separate from UI state (Zustand)
- **Single Source of Truth:** UserProfile in Zustand, synced with localStorage
- **Optimistic Updates:** UI updates immediately, persistence happens async
- **Derived State:** Compute completion percentages and stats from profile data
- **State Persistence:** Auto-save to localStorage on state changes

### Routing Architecture

#### Route Organization

```typescript
// src/routes/index.tsx
import { createBrowserRouter } from 'react-router-dom';
import { Home } from '@/pages/Home';
import { GamePlay } from '@/pages/GamePlay';
import { Results } from '@/pages/Results';
import { MainLayout } from '@/components/layout/MainLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'game/:gameId',
        element: <GamePlay />,
      },
      {
        path: 'results',
        element: <Results />,
      },
    ],
  },
]);
```

#### Protected Route Pattern

Not needed for MVP (no authentication), but structure for future:

```typescript
// Future: Protected routes for authenticated users
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return <LoadingSpinner />;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <Outlet />;
};
```

### Frontend Services Layer

#### API Client Setup

For MVP, "API" is actually localStorage abstraction. Future API client:

```typescript
// src/services/apiClient.ts
import { StorageManager } from './storage';

// MVP: Use StorageManager directly
export const apiClient = {
  sessions: {
    save: (session: GameSession) => StorageManager.getInstance().saveSession(session),
    getAll: () => StorageManager.getInstance().getAllSessions(),
  },
  profile: {
    get: () => StorageManager.getInstance().getProfile(),
    update: (profile: UserProfile) => StorageManager.getInstance().updateProfile(profile),
  },
};

// Future: Replace with tRPC client
// import { createTRPCProxyClient, httpBatchLink } from '@trpc/client';
// export const trpcClient = createTRPCProxyClient<AppRouter>({...});
```

#### Service Example

```typescript
// src/services/storage.ts
export class StorageManager {
  private static instance: StorageManager;
  private readonly STORAGE_KEYS = {
    PROFILE: 'bg_user_profile',
    SESSIONS: 'bg_sessions',
  };
  
  private constructor() {}
  
  static getInstance(): StorageManager {
    if (!StorageManager.instance) {
      StorageManager.instance = new StorageManager();
    }
    return StorageManager.instance;
  }
  
  async getProfile(): Promise<UserProfile> {
    const data = localStorage.getItem(this.STORAGE_KEYS.PROFILE);
    if (!data) {
      return this.createDefaultProfile();
    }
    return JSON.parse(data);
  }
  
  async updateProfile(profile: UserProfile): Promise<void> {
    profile.lastUpdated = Date.now();
    localStorage.setItem(
      this.STORAGE_KEYS.PROFILE,
      JSON.stringify(profile)
    );
  }
  
  async saveSession(session: GameSession): Promise<void> {
    const sessions = await this.getAllSessions();
    sessions.push(session);
    localStorage.setItem(
      this.STORAGE_KEYS.SESSIONS,
      JSON.stringify(sessions)
    );
  }
  
  async getAllSessions(): Promise<GameSession[]> {
    const data = localStorage.getItem(this.STORAGE_KEYS.SESSIONS);
    return data ? JSON.parse(data) : [];
  }
  
  private createDefaultProfile(): UserProfile {
    return {
      userId: crypto.randomUUID(),
      createdAt: Date.now(),
      lastUpdated: Date.now(),
      traitScores: new Map(),
      sessionHistory: [],
      completedGames: [],
    };
  }
}
```

---

## Backend Architecture

**N/A for MVP** - No backend services in initial version.

### Future Backend Architecture (Post-MVP)

When backend is added, will use:

#### Service Architecture - Serverless Functions

**Function Organization:**

```
api/
├── auth/
│   ├── signup.ts
│   ├── login.ts
│   └── verify.ts
├── sessions/
│   ├── save.ts
│   ├── get.ts
│   └── sync.ts
├── analytics/
│   ├── comparative.ts
│   └── population-norms.ts
└── _middleware.ts       # Auth verification
```

**Function Template:**

```typescript
// api/sessions/save.ts
import { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!
);

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  
  try {
    const { session } = req.body;
    const userId = req.headers['x-user-id']; // From auth middleware
    
    const { data, error } = await supabase
      .from('game_sessions')
      .insert({ ...session, user_id: userId })
      .select();
    
    if (error) throw error;
    
    return res.status(200).json({ data });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
```

#### Authentication and Authorization

**Auth Flow:**

```mermaid
sequenceDiagram
    actor User
    participant App as Frontend App
    participant Supabase as Supabase Auth
    participant API as Vercel Functions
    participant DB as PostgreSQL

    User->>App: Login (email/password)
    App->>Supabase: signInWithPassword()
    Supabase-->>App: JWT access token
    App->>App: Store token in localStorage
    
    User->>App: Save game session
    App->>API: POST /api/sessions (with JWT)
    API->>API: Verify JWT
    API->>DB: Insert session data
    DB-->>API: Success
    API-->>App: Saved confirmation
```

**Auth Middleware:**

```typescript
// api/_middleware.ts
import { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

export async function verifyAuth(req: VercelRequest): Promise<string | null> {
  const authHeader = req.headers.authorization;
  if (!authHeader) return null;
  
  const token = authHeader.replace('Bearer ', '');
  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!
  );
  
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) return null;
  
  return data.user.id;
}
```

---

## Unified Project Structure

Complete directory structure for the monolithic MVP application:

```
behavior-games/
├── .github/
│   └── workflows/
│       ├── ci.yml                  # Run tests on PR
│       └── deploy.yml              # Deploy to Vercel on merge
├── public/
│   ├── assets/
│   │   ├── images/                 # Game assets
│   │   │   ├── icons/
│   │   │   └── sprites/
│   │   └── audio/                  # Sound effects (future)
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── ui/                     # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ...
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── MainLayout.tsx
│   │   ├── games/
│   │   │   ├── GameCard.tsx
│   │   │   ├── GameLoader.tsx
│   │   │   └── GameInstructions.tsx
│   │   ├── results/
│   │   │   ├── RadarChart.tsx
│   │   │   ├── TraitBreakdown.tsx
│   │   │   ├── SessionHistory.tsx
│   │   │   └── ExportButton.tsx
│   │   └── onboarding/
│   │       ├── Welcome.tsx
│   │       └── Tutorial.tsx
│   ├── games/                      # Phaser game implementations
│   │   ├── shared/
│   │   │   ├── BaseGame.ts         # Base class for all games
│   │   │   ├── GameRegistry.ts     # Game registration
│   │   │   └── configs/            # Game configurations
│   │   ├── competence/
│   │   │   ├── CompetenceGame.ts   # Pattern Master game
│   │   │   ├── scenes/
│   │   │   └── assets/
│   │   ├── impulsivity/
│   │   │   ├── ImpulsivityGame.ts  # Patience Tower Defense
│   │   │   ├── scenes/
│   │   │   └── assets/
│   │   ├── stress/
│   │   │   ├── StressGame.ts       # Chaos Control
│   │   │   ├── scenes/
│   │   │   └── assets/
│   │   └── index.ts                # Export all games
│   ├── services/
│   │   ├── dataCollector.ts        # Event tracking
│   │   ├── scoringEngine.ts        # Score calculation
│   │   ├── storage.ts              # localStorage abstraction
│   │   └── analytics.ts            # Future analytics
│   ├── stores/
│   │   ├── userStore.ts            # Zustand user state
│   │   └── gameStore.ts            # Zustand game state
│   ├── hooks/
│   │   ├── useGame.ts              # Game lifecycle hook
│   │   ├── useProfile.ts           # User profile hook
│   │   └── useScoring.ts           # Scoring hook
│   ├── pages/
│   │   ├── Home.tsx                # Landing page
│   │   ├── GamePlay.tsx            # Game container
│   │   └── Results.tsx             # Results dashboard
│   ├── types/
│   │   ├── game.types.ts           # Game-related types
│   │   ├── behavioral.types.ts     # Behavioral data types
│   │   └── index.ts                # Export all types
│   ├── utils/
│   │   ├── validators.ts           # Data validation
│   │   ├── formatters.ts           # Data formatting
│   │   └── constants.ts            # App constants
│   ├── styles/
│   │   ├── globals.css             # Global styles + Tailwind
│   │   └── themes.css              # Color themes
│   ├── routes/
│   │   └── index.tsx               # React Router config
│   ├── App.tsx                     # Root component
│   ├── main.tsx                    # Entry point
│   └── vite-env.d.ts               # Vite types
├── tests/
│   ├── unit/
│   │   ├── scoring.test.ts         # Scoring engine tests
│   │   ├── storage.test.ts         # Storage manager tests
│   │   └── validators.test.ts
│   ├── integration/
│   │   └── game-flow.test.ts       # Full game flow tests
│   └── e2e/
│       └── user-journey.spec.ts    # Playwright E2E tests
├── docs/
│   ├── architecture.md             # This document
│   ├── brainstorming-session-results.md
│   └── api/                        # Future API docs
├── .env.example                    # Environment template
├── .env.local                      # Local env (gitignored)
├── .gitignore
├── .eslintrc.cjs                   # ESLint config
├── .prettierrc                     # Prettier config
├── index.html                      # HTML entry point
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json                   # TypeScript config
├── tsconfig.node.json              # Node-specific TS config
├── vite.config.ts                  # Vite configuration
├── vitest.config.ts                # Vitest configuration
├── playwright.config.ts            # Playwright configuration
├── tailwind.config.js              # Tailwind configuration
├── postcss.config.js               # PostCSS configuration
├── vercel.json                     # Vercel deployment config
└── README.md
```

---

## Development Workflow

### Local Development Setup

#### Prerequisites

```bash
# Install Node.js (v20 LTS recommended)
# Download from https://nodejs.org/

# Install pnpm globally
npm install -g pnpm

# Verify installations
node --version  # Should be v20+
pnpm --version  # Should be v8+
```

#### Initial Setup

```bash
# Clone repository
git clone https://github.com/yourusername/behavior-games.git
cd behavior-games

# Install dependencies
pnpm install

# Copy environment template
cp .env.example .env.local

# Start development server
pnpm dev
```

#### Development Commands

```bash
# Start development server (http://localhost:5173)
pnpm dev

# Run type checking
pnpm type-check

# Run linter
pnpm lint

# Fix linting issues
pnpm lint:fix

# Format code
pnpm format

# Run unit tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run E2E tests
pnpm test:e2e

# Build for production
pnpm build

# Preview production build locally
pnpm preview
```

### Environment Configuration

#### Required Environment Variables

```bash
# Frontend (.env.local)
VITE_APP_NAME=BehaviorGames
VITE_APP_VERSION=0.1.0

# Future: When backend is added
# VITE_API_URL=http://localhost:3000/api
# VITE_SUPABASE_URL=your-project-url
# VITE_SUPABASE_ANON_KEY=your-anon-key
```

**Note:** All environment variables must be prefixed with `VITE_` to be accessible in the frontend code.

---

## Deployment Architecture

### Deployment Strategy

**Frontend Deployment:**
- **Platform:** Vercel
- **Build Command:** `pnpm build`
- **Output Directory:** `dist`
- **CDN/Edge:** Automatic via Vercel Edge Network (global distribution)

**Backend Deployment (Future):**
- **Platform:** Vercel Serverless Functions
- **Build Command:** Automatic (TypeScript compilation)
- **Deployment Method:** Git-based continuous deployment

### CI/CD Pipeline

```yaml
# .github/workflows/ci.yml
name: CI

on:
  pull_request:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - uses: pnpm/action-setup@v2
        with:
          version: 8
      
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'
      
      - name: Install dependencies
        run: pnpm install
      
      - name: Type check
        run: pnpm type-check
      
      - name: Lint
        run: pnpm lint
      
      - name: Unit tests
        run: pnpm test
      
      - name: Build
        run: pnpm build
      
      - name: E2E tests
        run: pnpm test:e2e
```

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

### Environments

| Environment | Frontend URL | Backend URL | Purpose |
|-------------|-------------|-------------|---------|
| Development | http://localhost:5173 | N/A (localStorage) | Local development |
| Preview | https://behavior-games-*.vercel.app | N/A | PR previews (automatic) |
| Production | https://behaviorgames.com | N/A (future: /api) | Live environment |

**Deployment Process:**
1. Developer pushes to feature branch
2. Creates PR to `main`
3. GitHub Actions runs CI (tests, linting, build)
4. Vercel creates preview deployment automatically
5. After PR approval and merge, auto-deploys to production
6. Vercel provides instant rollback capability

---

## Security and Performance

### Security Requirements

**Frontend Security:**
- **CSP Headers:** `default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:;`
  - Note: Phaser requires 'unsafe-eval' for dynamic texture generation
- **XSS Prevention:** 
  - React's built-in escaping
  - DOMPurify for any user-generated content (future)
  - No `dangerouslySetInnerHTML` usage
- **Secure Storage:** 
  - localStorage for non-sensitive behavioral data (acceptable for MVP)
  - Future: HttpOnly cookies for auth tokens

**Backend Security (Future):**
- **Input Validation:** 
  - Zod schemas for all API inputs
  - Type-safe validation matching TypeScript interfaces
- **Rate Limiting:** 
  - Vercel Edge Middleware: 100 requests/minute per IP
  - Supabase RLS for database-level protection
- **CORS Policy:** 
  - Whitelist production domain only
  - `Access-Control-Allow-Origin: https://behaviorgames.com`

**Authentication Security (Future):**
- **Token Storage:** JWT in HttpOnly cookies, not localStorage
- **Session Management:** Supabase Auth with automatic token refresh
- **Password Policy:** 
  - Minimum 10 characters
  - Mix of uppercase, lowercase, numbers
  - Enforced by Supabase Auth

### Performance Optimization

**Frontend Performance:**
- **Bundle Size Target:** < 500KB initial bundle (excluding Phaser ~1.2MB)
  - Code splitting by route
  - Lazy load games not currently playing
  - Tree-shake UI components
- **Loading Strategy:** 
  - Critical path: HTML → React → Landing page (< 3s)
  - Phaser loads on-demand when game selected
  - Game assets lazy-loaded per game
- **Caching Strategy:** 
  - Static assets: Cache-Control max-age=31536000 (1 year)
  - HTML: Cache-Control no-cache (always revalidate)
  - Service Worker for offline capability (future)

**Backend Performance (Future):**
- **Response Time Target:** < 200ms p95 for API calls
- **Database Optimization:** 
  - Indexes on user_id, session_id, trait_id
  - Connection pooling via Supabase
  - Prepared statements for common queries
- **Caching Strategy:** 
  - Redis for population norms (updated daily)
  - Vercel Edge caching for static comparative data
  - Stale-while-revalidate pattern

**Game Performance:**
- **Target Frame Rate:** 60 FPS on desktop, 30+ FPS on mobile
- **Phaser Optimization:**
  - Use texture atlases for sprites
  - Object pooling for frequent spawns
  - Limit particle effects
  - Destroy unused game objects
- **Memory Management:**
  - Cleanup Phaser scenes on unmount
  - Monitor localStorage size (warn at 4MB)

---

## Testing Strategy

### Testing Pyramid

```
       E2E Tests (10%)
       /        \
   Integration Tests (20%)
   /            \
Frontend Unit (35%)  Scoring Unit (35%)
```

**Testing Philosophy:**
- Heavy unit testing for scoring algorithms (critical business logic)
- Integration tests for data flow (events → storage → scoring)
- Minimal E2E tests for critical user paths
- Visual regression testing for game UI (future)

### Test Organization

#### Frontend Tests

```
tests/unit/
├── components/
│   ├── GameCard.test.tsx
│   ├── RadarChart.test.tsx
│   └── GameLoader.test.tsx
├── hooks/
│   ├── useGame.test.ts
│   └── useProfile.test.ts
├── services/
│   ├── storage.test.ts
│   └── dataCollector.test.ts
└── utils/
    ├── validators.test.ts
    └── formatters.test.ts
```

#### Backend Tests (Future)

```
tests/unit/
└── api/
    ├── sessions.test.ts
    └── analytics.test.ts
```

#### Scoring Engine Tests

```
tests/unit/scoring/
├── impulsivity.test.ts
├── competence.test.ts
├── stress.test.ts
└── scoringEngine.test.ts
```

#### E2E Tests

```
tests/e2e/
├── complete-game-flow.spec.ts
├── results-visualization.spec.ts
└── data-persistence.spec.ts
```

### Test Examples

#### Frontend Component Test

```typescript
// tests/unit/components/GameCard.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { GameCard } from '@/components/games/GameCard';

describe('GameCard', () => {
  const mockGame = {
    gameId: 'impulsivity',
    displayName: 'Patience Tower Defense',
    traitId: 'impulsivity',
    description: 'Test your impulse control',
    duration: 300000,
  };

  it('renders game information correctly', () => {
    render(<GameCard game={mockGame} />);
    
    expect(screen.getByText('Patience Tower Defense')).toBeInTheDocument();
    expect(screen.getByText('Test your impulse control')).toBeInTheDocument();
    expect(screen.getByText('5 min')).toBeInTheDocument();
  });

  it('calls onPlay when play button clicked', () => {
    const onPlay = vi.fn();
    render(<GameCard game={mockGame} onPlay={onPlay} />);
    
    const playButton = screen.getByRole('button', { name: /play/i });
    fireEvent.click(playButton);
    
    expect(onPlay).toHaveBeenCalledWith('impulsivity');
  });

  it('shows completed badge when game is completed', () => {
    render(<GameCard game={mockGame} completed={true} />);
    
    expect(screen.getByText(/completed/i)).toBeInTheDocument();
  });
});
```

#### Scoring Engine Test

```typescript
// tests/unit/scoring/impulsivity.test.ts
import { describe, it, expect } from 'vitest';
import { calculateImpulsivityScore } from '@/services/scoringEngine';
import type { GameSession } from '@/types';

describe('Impulsivity Scoring', () => {
  it('gives high score for consistent waiting behavior', () => {
    const session: GameSession = {
      sessionId: 'test-1',
      gameId: 'impulsivity',
      userId: null,
      startTime: Date.now() - 300000,
      endTime: Date.now(),
      completed: true,
      rawScore: 0,
      events: [
        // 10 enemies, all let pass
        ...Array(10).fill(null).map((_, i) => ({
          gameId: 'impulsivity',
          timestamp: Date.now() - 300000 + (i * 30000),
          eventType: 'enemy_spawned',
          sessionId: 'test-1',
          data: {
            enemyId: `enemy-${i}`,
            immediateReward: 10,
            passReward: 25,
          },
        })),
        ...Array(10).fill(null).map((_, i) => ({
          gameId: 'impulsivity',
          timestamp: Date.now() - 300000 + (i * 30000) + 5000,
          eventType: 'decision',
          sessionId: 'test-1',
          data: {
            enemyId: `enemy-${i}`,
            action: 'passed',
            waitTime: 5.0,
          },
        })),
      ],
    };

    const score = calculateImpulsivityScore(session);
    
    expect(score.score).toBeGreaterThan(85); // High score for low impulsivity
    expect(score.metrics.waitRatio).toBe(100); // 100% waited
    expect(score.confidence).toBeGreaterThan(0.8);
  });

  it('gives low score for immediate action behavior', () => {
    const session: GameSession = {
      sessionId: 'test-2',
      gameId: 'impulsivity',
      userId: null,
      startTime: Date.now() - 300000,
      endTime: Date.now(),
      completed: true,
      rawScore: 0,
      events: [
        // 10 enemies, all killed immediately
        ...Array(10).fill(null).map((_, i) => ({
          gameId: 'impulsivity',
          timestamp: Date.now() - 300000 + (i * 30000),
          eventType: 'enemy_spawned',
          sessionId: 'test-2',
          data: {
            enemyId: `enemy-${i}`,
            immediateReward: 10,
            passReward: 25,
          },
        })),
        ...Array(10).fill(null).map((_, i) => ({
          gameId: 'impulsivity',
          timestamp: Date.now() - 300000 + (i * 30000) + 500,
          eventType: 'decision',
          sessionId: 'test-2',
          data: {
            enemyId: `enemy-${i}`,
            action: 'killed',
            waitTime: 0.5,
          },
        })),
      ],
    };

    const score = calculateImpulsivityScore(session);
    
    expect(score.score).toBeLessThan(30); // Low score for high impulsivity
    expect(score.metrics.waitRatio).toBe(0); // 0% waited
  });
});
```

#### E2E Test

```typescript
// tests/e2e/complete-game-flow.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Complete Game Flow', () => {
  test('user can complete a game and view results', async ({ page }) => {
    // Navigate to home page
    await page.goto('/');
    
    // Landing page should show game cards
    await expect(page.getByRole('heading', { name: /behavior games/i })).toBeVisible();
    await expect(page.getByText(/pattern master/i)).toBeVisible();
    
    // Click play on Competence game
    await page.getByRole('button', { name: /play.*competence/i }).click();
    
    // Game page should load
    await expect(page).toHaveURL(/\/game\/competence/);
    await expect(page.locator('canvas')).toBeVisible(); // Phaser canvas
    
    // Wait for game instructions
    await expect(page.getByText(/instructions/i)).toBeVisible();
    await page.getByRole('button', { name: /start/i }).click();
    
    // Simulate game completion (interact with game)
    // Note: Actual game interaction would require more complex Phaser testing
    await page.waitForTimeout(10000); // Simplified: wait for auto-complete
    
    // Should navigate to results
    await expect(page).toHaveURL(/\/results/);
    
    // Results should show score
    await expect(page.getByText(/your results/i)).toBeVisible();
    await expect(page.locator('canvas')).toBeVisible(); // Radar chart
    
    // Should show completed game
    await page.goto('/');
    await expect(page.getByText(/completed/i)).toBeVisible();
  });
});
```

---

## Coding Standards

### Critical Fullstack Rules

- **Type Safety First:** Never use `any` type - use `unknown` with type guards, or define proper interfaces. TypeScript's value is in its type system.

- **Shared Types Location:** All data models (BehavioralEvent, GameSession, TraitScore) must be defined in `src/types/` and imported consistently. Never duplicate type definitions.

- **No Direct localStorage Access:** Always use StorageManager service. This abstraction enables future migration to backend without changing consuming code.

- **Event Validation:** All behavioral events must be validated against schema before persistence. Invalid events are logged but don't crash games.

- **Pure Scoring Functions:** Scoring algorithms must be pure functions (no side effects, deterministic). This enables thorough unit testing and potential server-side execution.

- **Phaser Scene Cleanup:** Always destroy Phaser scenes and game objects in component cleanup. Memory leaks are common in game engines.

- **Error Boundaries:** Wrap all Phaser game components in React Error Boundaries. Game crashes shouldn't break the entire app.

- **Consistent Event Naming:** Use format `{entity}_{action}` for event types (e.g., `enemy_spawned`, `tower_placed`, `decision_made`).

- **No Inline Styles:** Use Tailwind classes or CSS modules. Inline styles bypass Tailwind's purging and increase bundle size.

- **Component File Naming:** Components use PascalCase (GameCard.tsx), utilities use camelCase (formatScore.ts), types use camelCase (game.types.ts).

### Naming Conventions

| Element | Frontend | Backend | Example |
|---------|----------|---------|---------|
| Components | PascalCase | - | `GameCard.tsx`, `RadarChart.tsx` |
| Hooks | camelCase with 'use' prefix | - | `useGame.ts`, `useProfile.ts` |
| Services | camelCase | - | `storageManager.ts`, `scoringEngine.ts` |
| Types/Interfaces | PascalCase | - | `BehavioralEvent`, `GameSession` |
| Type Files | camelCase with .types suffix | - | `game.types.ts`, `behavioral.types.ts` |
| Constants | SCREAMING_SNAKE_CASE | - | `MAX_SESSIONS`, `DEFAULT_DURATION` |
| Functions | camelCase | camelCase | `calculateScore()`, `validateEvent()` |
| API Routes (Future) | - | kebab-case | `/api/save-session`, `/api/get-profile` |
| Database Tables (Future) | - | snake_case | `game_sessions`, `trait_scores` |

---

## Error Handling Strategy

### Error Flow

```mermaid
sequenceDiagram
    participant Game as Phaser Game
    participant DC as Data Collector
    participant Val as Validator
    participant EB as Error Boundary
    participant UI as User Interface
    participant Log as Error Logger

    Game->>DC: emitEvent(event)
    DC->>Val: validate(event)
    
    alt Validation Error
        Val-->>DC: ValidationError
        DC->>Log: logError(error)
        DC->>Game: continue (non-blocking)
    end
    
    alt Runtime Error in Game
        Game->>EB: throw Error
        EB->>Log: logError(error)
        EB->>UI: Show fallback UI
        UI->>UI: "Game encountered error"
        UI->>UI: Offer restart button
    end
    
    alt Storage Error
        DC->>DC: localStorage.setItem()
        Note over DC: QuotaExceededError
        DC->>Log: logError(error)
        DC->>UI: Show notification
        UI->>UI: "Storage full - export data"
    end
```

### Error Response Format

```typescript
// src/types/errors.types.ts
interface AppError {
  code: string;
  message: string;
  details?: Record<string, any>;
  timestamp: string;
  context?: string;
}

// Error codes
export enum ErrorCode {
  // Validation errors (1xxx)
  VALIDATION_FAILED = 'ERR_1001',
  INVALID_EVENT = 'ERR_1002',
  INVALID_SCORE = 'ERR_1003',
  
  // Storage errors (2xxx)
  STORAGE_QUOTA_EXCEEDED = 'ERR_2001',
  STORAGE_READ_FAILED = 'ERR_2002',
  STORAGE_WRITE_FAILED = 'ERR_2003',
  
  // Game errors (3xxx)
  GAME_LOAD_FAILED = 'ERR_3001',
  GAME_CRASHED = 'ERR_3002',
  PHASER_ERROR = 'ERR_3003',
  
  // Network errors (4xxx) - Future
  API_ERROR = 'ERR_4001',
  AUTH_ERROR = 'ERR_4002',
}
```

### Frontend Error Handling

```typescript
// src/components/ErrorBoundary.tsx
import { Component, ReactNode, ErrorInfo } from 'react';
import { ErrorCode } from '@/types/errors.types';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to service
    console.error('ErrorBoundary caught:', error, errorInfo);
    
    // Future: Send to error tracking service
    // logErrorToService({
    //   code: ErrorCode.GAME_CRASHED,
    //   message: error.message,
    //   details: { componentStack: errorInfo.componentStack },
    //   timestamp: new Date().toISOString(),
    // });
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="error-container p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
          <p className="text-gray-600 mb-4">
            The game encountered an error. Please try again.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Restart
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Usage in App.tsx
<ErrorBoundary fallback={<GameErrorFallback />}>
  <GameLoader gameId={gameId} />
</ErrorBoundary>
```

### Storage Error Handling

```typescript
// src/services/storage.ts
import { ErrorCode } from '@/types/errors.types';

export class StorageError extends Error {
  constructor(
    public code: ErrorCode,
    message: string,
    public details?: Record<string, any>
  ) {
    super(message);
    this.name = 'StorageError';
  }
}

export class StorageManager {
  // ... other methods ...
  
  async saveSession(session: GameSession): Promise<void> {
    try {
      const sessions = await this.getAllSessions();
      sessions.push(session);
      
      const data = JSON.stringify(sessions);
      localStorage.setItem(this.STORAGE_KEYS.SESSIONS, data);
      
    } catch (error) {
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        throw new StorageError(
          ErrorCode.STORAGE_QUOTA_EXCEEDED,
          'Storage quota exceeded. Please export and clear old data.',
          { currentSessions: sessions.length }
        );
      }
      
      throw new StorageError(
        ErrorCode.STORAGE_WRITE_FAILED,
        'Failed to save session to storage',
        { originalError: error }
      );
    }
  }
}
```

### Game Error Handling

```typescript
// src/games/shared/BaseGame.ts
import { ErrorCode } from '@/types/errors.types';

export abstract class BaseGame extends Phaser.Scene {
  protected handleGameError(error: Error, context: string): void {
    console.error(`Game error in ${context}:`, error);
    
    // Emit error event for UI to handle
    this.events.emit('game-error', {
      code: ErrorCode.GAME_CRASHED,
      message: error.message,
      context,
      timestamp: new Date().toISOString(),
    });
    
    // Attempt graceful shutdown
    this.scene.pause();
  }
  
  // Wrap game logic in error handlers
  create(): void {
    try {
      this.setupGame();
    } catch (error) {
      this.handleGameError(error as Error, 'create');
    }
  }
  
  update(time: number, delta: number): void {
    try {
      this.updateGame(time, delta);
    } catch (error) {
      this.handleGameError(error as Error, 'update');
    }
  }
  
  protected abstract setupGame(): void;
  protected abstract updateGame(time: number, delta: number): void;
}
```

---

## Monitoring and Observability

### Monitoring Stack

**MVP (Built-in):**
- **Console Logging:** Structured logging to browser console with levels (info, warn, error)
- **localStorage Monitoring:** Track storage usage, warn at 80% capacity
- **Performance API:** Use browser Performance API for game frame rates

**Future (Post-MVP):**
- **Frontend Monitoring:** Vercel Analytics (Web Vitals, page views)
- **Backend Monitoring:** Vercel Functions monitoring (invocations, duration, errors)
- **Error Tracking:** Sentry for frontend and backend errors
- **Performance Monitoring:** Sentry Performance for transaction tracing

### Key Metrics

**Frontend Metrics:**
- **Core Web Vitals:**
  - LCP (Largest Contentful Paint): < 2.5s
  - FID (First Input Delay): < 100ms
  - CLS (Cumulative Layout Shift): < 0.1
- **Custom Metrics:**
  - Game load time: Time from game selection to Phaser ready
  - Event tracking latency: Time from event to localStorage write
  - Scoring duration: Time to calculate trait score from session
- **User Behavior:**
  - Games started vs completed (completion rate)
  - Average session duration per game
  - Storage usage trends

**Backend Metrics (Future):**
- **Request Metrics:**
  - Request rate (per endpoint)
  - Error rate (4xx, 5xx)
  - Response time (p50, p95, p99)
- **Database Metrics:**
  - Query performance
  - Connection pool usage
  - Slow query log (> 500ms)
- **Business Metrics:**
  - User registration rate
  - Games played per user
  - Trait score distributions

### Logging Strategy

```typescript
// src/utils/logger.ts
enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: string;
  data?: Record<string, any>;
}

class Logger {
  private minLevel: LogLevel = LogLevel.INFO;
  
  constructor() {
    // Set from environment
    if (import.meta.env.DEV) {
      this.minLevel = LogLevel.DEBUG;
    }
  }
  
  private log(level: LogLevel, message: string, context?: string, data?: any) {
    if (level < this.minLevel) return;
    
    const entry: LogEntry = {
      level,
      message,
      timestamp: new Date().toISOString(),
      context,
      data,
    };
    
    // Console output with formatting
    const levelName = LogLevel[level];
    const contextStr = context ? `[${context}]` : '';
    console[level >= LogLevel.ERROR ? 'error' : level >= LogLevel.WARN ? 'warn' : 'log'](
      `${entry.timestamp} ${levelName} ${contextStr} ${message}`,
      data || ''
    );
    
    // Future: Send to external service
    // if (level >= LogLevel.ERROR) {
    //   sendToSentry(entry);
    // }
  }
  
  debug(message: string, context?: string, data?: any) {
    this.log(LogLevel.DEBUG, message, context, data);
  }
  
  info(message: string, context?: string, data?: any) {
    this.log(LogLevel.INFO, message, context, data);
  }
  
  warn(message: string, context?: string, data?: any) {
    this.log(LogLevel.WARN, message, context, data);
  }
  
  error(message: string, context?: string, data?: any) {
    this.log(LogLevel.ERROR, message, context, data);
  }
}

export const logger = new Logger();
```

**Usage:**
```typescript
// In game code
logger.info('Game started', 'ImpulsivityGame', { sessionId });
logger.error('Failed to save session', 'StorageManager', { error, sessionId });
```

---

## Checklist Results Report

_This section will be populated after running the architecture validation checklist._

**Status:** Pending validation

**Action:** Run `*execute-checklist architect-checklist` to validate this architecture against best practices.

---

## Summary

This architecture document defines a **local-first, client-side behavioral assessment platform** optimized for rapid MVP development (1-week timeline) with a clear path to fullstack enhancement.

**Key Architectural Decisions:**
1. **Local-First:** Browser localStorage for MVP, progressive enhancement to Supabase backend
2. **Phaser.js for Games:** Comprehensive 2D game framework for all 10 mini-games
3. **TypeScript Throughout:** Type safety for shared data models and behavioral metrics
4. **Vercel + Vite:** Zero-config deployment with modern build tooling
5. **Modular Games:** Each game is independent Phaser scene implementing common interface
6. **Pure Scoring Functions:** Testable algorithms separate from rendering logic

**MVP Scope (Week 1):**
- 3 games: Competence, Low Impulsivity, Low Vulnerability to Stress
- Local data persistence
- Results dashboard with radar chart
- Basic responsive UI

**Post-MVP Enhancements:**
- Remaining 7 games
- User authentication (Supabase Auth)
- Backend API (Vercel Functions + tRPC)
- Comparative analytics
- Research validation tools

This architecture balances pragmatism (fast MVP) with long-term vision (scalable research platform).

---

**Document Version:** 0.1  
**Last Updated:** November 19, 2025  
**Next Review:** After MVP completion and user validation

