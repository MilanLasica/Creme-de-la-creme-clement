# BehaviorGames 🎮

A web-based behavioral assessment platform that tests 10 personality traits through gamified mini-experiences.

## 📋 Project Status

**MVP Phase** (Week 1) - ✅ Infrastructure Complete

### Completed:
- ✅ Project configuration (Vite + TypeScript + React)
- ✅ Core TypeScript interfaces and types
- ✅ StorageManager service (localStorage abstraction)
- ✅ DataCollector service (behavioral event tracking)
- ✅ ScoringEngine foundation
- ✅ React app structure with routing
- ✅ Zustand stores for state management
- ✅ UI components (Layout, Landing page, Results page)
- ✅ Build system working

### In Progress:
- 🔄 Game #1: Competence (Pattern Master) - Phaser implementation
- 🔄 Results dashboard with radar chart visualization

### Pending (MVP):
- ⏳ Game #2: Low Impulsivity (Patience Tower Defense)
- ⏳ Game #3: Low Vulnerability to Stress (Chaos Control)

### Future (Post-MVP):
- 7 additional games for remaining traits
- Backend integration (Vercel Functions + Supabase)
- User authentication
- Comparative analytics

## 🚀 Quick Start

### Prerequisites
- Node.js v20+
- pnpm v8+

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open browser to http://localhost:5173
```

### Available Commands

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm preview      # Preview production build
pnpm type-check   # Run TypeScript type checking
pnpm lint         # Run ESLint
pnpm lint:fix     # Fix linting issues
pnpm format       # Format code with Prettier
pnpm test         # Run unit tests
pnpm test:watch   # Run tests in watch mode
pnpm test:e2e     # Run E2E tests with Playwright
```

## 🏗️ Architecture

See [`docs/architecture.md`](docs/architecture.md) for complete technical architecture.

### Tech Stack
- **Frontend:** React 18 + TypeScript
- **Build Tool:** Vite 5
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Game Engine:** Phaser.js 3.x
- **Charts:** Chart.js
- **Routing:** React Router 6
- **Testing:** Vitest + Playwright
- **Hosting:** Vercel (static)

### Project Structure

```
behavior-games/
├── src/
│   ├── components/       # React components
│   │   └── layout/       # Layout components
│   ├── pages/            # Page components
│   ├── games/            # Phaser game implementations
│   ├── services/         # Core services
│   │   ├── storage.ts
│   │   ├── dataCollector.ts
│   │   └── scoringEngine.ts
│   ├── stores/           # Zustand stores
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   ├── styles/           # Global styles
│   └── routes/           # React Router config
├── docs/                 # Documentation
│   ├── architecture.md
│   └── brainstorming-session-results.md
├── tests/                # Tests
│   ├── unit/
│   ├── integration/
│   └── e2e/
└── public/               # Static assets
```

## 🎮 Games (MVP)

### 1. Pattern Master (Competence)
Tests learning ability and adaptation through pattern recognition.
- **Duration:** 5 minutes
- **Metrics:** Improvement rate, adaptation speed, peak performance, learning efficiency

### 2. Patience Tower Defense (Low Impulsivity)
Tests impulse control by choosing immediate vs delayed rewards.
- **Duration:** 5 minutes
- **Metrics:** Wait ratio, avg wait time, temptation resistance, consistency

### 3. Chaos Control (Low Stress Vulnerability)
Tests performance stability under pressure.
- **Duration:** 5 minutes
- **Metrics:** Performance stability, strategic maintenance, error rate, recovery speed

## 📊 Behavioral Traits

The platform measures 10 personality traits based on NEO-PI-R facets:

1. **Competence** - Learning and skill mastery
2. **Low Impulsivity** - Impulse control and delayed gratification
3. **Low Stress Vulnerability** - Performance under pressure
4. Openness to Feelings (future)
5. Straightforwardness (future)
6. Warmth (future)
7. Positive Emotions (future)
8. Low Angry Hostility (future)
9. Low Anxiety (future)
10. Low Depression (future)

## 🔒 Data & Privacy

- **MVP:** All data stored locally in browser (localStorage)
- **No server communication** in initial version
- **User privacy:** Anonymous by default, no account required
- **Data export:** Users can export their results at any time

## 📝 Development Notes

### Adding a New Game

1. Create game class in `src/games/{traitId}/`
2. Implement `IBehavioralGame` interface
3. Add scoring logic to `ScoringEngine`
4. Register in game configuration
5. Add game card to Home page

### Testing

- Unit tests for scoring algorithms (critical business logic)
- Integration tests for data flow
- E2E tests for user journeys

## 📄 License

Private project - All rights reserved

## 🤝 Contributing

This is a solo project currently not accepting contributions.

---

**Built with the BMAD Method™** - Brainstorming → Architecture → Development

