# FitForge AI

A full-stack Next.js fitness planning application with PostgreSQL persistence, secure email/password authentication, AI-assisted workout generation with a deterministic fallback, exercise library, progress dashboard and interactive React Three Fiber scene.

## Requirements
- Node.js 20.9+
- PostgreSQL 14+
- npm

## Run locally
1. Copy `.env.example` to `.env` and configure `DATABASE_URL` and a random `AUTH_SECRET` (32+ characters).
2. Create a PostgreSQL database named `fitforge`.
3. Run:
   ```bash
   npm install
   npx prisma generate
   npx prisma migrate dev --name init
   npm run dev
   ```
4. Open http://localhost:3000 and register an account.

## AI setup
Set `OPENAI_API_KEY` and optionally `OPENAI_MODEL` in `.env`. Requests are made only from the server. If the key is absent or the provider fails, the rule-based workout generator is used. Never expose the key through a `NEXT_PUBLIC_` variable.

## Main routes
- `/` landing page
- `/register`, `/login` authentication
- `/generator` personalized plan form (login required)
- `/dashboard` saved sessions and completion tracking (login required)
- `/exercises` movement catalogue
- `/trainer` interactive 3D scene

## REST API
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET/PATCH /api/me`
- `POST /api/workouts/generate`
- `GET /api/workouts`
- `POST /api/workouts/:id/complete`
- `GET /api/exercises`

## 3D asset upgrade
The included Three.js scene is a procedural stylized humanoid with animated limbs and orbit controls. For realistic exercise-specific demonstrations, use original or properly licensed GLB/GLTF assets exported from Blender. Put models under `public/models`, add named animation clips, and use Drei `useGLTF` + `useAnimations` to blend the appropriate clip. The current scene deliberately labels itself illustrative rather than claiming accurate exercise biomechanics.

## Production checklist
This repository is a runnable application foundation, not a claim that an unconfigured deployment is production-certified. Before public launch:
- Use managed PostgreSQL, TLS, strong secret management and automated backups.
- Add rate limiting and bot protection to authentication and AI endpoints.
- Add email verification and a secure password-reset provider/flow.
- Add CSRF/origin protections appropriate to your deployment and security review.
- Configure monitoring, structured logs, error reporting and database retention.
- Review privacy, consent, data deletion and age-related requirements.
- Validate AI output with a strict schema and exercise allowlist; review generated plans with qualified fitness professionals.
- Add licensed, tested GLB assets and exercise-specific animation clips.
- Run dependency audits and end-to-end tests before deployment.

## Safety
FitForge provides general fitness information, not diagnosis, treatment or rehabilitation. Users should stop when they feel pain, dizziness or unusual symptoms and seek qualified guidance for health concerns. The app does not infer health status from body measurements.
