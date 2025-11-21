# Prism Platform Plan (v2)

## Objectives
- Deliver replayable, interactive learning modules for game theory, cognitive biases, and classic experiments that build intuition (not rote recall).
- Ship a guest-first experience with optional auth, keeping data minimal and privacy-safe.
- Enable a repeatable content pipeline (schema, linting, tests) so modules can be authored and versioned reliably.
- Reflect on usage qualitatively; if the author uses the platform and enjoys it, that counts as success.

## Scope and Boundaries
- In scope: guest play, optional auth, dashboard shell, learn pages, module player with payoff visuals, review queue (flashcards/quizzes), ghost replays (single-player), lightweight analytics, authoring schema/validator, sample content pack, accessibility baseline.
- Out of scope (until later): multiplayer matchmaking, full educator suite, full i18n rollout, advanced adaptive difficulty, mobile offline mode, heavy AB testing, deep CMS.

## Audience & Tracks
- Segments: curious learners, students/hobbyists, educators; same content accessible to all (no age gating or levels).
- Tracks: Game Theory, Cognitive Biases/Fallacies, Classic Experiments, Mixed Reviews.

## Experience Flow (guest-first)
1) Landing → “Play as guest” primary, “Sign in” secondary → optional interest chips → jump into tracks (no quiz/leveling).
2) Dashboard → streak/badges, continue button, review queue, tracks list, recently played with ghost replay.
3) Learn page → short explainer + visual primer + mini interaction → link to interactive module.
4) Module player → scenario text + choices; payoff/visual pane; hints/rationales toggle; progress dots; optional timer.
5) Review → flashcards/quick quizzes linked to modules; confidence buttons; link back to source module.
6) Settings → accessibility (contrast, reduced motion), data controls (clear guest progress), account (optional).

## Feature Specs
- Landing: interest chips (optional), direct access to tracks/modules; no quiz/level gate.
- Dashboard: cards per track with progress bars; review queue list; recently played with “Replay ghost”; streak indicator.
- Learn Pages: concept list side nav, visual primer (static or simple slider), 1–2 mini interactions, link to module and review items.
- Tracks: filters for difficulty/duration; module cards with badges (completed, mastery, replay).
- Module Player: left column scenario + choices; right column payoff grid/visual; bottom rationale/hints; top progress dots/timer; “try optimal” button; parameter sliders for replayability.
- Review Queue: Leitner-like scheduling; flashcard/quiz UI; confidence buttons; next indicator; link to revisit module.
- Ghost Replays: record path, decisions, parameters, timestamps; allow replay and “compare to optimal”.
- Auth (optional): guest by default; optional email/magic-link later; sync progress to DB when signed in.
- Analytics: basic event set with schema (see Telemetry); local opt-out; minimal PII.
- Authoring: MDX + frontmatter JSON/YAML; preview in-app; validator CLI; versioning; content pack samples.
- Accessibility: keyboard-first, focus states, contrast ≥ WCAG AA, reduced-motion toggle respected, captions/transcripts planned.

-## Content Schema (v1 draft)
- Fields: `id`, `version`, `title`, `track`, `duration`, `summary`, `copyKey`, `media`, `states[]` (id, text, choices), `choices[]` (id, label, nextStateId, payoff, hint, timer?), `payoffs` (matrix/timeline), `hints[]`, `assessments[]` (prompt, options, correct, rationale), `reviewSeeds[]`, `parameters` (sliders/toggles), `ghostConfig` (what to record), `i18nKeys`.
- Validation rules: all states reachable; no dead ends unless terminal; payoffs keyed per player; assessments with single correct; parameters bounded; copy keys unique; version required.
- Example (truncated):
```yaml
id: prisoners-dilemma
version: 1
track: game-theory
summary: "Cooperate or defect with payoffs visualized."
states:
  - id: intro
    text: copy.intro
    choices:
      - id: cooperate
        label: copy.choice.cooperate
        nextStateId: outcome-coop
        payoff: { you: -1, other: -1 }
      - id: defect
        label: copy.choice.defect
        nextStateId: outcome-defect
        payoff: { you: 0, other: -3 }
assessments:
  - prompt: copy.quiz.one
    options:
      - label: copy.quiz.one.a
        correct: true
```

