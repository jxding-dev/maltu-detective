# AGENTS.md

This file gives coding agents the minimum project context needed to work safely and consistently.

## Project Snapshot

- Project name: `말투탐정`
- Product type: static web app
- Main goal: Let users analyze short KakaoTalk-style messages with funny rule-based results and save a vertical result card.
- Primary users: Korean SNS users who enjoy chat-tone memes, dating/friendship jokes, and lightweight shareable web apps.
- Current stage: MVP prototype

## Tech Stack

- Frontend: Vanilla HTML, CSS, JavaScript
- Styling: plain CSS
- Backend: none
- Database: none
- Auth: none
- Payments: none
- Deployment: can be hosted on GitHub Pages, Netlify, Vercel static hosting, or opened locally

## Setup Commands

No install step is required.

Open `index.html` in a browser.

Optional local server:

```bash
python -m http.server 5173
```

## Repository Map

```txt
/
├─ index.html
├─ src/
│  ├─ app.js          # App flow, rendering, canvas export
│  ├─ rules.js        # Rule-based tone analysis data
│  └─ styles.css      # Full UI styling
├─ docs/
│  └─ maltu-detective-design.md
├─ AGENTS.md
├─ PROJECT.md
└─ README.md
```

## Working Rules

- Keep the MVP static and dependency-free unless the user asks for a framework.
- Preserve the main flow: input -> relationship -> analyze -> result -> save image.
- Do not add AI API calls in the default flow.
- Keep analysis copy playful, Korean, and shareable.
- Prefer improving rules and UI polish over adding heavy product features.
- Do not add login, payment, dashboards, or server storage unless requested.

## UI Standards

- Mobile-first layout from 360px width.
- The first screen should be the actual usable app, not a marketing landing page.
- The result card should feel worth saving as a 9:16 social image.
- Keep buttons large, readable, and obvious.
- Do not use decorative clutter that weakens the input/result flow.
- Avoid generic AI-gradient aesthetics.
- Make Korean text fit inside cards and buttons without overlap.

## Code Style

- Use clear plain JavaScript.
- Keep rules in `src/rules.js`.
- Keep DOM flow and export logic in `src/app.js`.
- Keep all visual styling in `src/styles.css`.
- Avoid dead code and temporary console logs.

## Verification

Before finishing meaningful UI or behavior changes:

- Open `index.html` or serve locally.
- Check the default `아 그래? + 썸` result.
- Check at least one fallback phrase.
- Check mobile width around 360px.
- Test `결과 이미지 저장`.

## Git Rules

- Do not commit unless the user explicitly asks.
- Do not rewrite git history.
- Keep diffs focused on the requested app.

## Final Response Format

When done, respond with:

1. What changed
2. Files changed
3. Checks run
4. Any remaining risks or TODOs

Keep the response concise and practical.

