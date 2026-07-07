# StadiumPulse AI

StadiumPulse AI is a full-stack GenAI-enabled web application demo for FIFA World Cup 2026 stadium operations and fan experience. It helps fans, volunteers, organizers, venue staff, and accessibility-support users make safer, clearer matchday decisions using realistic mock venue data.

This project intentionally does **not** use real FIFA, venue, private, or live safety data. Every dashboard value, schedule item, route, and operational recommendation is mock data designed so real APIs can be plugged in later.

## Submission Highlights

- Full-stack React + Vite and Node + Express implementation
- Role-aware AI assistant with mock-data grounding metadata on responses
- Transparent crowd, route, transport, sustainability, and emergency decision logic
- Security-conscious API with validation, sanitization, rate limiting, Helmet, CORS, no exposed secrets, and AI timeout fallback
- Accessibility-first UI with keyboard support, ARIA labels, skip link, high contrast, large text, RTL direction for Arabic, and clear focus states
- Meaningful automated tests for assistant behavior, safety, validation, route logic, crowd risk, and frontend accessibility rendering

## Problem Statement

Large stadium events require fast navigation help, crowd-aware decisions, multilingual communication, accessibility-first routing, transport guidance, sustainability nudges, and safe escalation patterns. StadiumPulse AI demonstrates how a grounded assistant can combine structured venue data with deterministic decision logic and a swappable GenAI layer.

## Features

- Role-based AI assistant for Fan, Volunteer, Organizer, Venue Staff, and Accessibility Support User contexts
- Interactive stadium zone panel and route planner
- Crowd management dashboard with risk levels, wait times, incidents, and recommended actions
- Accessibility mode with wheelchair-friendly routing, low-crowd preference, high contrast, large text, keyboard focus states, and ARIA labels
- Mock multilingual response layer for English, Hindi, Spanish, French, and Arabic
- Transportation recommendations for metro, bus, parking, ride-share, and walking exits
- Sustainability card with refill, waste sorting, and low-emission route suggestions
- Emergency intent detection with structured guidance and simulated staff alert
- Express validation, sanitization, rate limiting, CORS, Helmet, and safe errors
- Vitest coverage for assistant behavior, emergency detection, routing, risk logic, API validation, and accessibility rendering

## Role-Aware Assistant Behavior

| Role | Assistant behavior |
| --- | --- |
| Fan | Public guidance for routes, queues, restrooms, transport, sustainability, and safe fallback instructions. |
| Volunteer | Task-focused crowd and wayfinding support without exposing private configuration or secrets. |
| Organizer | Operational summaries, crowd risk, staffing recommendations, and announcement support. |
| Venue Staff | Action-oriented incident, safety, crowd, and zone guidance from mock operations data. |
| Accessibility Support User | Concise wheelchair-friendly, low-crowd, elevator/support-desk, restroom, and emergency guidance. |

If a fan asks for internal operations commands, the assistant returns a role-boundary response and gives public-safe crowd guidance instead. Emergency intents are handled before normal chat.

## Tech Stack

- Frontend: React 18, Vite, CSS modules-style global design system, Lucide icons
- Backend: Node.js, Express, Zod, Helmet, CORS, express-rate-limit
- Tests: Vitest, Testing Library, Supertest
- AI modes: deterministic `MOCK_AI` and optional `REAL_AI`

## Architecture

```text
frontend/
  src/
    components/     Reusable UI: chat, route planner, dashboards, controls
    pages/          Home, navigation, operations, accessibility, transport, sustainability
    hooks/          Data loading and debounce hooks
    services/       API client
    constants/      Roles, languages, navigation
    styles/         Responsive accessible styling
    tests/          Frontend rendering tests

server/
  src/
    routes/         Express route definitions
    controllers/    HTTP request handlers
    services/       AI, routing, crowd, emergency, transport, sustainability logic
    validators/     Zod request schemas
    middleware/     Security, rate limit, errors
    data/           Mock stadium data
```

## GenAI Usage

The AI service abstraction lives in `server/src/services/aiService.js` and exposes:

- `generateAssistantResponse(context)`
- `generateOperationalSummary(context)`
- `generateAnnouncement(context)`
- `generateRouteExplanation(context)`

Intent and role policy helpers live in `server/src/services/assistantIntentService.js`. `MOCK_AI` mode is deterministic for demos and tests. `REAL_AI` mode calls `AI_API_URL` only when `AI_API_KEY` is present and falls back to mock output on timeout or provider failure. No API keys are hardcoded, and secrets are never exposed to the frontend.

Assistant responses include grounding metadata such as `stadiumZones`, `crowdMetrics`, `transportOptions`, `accessibilityRoutes`, or `safetyPolicy`. This makes it clear which mock data supported the answer.