## Data Model (Postgres via Prisma)
- Tables: `users` (id, email, role), `guests` (anon_id), `sessions`, `tracks`, `modules`, `module_versions`, `progress` (user/guest, module_version_id, status, best_score, last_played), `replays` (path, params, outcome, duration), `reviews` (spaced items), `events` (analytics), `feature_flags`, `content_packs`. Consider `copy_strings` if extracting i18n later.
- Guest storage: localStorage with anon_id; sync to DB only if signing in.
- Ghost replay format: array of steps `{stateId, choiceId, params, timestamp, payoff}`; stored JSONB; derive “compare to optimal”.

## Telemetry & Analytics
- Core events (properties): `app_open`, `module_start`, `module_decision` (stateId, choiceId, params), `module_finish` (score, duration, replay_used), `replay_viewed`, `review_item_answered` (deck, confidence), `learn_interaction` (concept, control), `streak_increment`, `settings_changed`.
- Data handling: minimal PII; IP discarded; per-device anon_id for guests; opt-out toggle. Events to Postgres first; forward to external analytics later if desired.

## Testing & QA
- Unit: schema validators, payoff calculations, branching determinism, Leitner scheduling logic.
- Integration: module renderer with sample content; auth/guest flows; ghost replay record/replay.
- E2E/smoke: landing → onboarding → module → review; accessibility smoke (keyboard, focus trapping).
- Content lint: unreachable states, missing copy keys, assessment correctness, payoff matrix shape.
- Visual snapshots: key components (payoff grid, sliders) with deterministic fixtures; respect reduced-motion in tests.

## Accessibility & Localization Policy
- Accessibility: keyboard-only paths for all critical flows; focus order defined; aria labels for controls; contrast AA; reduced-motion toggle reduces transitions; captions/transcripts for any audio; tooltip alternatives for hover-only info.
- Localization: copy keys in schema; no concatenated strings; RTL-ready layout deferred.

## Architecture
- Frontend: Next.js App Router, TypeScript; state via Zustand/Jotai; Framer Motion (guarded by reduced-motion); Recharts for visuals; Zod for validation; Tailwind or CSS tokens; light/dark theming tokens later.
- Backend: Next API routes; Prisma for DB; simple feature flag table; rate limiting on mutation endpoints.
- Content pipeline: modules as MDX + YAML frontmatter; build-time validation; content pack loader; preview in dev.
- Infra: single app + Postgres; docker-compose for local/deploy; Nginx optional as reverse proxy; migrations via Prisma.

## Deployment & Ops
- Environments: dev (local), staging (optional), prod. Secrets via env vars. Prisma migrations gate deploy.
- Backups: scheduled Postgres dumps; retention policy defined. Rollback via previous migration + content version.
- Monitoring: basic health endpoint; error logging (server and client); minimal alerting on uptime/errors.

## Security & Privacy
- Data minimization: guest by default, no unnecessary PII; retention limits; clear data control in settings.
- Input validation and rate limits on API; CSRF via Next protections; auth tokens httpOnly.

## Risks & Mitigations
- Over-complex modules → cap decision depth per module; provide guided mode; authoring linting.
- Content quality drift → editorial checklist, schema validation, golden tests.
- Performance with visuals → precompute visuals; lazy-load heavy charts; reduced-motion fallbacks.
- Privacy → default guest, minimal logging, retention controls.

## Open Questions for Discussion
- Acceptable data retention defaults for guests?
- Do we need staging now or go straight to prod with feature flags?
- Which registry for auth (magic link vs password) and do we defer entirely?
- Do we need RTL/i18n Phase 1 or just keys and structure?
- Minimal acceptable palette/type choices (teal/orange/ink still okay?) and brand constraints?
