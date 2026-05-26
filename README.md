# BEAUTY: A Human-Centered Operating System for Personal & Community Growth

A privacy-first platform for tracking wellbeing, personal growth journeys, community metrics, and reflective practice.

## Tech Stack
- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router v7
- Lucide React (icons)

## Quick Start

```bash
npm install
npm run dev
```

The app opens at http://localhost:5173 by default.

## Architecture

**BEAUTY** is built on the principle that personal growth and community wellbeing are interconnected. The platform guides users through four interlocking practices:

1. **Wellbeing Tracking** (`/`): Daily metrics for mindfulness, movement, reflection, and community connection.
2. **Growth Journeys** (`/growth`): Define meaningful personal development goals with progress tracking.
3. **Community Metrics** (`/community`): Aggregate insights into collective wellbeing and shared initiatives.
4. **Reflection Space** (`/reflect`): Guided prompts and journaling for deeper self-understanding and introspection.

### Key Features
- Privacy-centric design (zero data sharing, local-first architecture)
- Human-centered UI focused on emotional resonance
- Progressive web app for offline access
- Wellbeing tracking across multiple dimensions
- Community-oriented accountability and support
- Thoughtful reflection tools and guided prompts

### Directory Structure

```
src/
  components/    # Reusable UI components (wellbeing cards, journey trackers, etc.)
  pages/         # Route-level components
  lib/           # Utilities (privacy helpers, data validation, analytics)
  styles/        # Global styles (Tailwind config)
public/          # Static assets
```

## Emergent.sh Origin

- **BEAUTY Operating System** (EMT-004): Human-centered platform for personal and community growth with wellbeing tracking, growth journey management, community metrics dashboards, and reflection tools with strong data privacy and offline-first architecture.

## Next Steps

- [ ] Implement local-first data storage (IndexedDB)
- [ ] Build service worker for offline functionality
- [ ] Create peer-to-peer sharing mechanisms for reflections
- [ ] Add guided meditation and mindfulness resources
- [ ] Develop community challenge and initiative creation tools
- [ ] Implement privacy-preserving analytics
- [ ] Create export/backup functionality for user data
- [ ] Build accessibility audit and remediation
- [ ] Add wearable integration for biometric wellbeing tracking
