# English Practice App — Domain Context

## Overview

Single-user web app for practicing English. Pre-recorded scripts + synthesized voices from Eleven Labs. Playback + display only.

## Key Terms

| Term | Definition |
|------|-----------|
| **Script** | English text (learning material). Stored in PostgreSQL. Immutable per session. |
| **Voice** | Synthesized speech from Eleven Labs API. Streamed on-demand, not stored. |
| **Session** | JWT-based user session. Single user, authenticated via username/password. |
| **Playback** | Play voice stream + display script text simultaneously. |

## Architecture

| Component | Tech |
|-----------|------|
| **Frontend** | Next.js (React) |
| **Backend** | Next.js API Routes |
| **Database** | PostgreSQL |
| **Voice Synthesis** | Eleven Labs API (streaming) |
| **Auth** | JWT + username/password |
| **Deployment** | Vercel |

## Data Model (Current)

```
users
  id (pk)
  username (unique)
  password_hash

scripts
  id (pk)
  title
  content (text)
  created_at
```

## Future Extensibility

- User progress tracking (which scripts seen, completion date)
- Performance metrics (accuracy, speed, practice stats)
- Multiple user accounts (architecture ready)

## User Flow

1. **Login** → Username/Password → JWT token
2. **Dashboard** → Script 목록 (제목만)
3. **Player** → 클릭한 script 재생
   - Script 텍스트 표시
   - Voice 스트리밍 재생
   - Controls: Play, Pause, Speed (0.75x, 1x, 1.5x, 2x)
4. **Back to Dashboard** → 다음 script 선택

## API Boundaries

- Frontend ↔ Backend: RESTful via Next.js API Routes
- Backend ↔ Eleven Labs: Official SDK/HTTP client
- All external APIs (Eleven Labs) called server-side only
