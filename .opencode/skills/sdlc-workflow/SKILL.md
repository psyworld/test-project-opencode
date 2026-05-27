---
name: sdlc-workflow
description: Use for feature development with spec/plan/implement/review phases. Keywords: "требования", "реализуй", "сделай", "new feature", "add functionality", "implement", "с нуля", "спринт", "task"
---

# SDLC Workflow

**Each phase produces a file. Each phase requires approval. TDD mandatory.**

## Scope Rule
- **Trivial** (≤1 file, ≤1 step): implement immediately, no spec/plan
- **Non-trivial** (>1 file or >1 step): full workflow

## Phases

### Phase 1: Spec
**Output:** `.opencode/SPEC.md`
```
# Spec: [Feature Name]
## Status: PENDING_APPROVAL

## Requirements
- [ ] ...

## Acceptance Criteria
- [ ] ...

## Edge Cases
- ...

## Complexity: Low/Medium/High
```
Ask: `✅ SPEC written. Approve? (yes/feedback/no)`

---

### Phase 2: Plan
**Output:** `.opencode/PLAN.md`
```
# Plan: [Feature Name]
## Status: PENDING_APPROVAL

## Changes
### New Files
- [path]: [description]

### Modified Files
- [path]: [description]

### Deleted Files
- [path]: [reason]

## Implementation Order
1. ...

## Complexity: Low/Medium/High
## Estimated Effort: X hours
```
Ask: `✅ PLAN written. Approve? (yes/feedback/no)`

---

### Phase 3: Implement (TDD)
**Output:** Test first, then implementation

**RED phase (must be visible):**
```
$ npm test
FAIL src/__tests__/feature.test.js

Expected: X
Received: undefined
```

**GREEN phase:**
```
$ npm test
PASS src/__tests__/feature.test.js
```

**REFACTOR if needed**

Ask: `✅ Implementation complete. Proceed to review?`

---

### Phase 4: Review
**Output:** `.opencode/REVIEW.md`
```
# Review: [Feature Name]
## Status: PENDING_APPROVAL

## Findings

### Critical
- [file:line]: [issue] → [fix]

### High
...

## Test Results
```
[actual test output]
```

## Security Checklist
- [ ] ...
```
Ask: `✅ Review complete. Approve fixes? (yes/apply manually)`

---

## Completion Rule
**NO OUTPUT = NO DONE**

Before saying "готово", MUST show:
```
$ npm test
[PASS/FAIL with actual output]

$ npm run lint
[PASS/FAIL with actual output]
```

## Session Idle Check
The `sdlc-idle-plugin` will prompt for artifacts if none exist at session end.

## Critical Rules
- TDD: red phase must appear in output
- Each phase: file + approval
- Show real tool output, not descriptions
- Trivial = skip spec/plan