## Mock vs Real AI Mode

Copy `.env.example` to `.env` and choose:

```bash
AI_MODE=MOCK_AI
```

or:

```bash
AI_MODE=REAL_AI
AI_API_KEY=your_server_side_key
AI_API_URL=https://api.openai.com/v1/chat/completions
AI_MODEL=gpt-4o-mini
AI_TIMEOUT_MS=4500
```

If `REAL_AI` is selected without a key, the service falls back to deterministic mock output.

## Decision Logic

Crowd risk is intentionally transparent:

- High: crowd is at least 85% or wait time is at least 20 minutes
- Moderate: crowd is at least 65% or wait time is at least 12 minutes
- Low: below those thresholds

Route ranking combines estimated walking time, average crowd, high-crowd penalties, accessibility support, and low-crowd preference. Accessibility support users and wheelchair-route requests prioritize route guidance over generic transport suggestions.

Transport recommendations rank status, crowd level, accessibility, and emissions score. Sustainability recommendations prefer public transport, water refill stations, waste sorting, and lower-crowd low-emission movement.

Emergency queries are detected before regular assistant generation and return structured safety guidance instead of casual chat:

- nearest help point
- emergency contact placeholder
- immediate action
- simulated staff alert message
- demo-only disclaimer

## Security Considerations

- Request bodies are validated with Zod
- User input is sanitized before assistant handling
- Chat endpoint is rate limited
- Helmet and CORS are configured on the Express app
- Express `x-powered-by` is disabled
- API responses use `Cache-Control: no-store`
- Prompt-injection attempts asking for prompts, secrets, or internal config are refused
- Assistant responses are grounded in mock data and should say when data is unavailable
- Real AI calls use a timeout and deterministic fallback
- The frontend never receives server-side secrets

## Accessibility Considerations

- Keyboard-friendly buttons, forms, and navigation
- ARIA labels for chat logs, role selection, toolbars, and panels
- High contrast toggle
- Large text toggle
- Clear focus-visible states
- Accessibility Support page with accessible restroom, elevator, low-crowd route, and emergency information
- Arabic selection sets right-to-left document direction

## Run Locally

```bash
npm install
npm run dev
```

Frontend: `http://127.0.0.1:5173`  
Backend: `http://127.0.0.1:4000`

PowerShell users with restricted script execution can use `npm.cmd`:

```bash
npm.cmd install
npm.cmd run dev
```

## Deploy To Netlify

This project includes `netlify.toml` and a serverless API adapter in `netlify/functions/api.js`. Netlify must deploy both the static Vite build and the functions; otherwise the UI will load but every `/api/...` request will fail.

Use these Netlify settings:

- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`

The included redirects send `/api/*` to the Netlify function and send other routes to `index.html` for the single-page app:

```toml
[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/api/:splat"
  status = 200
```

Do not set `VITE_API_BASE_URL` on Netlify unless you are intentionally using a separately hosted backend. If it is set to `http://localhost:4000` or `http://127.0.0.1:4000`, browser requests will fail in production because localhost points to the visitor's machine, not the deployed backend. With the included Netlify function, leave `VITE_API_BASE_URL` empty.

After deployment, verify:

- `https://your-site.netlify.app/api/health`
- `https://your-site.netlify.app/api/data/bootstrap`

## Testing

```bash
npm test
```

Production build:

```bash
npm run build
```

Current coverage areas:

- assistant role behavior and role boundaries
- prompt-injection handling
- emergency intent detection
- route recommendation logic
- crowd risk thresholds
- API body validation and sanitization
- frontend accessibility rendering and navigation labels

## API Overview

- `GET /api/health`
- `GET /api/data/bootstrap`
- `POST /api/assistant/chat`
- `GET /api/navigation/zones`
- `POST /api/navigation/routes`
- `GET /api/operations/crowd`
- `GET /api/operations/summary`
- `POST /api/operations/announcement`
- `GET /api/transport/options`
- `POST /api/transport/recommendations`
- `GET /api/sustainability/recommendations`
- `POST /api/emergency/alert`

## Screenshots

Captured submission screenshots are stored in `docs/screenshots/`:

- `landing-page.png`
- `role-selector.png`
- `ai-chat-fan.png`
- `operations-dashboard.png`
- `accessibility-page.png`
- `emergency-panel.png`
- `transportation-page.png`

## Future Improvements

- Connect live venue, transit, and incident APIs
- Replace mock translation with a production translation provider
- Add authenticated staff roles and audit trails
- Add map geometry and turn-by-turn indoor routing
- Add WebSocket updates for live crowd metrics
- Add notification approval workflow for announcements
- Add deeper WCAG audit and end-to-end Playwright coverage
