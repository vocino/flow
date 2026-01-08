# Flow

A minimalist Pomodoro-style focus web app with a cyberpunk-zen / stoic vibe: **calm discipline inside a noisy world**.

**MVP goal:** open a tab → hit Start → finish something.

---

## What it is (and what it isn’t)

### ✅ MVP features
- **Focus session** timer (default **25 min**)
- **Break** timer (default **5 min**)
- Session controls: **Done**, **+5**, **Break**, **Stop**
- **One current task** (a single text string attached to the active session)
- Lightweight end-of-session recap (“completed?”)

### 🚫 Explicit non-goals (for sanity)
- Full task manager (projects, tags, kanban)
- Calendar replacement
- Analytics-heavy “productivity surveillance”
- Social/Discord features in MVP

---

## UX: one-screen app

Flow is intentionally a **single-page** experience:
- Big timer
- Current task
- Minimal controls
- Small settings drawer

No dashboards. No charts. No “setup” ceremony.

---

## Product principles
- **Low friction beats features**: fewer knobs, more usage.
- **Default choices**: 25/5, minimal settings.
- **Respect attention**: avoid spammy UI and notification fatigue.
- **Local-first**: work great offline-ish; sync later only if needed.

---

## MVP interaction model

### Core loop
1. **Start Focus (25m)**
2. Optional: **Set task** (“What are you focusing on?”)
3. User finishes or taps **Done**
4. Flow offers **Break** (or **+5** / **Stop**)

### Controls (MVP)
- **Done** — end session, optionally mark task complete for recap
- **+5** — extend current focus by 5 minutes
- **Break** — start break early (or at end of focus)
- **Stop** — end without counting as completed
- **Set task** — set/update the current session task text

---

## Tech stack (recommended)
- TBD (simple, fast)
- **Cloudflare Pages** for hosting
- Optional: **Cloudflare Worker** for API endpoints later (sync, auth, integrations)

This keeps MVP lightweight and deployable fast.

---

## Data model (MVP)
Local-only storage (e.g., `localStorage`):

- `preferences`
  - `defaultFocusMinutes` (25)
  - `defaultBreakMinutes` (5)
  - `soundOn` (bool)
  - `notificationsOn` (bool)
- `activeSession`
  - `type` = `focus | break`
  - `startedAt` (timestamp)
  - `durationMin`
  - `task` (string | null)
- `history` (optional MVP / likely V1)
  - `date`
  - `minutesFocused`
  - `sessionsCompleted`

---

## Roadmap

### V0 (MVP)
- Timer + one current task
- Minimal settings
- Local persistence

### V1
- **Stats** (simple weekly minutes + streak)
- Optional browser notifications
- Polished session recap

### V2
- Cross-device sync (Cloudflare **D1/KV**)
- Accounts (only if it proves necessary)
- Optional Discord integration (see below)

---

## Discord note (future)
Discord bots **cannot change a user’s status** (e.g., force DND). They *can* change the bot’s own presence.  
Flow starts as a web app so “focus state” is controlled by the user and the browser, without ToS landmines.

Possible later integrations:
- Post a “Focus Sprint” message to a channel
- DM reminders via a bot
- Share session summaries

---

## Deploy (Cloudflare Pages)

### Option A: Connect Git repo (recommended)

### Option B: Wrangler deploy (if using Pages + Workers together)
(Details to be added once Worker endpoints exist.)

---

## Naming / vibe
**Flow** = focus as a ritual, not a grind.

Suggested one-liners (pick later):
- “Signal over noise.”
- “Calm in the chaos.”
- “One sprint at a time.”

---

## License
TBD
