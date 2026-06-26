---
name: playwright-e2e
description: >-
  Пише та запускає Playwright e2e-тести для баг-трекінгу. Використовуй, коли
  користувач питає про test:e2e, додавання автотестів, падіння e2e або селектори
  в інтерфейсі українською.
---

# Playwright E2E

## Команди

| Команда | Опис |
|---------|------|
| `npm run test:e2e:install` | Встановити Chromium (перший раз) |
| `npm run test:e2e` | Запустити всі тести headless |
| `npm run test:e2e:ui` | UI-режим Playwright |
| `npm run test:e2e:headed` | З видимим браузером |
| `npm run test:e2e:report` | Відкрити HTML-звіт |

## Конфігурація

- Тести: папка `e2e/`
- `playwright.config.ts`: порт **3001** (не 3000), окрема БД `file:./test.db`
- `globalSetup` скидає тестову БД перед прогоном
- `workers: 1`, `fullyParallel: false` — тести серійні через спільну БД

## Існуючі файли

| Файл | Що тестує |
|------|-----------|
| `e2e/home.spec.ts` | Заголовок, колонки, seed-тікети, панель фільтрів |
| `e2e/tickets.spec.ts` | Створення, валідація заголовка, редагування, видалення |
| `e2e/filters.spec.ts` | Пошук, фільтр виконавця, скидання фільтрів |
| `e2e/helpers.ts` | `openApp`, `openCreateTicketModal`, `waitForTicketsLoaded` |
| `e2e/db.ts` | `resetDatabase()` |
| `e2e/test.ts` | реекспорт `test` / `expect` |

## Хелпери — використовуй у нових тестах

```typescript
import { test, expect } from "./test";
import { resetDatabase } from "./db";
import { openApp, openCreateTicketModal } from "./helpers";

test.describe.configure({ mode: "serial" });

test.beforeAll(() => resetDatabase());
test.beforeEach(async ({ page }) => {
  await openApp(page);
});
```

`openApp` чекає `GET /api/tickets` (200) і зникнення спінера.

## Селектори UI (українською)

| Елемент | Селектор |
|---------|----------|
| Заголовок сторінки | `getByRole("heading", { name: "Баг трекінг" })` |
| Колонки | `getByRole("heading", { name: "To Do" })` тощо |
| Новий тікет | `getByRole("button", { name: "Новий тікет" })` |
| Модалка створення | `getByRole("heading", { name: "Створити тікет" })` |
| Заголовок (форма) | `getByLabel("Заголовок *")` |
| Опис | `getByLabel("Опис")` |
| Виконавець | `getByLabel("Виконавець")` |
| Створити | `getByRole("button", { name: "Створити" })` |
| Помилка заголовка | `getByText("Заголовок обов'язковий")` |
| Редагування | `getByRole("heading", { name: "Редагувати тікет" })` |
| Зберегти / Видалити | `getByRole("button", { name: "Зберегти" })` / `Видалити` |
| Пошук | `getByPlaceholder("Пошук за заголовком або описом...")` |
| Скинути фільтри | `getByRole("button", { name: "Скинути фільтри" })` |
| Виконавець (combobox) | `getByRole("combobox").filter({ hasText: "Усі виконавці" })` |

## Правила написання тестів

1. Унікальні заголовки: `` `E2E тест ${Date.now()}` ``
2. Видалення: `page.once("dialog", (d) => d.accept())` перед кліком «Видалити»
3. Для фільтра виконавця: `waitForAssigneesLoaded(page)` до взаємодії
4. Не покладайся на dev-сервер :3000 — e2e піднімає :3001 сам
5. Детальні приклади — [examples.md](examples.md)

## Додавання нового тесту

1. Створи `e2e/назва.spec.ts` або доповни існуючий describe
2. `beforeAll` → `resetDatabase()`, `beforeEach` → `openApp`
3. Перевіряй через `expect`, не `waitForTimeout`
4. Запусти: `npm run test:e2e -- e2e/назва.spec.ts`
