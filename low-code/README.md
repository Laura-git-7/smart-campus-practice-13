# Smart Campus Room Availability Checker

Room availability checker for one fictional campus room, built in Bolt.new.
All data is fictional; there is no backend, database, login or permanent booking creation.

## Repository structure

- **Code-based solution:** the project in the repository root (`src/`, `package.json`, etc.)
- **Low-code solution:** the `low-code/` folder (export, screenshots, notes)
- **Screenshots:** the `screenshots/` folder
- **Report:** `docs/report.pdf`

## Setup

npm install

## Scripts

npm run dev        # start the dev server
npm run build      # production build
npm run preview    # preview the production build
npm test           # Vitest (vitest run)
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit -p tsconfig.app.json

## Rules (AC1–AC6)

AC1 start must be strictly after the current time (valid, forward interval
within 00:00–24:00); AC2 duration greater than zero and at most 120 minutes;
AC3 blocked room is unavailable; AC4 overlapping bookings are unavailable
(touching endpoints allowed); AC5 checks never change existing bookings;
AC6 invalid input gets an understandable reason.
See AGENTS.md for constraints and verification rules.

## Project layout

src/lib/availability.ts   pure availability and validation logic
src/lib/sampleRoom.ts     fictional room and bookings
src/lib/availability.test.ts  Vitest tests
src/App.tsx               UI
AGENTS.md                 instructions for coding agents

## Versions
- `baseline` (6a2dc48): frozen starting version for Practice #12/#13
- `practice-13` (a4d214b): version submitted for Practice #13
- `assignment-06`: final version for Assignment #06 (code review fixes)
