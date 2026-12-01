# Smart Campus Room Availability Checker

React + Vite + TypeScript app that checks whether a campus room is free for a requested time slot.
Fictional data only (one sample room, fictional bookings). Built in Bolt.new.

## Acceptance criteria
- AC1: start time is in the future
- AC2: duration is > 0 and <= 120 minutes
- AC3: overlapping bookings are unavailable
- AC4: blocked room is unavailable
- AC5: result is clear; bookings remain unchanged
- AC6: invalid inputs show understandable feedback

## Setup
```
npm install
npm run dev
```

## Tests
```
npm test            # vitest run
npm run typecheck
```

## Team workflow
Issue -> branch -> commit -> pull request -> reviewer -> test result.
Direct pushes to `main` are not allowed; every change needs one human approval and passing tests.
