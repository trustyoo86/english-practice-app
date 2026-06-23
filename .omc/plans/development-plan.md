# English Practice App — Development Plan

**Status:** Ready for implementation (TDD mode)  
**Tech Stack:** Next.js 14 + PostgreSQL + Eleven Labs API  
**Duration:** 2-3 weeks (prototype) → feature-complete  

---

## Requirements Summary

Single-user English learning app. Users login, browse pre-recorded scripts, play voice + text. Voice streamed from Eleven Labs (not stored). Future-proof for progress tracking.

**Key Constraints:**
- Single user (1 credential)
- Pre-made scripts + voices (app doesn't create)
- Voice streamed real-time (no storage)
- Play/Pause/Speed controls (0.75x, 1x, 1.5x, 2x)

---

## Acceptance Criteria

All criteria are testable end-to-end. TDD approach: write test first, then code.

### Auth Flow
- [ ] User can login with username/password
- [ ] JWT token issued on login
- [ ] Token persists in localStorage
- [ ] Logout clears token
- [ ] Unauthenticated requests redirect to /login

### Dashboard
- [ ] Authenticated user sees script list
- [ ] List shows title only (no content)
- [ ] List loads from `/api/scripts`
- [ ] Clicking script navigates to player

### Player
- [ ] Player shows script title + full text
- [ ] Play button initiates voice stream from Eleven Labs
- [ ] Pause button stops playback
- [ ] Speed controls work (0.75x, 1x, 1.5x, 2x)
- [ ] Back button returns to dashboard

### API Endpoints
- `POST /api/auth/login` — username + password → JWT
- `GET /api/scripts` — returns script list (auth required)
- `GET /api/scripts/:id` — returns script detail + Eleven Labs audio URL
- `POST /api/auth/logout` — invalidates session (client-side JWT delete)

---

## Project Structure

```
/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx (landing / redirect)
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   └── player/
│   │       └── [id]/
│   │           └── page.tsx
│   ├── api/
│   │   ├── auth/
│   │   │   └── login/route.ts
│   │   ├── scripts/
│   │   │   ├── route.ts (GET /api/scripts)
│   │   │   └── [id]/
│   │   │       └── route.ts (GET /api/scripts/:id)
│   │   └── middleware.ts (JWT validation)
│   ├── components/
│   │   ├── AudioPlayer.tsx
│   │   ├── ScriptList.tsx
│   │   └── SpeedControl.tsx
│   ├── lib/
│   │   ├── auth.ts (JWT helpers)
│   │   ├── db.ts (PostgreSQL client)
│   │   └── elevenlabs.ts (API client)
│   └── hooks/
│       ├── useAuth.ts
│       └── useAudioPlayer.ts
├── db/
│   ├── migrations/ (schema, seed data)
│   └── schema.sql
├── .env.local (secrets)
├── package.json
├── tsconfig.json
└── next.config.js
```

---

## Database Schema

### users table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### scripts table
```sql
CREATE TABLE scripts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  eleven_labs_voice_id VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Example seed data:**
```sql
INSERT INTO scripts (title, content, eleven_labs_voice_id) VALUES
('Hello World', 'Hello, my name is John. What is your name?', 'voice-id-1'),
('Weather', 'Today is a beautiful sunny day.', 'voice-id-2');
```

---

## Implementation Phases (TDD)

### Phase 1: Project Setup (1 day)
- [ ] `next create-app` + TypeScript
- [ ] PostgreSQL local dev (Docker or native)
- [ ] `.env.local` template (DB_URL, ELEVEN_LABS_KEY)
- [ ] Database connected + schema loaded
- [ ] Basic test structure (Jest + React Testing Library)

**Test:** Can run `npm test` and see passing test suite structure.

### Phase 2: Authentication (2-3 days)
**Test-first:** Write integration test for login flow.

- [ ] **API:** POST /api/auth/login
  - Input: username, password
  - Output: { token, user: { id, username } }
  - Validation: username + password_hash match
  - Test: Valid login → token issued; Invalid → 401

- [ ] **Component:** Login form (`src/components/LoginForm.tsx`)
  - Test: Form submission calls login API; token stored in localStorage

- [ ] **Hook:** `useAuth()` — reads token, provides logout, guards routes
  - Test: Hook returns null when no token; { user } when logged in

- [ ] **Middleware:** Protect `/api/scripts`, `/dashboard` (require token)
  - Test: Unauthenticated request to /api/scripts → 401

### Phase 3: Dashboard (2 days)
**Test-first:** Write E2E test for "login → see script list".

- [ ] **API:** GET /api/scripts (auth required)
  - Query: SELECT id, title FROM scripts
  - Test: Returns array of scripts; no content field

- [ ] **Component:** ScriptList (`src/components/ScriptList.tsx`)
  - Fetch from /api/scripts
  - Render title, link to `/player/:id`
  - Test: List renders, click navigates

- [ ] **Page:** Dashboard (`src/app/dashboard/page.tsx`)
  - Require auth, show ScriptList
  - Test: Authenticated user sees list; unauthenticated redirects to login

### Phase 4: Player (3-4 days)
**Test-first:** Write test for audio playback with Eleven Labs URL.

- [ ] **API:** GET /api/scripts/:id (auth required)
  - Return: { id, title, content, audio_url } (audio_url is Eleven Labs stream URL)
  - Test: Returns correct script + audio URL

- [ ] **AudioPlayer Hook:** `useAudioPlayer()` — wraps Web Audio API
  - Methods: play(), pause(), setSpeed()
  - Test: pause() stops playback; setSpeed(1.5) applies to audio.playbackRate

- [ ] **Component:** AudioPlayer (`src/components/AudioPlayer.tsx`)
  - Display: title, content, Play/Pause buttons, Speed dropdown
  - Fetch audio from /api/scripts/:id
  - Test: Play button fetches audio; Speed control updates playback rate

- [ ] **Component:** SpeedControl (`src/components/SpeedControl.tsx`)
  - Options: 0.75x, 1x, 1.5x, 2x
  - Test: Selected speed shown; onChange callback fires

- [ ] **Page:** Player (`src/app/player/[id]/page.tsx`)
  - Fetch script, render AudioPlayer
  - Back button → /dashboard
  - Test: Loads script data; back navigates

### Phase 5: Polish & Deployment (1-2 days)
- [ ] Error handling (network errors, invalid token)
- [ ] Loading states (skeleton loaders)
- [ ] Responsive design (mobile + desktop)
- [ ] Env config for Eleven Labs API key
- [ ] Deploy to Vercel
- [ ] Database backup plan (PostgreSQL remote)

---

## API Endpoint Details

### POST /api/auth/login
```
Request:  { username: string, password: string }
Response: { token: string, user: { id: number, username: string } }
Error:    401 { message: "Invalid credentials" }
```

**Implementation:**
- Hash password with bcrypt (or argon2)
- Compare with stored hash
- Issue JWT with secret (process.env.JWT_SECRET)
- Token expiry: 7 days (configurable)

### GET /api/scripts
```
Headers:  Authorization: Bearer <token>
Response: [ { id: number, title: string } ]
Error:    401 (no token), 403 (invalid token)
```

### GET /api/scripts/:id
```
Headers:  Authorization: Bearer <token>
Response: {
  id: number,
  title: string,
  content: string,
  audio_url: "https://api.elevenlabs.io/v1/text-to-speech/..." // pre-generated or stream URL
}
Error:    401, 403, 404
```

---

## Key Dependencies

```json
{
  "next": "^14.0",
  "react": "^18.0",
  "postgres": "^16", // or use docker
  "jsonwebtoken": "^9.0",
  "bcryptjs": "^2.4",
  "axios": "^1.6", // for Eleven Labs API calls
  "@testing-library/react": "^14.0",
  "jest": "^29.0"
}
```

---

## Risks & Mitigations

| Risk | Mitigation |
|------|-----------|
| **Eleven Labs API downtime** | Cache last-known audio URLs; fallback to silence + text only |
| **Database connection timeout** | Connection pooling (use PgBouncer or Prisma client); retry logic |
| **JWT secret compromise** | Store in `.env.local` (never commit); rotate quarterly |
| **Password weak hashing** | Use bcryptjs v2.4+; cost factor 10+ |
| **Unauthenticated script access** | Middleware checks JWT on ALL /api/scripts routes |

---

## Verification Steps

1. **Unit Tests:** Jest for auth, hooks, utilities
2. **Integration Tests:** API endpoints + database
3. **E2E Tests:** Playwright/Cypress: login → list → play → logout
4. **Manual Testing:**
   - Login/logout flow
   - Play/pause audio, change speed
   - Network latency (DevTools throttle)
5. **Security Checklist:**
   - No hardcoded secrets
   - No SQL injection (parameterized queries)
   - JWT validated on every protected route
   - HTTPS in production (Vercel auto-handles)

---

## Next Step

Start **Phase 1: Project Setup** with TDD. Create failing test, then implement.

Recommend: Use `/tdd` skill to drive red-green-refactor loop.
