---
name: api-tickets
description: >-
  Описує REST API тікетів і виконавців баг-трекінгу: ендпоінти, фільтри,
  валідація, коди відповідей. Використовуй при тестуванні API, зміні route.ts,
  питаннях про статуси/пріоритети або помилки 400/404/500.
---

# API тікетів

Повна документація: `docs/API/README.md`, `docs/API/tickets.md`, `docs/API/tickets-id.md`, `docs/API/assignees.md`.

Код: `src/app/api/tickets/route.ts`, `src/app/api/tickets/[id]/route.ts`, `src/app/api/assignees/route.ts`.
Валідація: `src/lib/validations.ts`. Клієнт: `src/hooks/useTickets.ts`.

## Ендпоінти

| Метод | Шлях | Дія |
|-------|------|-----|
| GET | `/api/tickets` | Список (з фільтрами) |
| POST | `/api/tickets` | Створити |
| PATCH | `/api/tickets/:id` | Оновити |
| DELETE | `/api/tickets/:id` | Видалити |
| GET | `/api/assignees` | Унікальні виконавці |

Базова URL dev: `http://localhost:3000`

## GET /api/tickets — query-параметри

| Параметр | Опис | Приклад |
|----------|------|---------|
| `status` | Фільтр статусів (через кому) | `TODO`, `TODO,IN_PROGRESS` |
| `priority` | Фільтр пріоритетів | `HIGH,CRITICAL` |
| `assignee` | Точне ім'я виконавця | `Олена` |
| `search` | Підрядок у title або description | `темну` |

Приклад: `/api/tickets?status=TODO&assignee=Олена&search=логін`

## Поля тікета

| Поле | Тип | Примітка |
|------|-----|----------|
| `id` | string (cuid) | Автогенерація |
| `title` | string | Обов'язковий при створенні |
| `description` | string \| null | Опційно |
| `status` | `TODO` \| `IN_PROGRESS` \| `DONE` | За замовч. `TODO` |
| `priority` | `LOW` \| `MEDIUM` \| `HIGH` \| `CRITICAL` | За замовч. `MEDIUM` |
| `assignee` | string \| null | Опційно |
| `createdAt`, `updatedAt` | ISO datetime | Автоматично |

### Відображення на UI

| API | UI |
|-----|-----|
| `TODO` | To Do |
| `IN_PROGRESS` | In Progress |
| `DONE` | Done |
| `LOW` | Низький |
| `MEDIUM` | Середній |
| `HIGH` | Високий |
| `CRITICAL` | Критичний |

## Валідація (Zod)

**Створення** (`createTicketSchema`):
- `title`: min 1 («Заголовок обов'язковий»), max 200
- `description`: max 5000, optional/nullable
- `priority`: enum, optional
- `assignee`: max 100, optional/nullable

**Оновлення** (`updateTicketSchema`): ті самі поля + `status`, усі optional.

## Коди відповідей

| Код | Коли |
|-----|------|
| 200 | GET, PATCH, DELETE успішно |
| 201 | POST — тікет створено |
| 400 | Невалідні дані (Zod) |
| 404 | Тікет з `:id` не існує |
| 500 | Помилка сервера / БД |

## Зв'язок UI → API

| Дія на сайті | Запит |
|--------------|-------|
| Завантаження / фільтр / пошук | GET `/api/tickets?...` |
| Створити | POST `/api/tickets` |
| Редагувати / DnD | PATCH `/api/tickets/:id` |
| Видалити | DELETE `/api/tickets/:id` |
| Список у фільтрі виконавців | GET `/api/assignees` |

## Тестування API вручну (curl)

```bash
# Список
curl http://localhost:3000/api/tickets

# Створити
curl -X POST http://localhost:3000/api/tickets \
  -H "Content-Type: application/json" \
  -d '{"title":"Тест API","priority":"HIGH"}'

# Порожній заголовок → 400
curl -X POST http://localhost:3000/api/tickets \
  -H "Content-Type: application/json" \
  -d '{"title":""}'
```
