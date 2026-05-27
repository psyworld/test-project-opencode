# Plan: PATCH /api/users/:id
## Status: PENDING_APPROVAL

## Changes
### Modified Files
- `src/controllers/usersController.js`: добавить функцию `patch`
- `src/routes/users.js`: добавить роут `router.patch('/:id', controller.patch)`
- `tests/users.test.js`: добавить тесты для PATCH

### Deleted Files
- (нет)

### New Files
- (нет)

## Implementation Order
1. Добавить тесты в `tests/users.test.js` (RED phase)
2. Реализовать `patch()` в `usersController.js`
3. Добавить роут в `users.js`
4. Запустить тесты (GREEN phase)

## Complexity: Low
## Estimated Effort: 15 min
