---
name: project-setup
description: >-
  Запускає та налаштовує локальне середовище баг-трекінгу: npm install,
  Prisma migrate/seed, dev-сервер, типові помилки. Використовуй, коли користувач
  питає як запустити проєкт, немає тікетів, помилка БД або перше встановлення.
---

# Налаштування проєкту

## Перший запуск

```bash
cd "Баг трекінг"
npm install
cp .env.example .env
npm run db:migrate
npm run db:seed
npm run dev
```

Відкрити: **http://localhost:3000**

## Корисні команди

| Команда | Опис |
|---------|------|
| `npm run dev` | Dev-сервер (порт 3000) |
| `npm run build` | Продакшен-збірка |
| `npm run db:migrate` | Міграції Prisma |
| `npm run db:seed` | Тестові тікети в БД |
| `npm run db:studio` | GUI для перегляду БД |
| `npm run lint` | ESLint |

## База даних

- SQLite, шлях у `.env` → `DATABASE_URL` (зазвичай `file:./dev.db`)
- Схема: `prisma/schema.prisma`
- Seed: `prisma/seed.ts` — 5 тікетів + виконавці
- E2E використовує **окрему** БД `file:./test.db` на порту 3001

## Типові проблеми

### Порожня дошка / немає тікетів
```bash
npm run db:seed
```

### Помилка Prisma / «table does not exist»
```bash
npm run db:migrate
```

### Немає `.env`
```bash
cp .env.example .env
```

### Порт 3000 зайнятий
Зупини інший процес або: `npx next dev --port 3002`

### E2E не стартує
```bash
npm run test:e2e:install
npm run test:e2e
```
E2E сам піднімає сервер на **3001** — не плутати з `npm run dev`.

## Структура (коротко)

| Що | Де |
|----|-----|
| Головна сторінка | `src/app/page.tsx` |
| API | `src/app/api/` |
| UI компоненти | `src/components/` |
| Документація | `docs/` |
| E2E тести | `e2e/` |

Детальна карта — `docs/Структура.md`, skill `bug-tracking-qa` для тестування.

## Git / публікація

Не комітити: `.env`, `node_modules/`, `.next/`, `*.db`, `playwright-report/`, `test-results/`.

Після клонування: `npm install` → `cp .env.example .env` → `db:migrate` → `db:seed`.
