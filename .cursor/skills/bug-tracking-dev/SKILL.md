---
name: bug-tracking-dev
description: >-
  Навігує по кодовій базі баг-трекінгу: де шукати канбан, API, фільтри,
  валідацію. Використовуй при зміні функціоналу, рефакторингу або питаннях
  «де лежить код для X».
---

# Розробка в баг-трекінгу

Стек: Next.js 15 App Router, SQLite + Prisma, Tailwind, @dnd-kit, Zod, TypeScript.

## Карта коду

| Функція | Файли |
|---------|-------|
| Головна сторінка | `src/app/page.tsx` |
| Канбан, DnD | `src/components/kanban/KanbanBoard.tsx`, `KanbanColumn.tsx`, `TicketCard.tsx` |
| Створити тікет | `src/components/tickets/CreateTicketModal.tsx` |
| Редагувати / видалити | `src/components/tickets/TicketDetailModal.tsx` |
| Фільтри, пошук | `src/components/filters/FilterBar.tsx`, `SearchInput.tsx` |
| Запити до API | `src/hooks/useTickets.ts` |
| API routes | `src/app/api/tickets/route.ts`, `[id]/route.ts`, `assignees/route.ts` |
| Валідація | `src/lib/validations.ts` |
| Типи | `src/lib/types.ts` |
| Prisma клієнт | `src/lib/prisma.ts` |
| Схема БД | `prisma/schema.prisma` |
| UI-примітиви | `src/components/ui/` — не змінюй без потреби |

## Потік даних

```
page.tsx → useTickets → fetch /api/tickets
KanbanBoard → PATCH при DnD
Modals → POST / PATCH / DELETE
FilterBar → GET з query params
```

## Конвенції

1. **Мінімальний diff** — не чіпай `ui/` і непов'язані файли
2. **Валідація** — Zod у `validations.ts`, використовуй у route handlers
3. **Статуси/пріоритети** — enum у Prisma і Zod, labels у UI українською
4. **Помилки API** — 400 (Zod), 404 (not found), 500 (catch)
5. **Документація** — при зміні API оновлюй `docs/API/`

## Додати нове поле в тікет

1. `prisma/schema.prisma` → `npx prisma migrate dev`
2. `src/lib/types.ts`
3. `src/lib/validations.ts`
4. API routes + `useTickets.ts`
5. Модалки + `TicketCard.tsx` за потреби
6. `prisma/seed.ts`, e2e-тести, `docs/API/`

## E2E після змін UI

Якщо змінились тексти кнопок/labels — онови `e2e/*.spec.ts` і `e2e/helpers.ts`.
Див. skill `playwright-e2e`.

## Документація

- `docs/Структура.md` — карта для новачків
- `docs/API/` — контракт API
- `docs/правила.md` — як працювати з ШІ (для QA)
