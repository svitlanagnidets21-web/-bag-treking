# Баг трекінг

MVP баг-трекінгової системи у стилі Jira з канбан-дошкою, drag-and-drop, фільтрами та пошуком.

## Можливості

- Канбан-дошка з колонками **To Do**, **In Progress**, **Done**
- Створення, редагування та видалення тікетів
- Drag-and-drop переміщення між колонками
- Пріоритети: Низький, Середній, Високий, Критичний
- Призначення виконавця
- Фільтри за статусом, пріоритетом та виконавцем
- Пошук за заголовком і описом

## Технології

- Next.js 15 (App Router)
- SQLite + Prisma
- Tailwind CSS
- @dnd-kit (drag-and-drop)
- Zod (валідація)

## Встановлення

```bash
cd "Баг трекінг"
npm install
```

## Налаштування бази даних

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

## Запуск

```bash
npm run dev
```

Відкрийте [http://localhost:3000](http://localhost:3000) у браузері.

## Корисні команди

| Команда | Опис |
|---------|------|
| `npm run dev` | Запуск dev-сервера |
| `npm run build` | Збірка для продакшену |
| `npm run db:migrate` | Застосувати міграції |
| `npm run db:seed` | Заповнити тестовими даними |
| `npm run db:studio` | Відкрити Prisma Studio |

## API

| Метод | Endpoint | Опис |
|-------|----------|------|
| GET | `/api/tickets` | Список тікетів (фільтри: `status`, `priority`, `assignee`, `search`) |
| POST | `/api/tickets` | Створити тікет |
| PATCH | `/api/tickets/:id` | Оновити тікет |
| DELETE | `/api/tickets/:id` | Видалити тікет |
| GET | `/api/assignees` | Список унікальних виконавців |

## Публікація на GitHub

1. Створіть новий репозиторій на [github.com](https://github.com/new) (без README, `.gitignore` і ліцензії — вони вже є в проєкті).
2. Скопіюйте `.env.example` у `.env` і за потреби змініть налаштування:

```bash
cp .env.example .env
```

3. Підключіть віддалений репозиторій і відправте код:

```bash
git remote add origin https://github.com/ВАШ_ЛОГІН/НАЗВА_РЕПО.git
git push -u origin main
```

> **Примітка:** файли `.env`, `node_modules/`, `.next/` і база даних SQLite не потрапляють у git — їх потрібно створити локально після клонування (`npm install`, `cp .env.example .env`, `npm run db:migrate`, `npm run db:seed`).
# -bag-treking
