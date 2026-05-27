# AGENTS.md

## Test Commands
```bash
npm test                              # all tests
npm test -- tests/users.test.js       # single file
npm test -- tests/users.test.js -t "PATCH"  # single test by name
```

## Project Structure
- `src/index.js` — Express app entry
- `src/controllers/` — Request handlers (usersController.js, postsController.js)
- `src/routes/` — Route definitions
- `src/db.js` — In-memory store (mutates between tests)

## Known Issues (documented in code)
- BUG-1: `usersController.create()` — no validation for name/email
- BUG-2: `usersController.getById()` — returns null instead of 404
- BUG-3: `postsController.create()` — authorId not validated
- BUG-4: `postsController.getAll()` — leaks full author object

## Testing Notes
- In-memory db persists between tests; use different user IDs to avoid state leakage
- No lint or typecheck scripts configured

## Workflow
- Non-trivial changes (>1 file or >1 step): use SDLC workflow skill
- Trivial changes: implement directly with TDD
- Before claiming done: show `npm test` output
