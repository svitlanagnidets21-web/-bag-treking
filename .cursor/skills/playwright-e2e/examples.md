# Приклади Playwright-тестів

## Мінімальний тест сторінки

```typescript
import { test, expect } from "./test";
import { resetDatabase } from "./db";
import { openApp } from "./helpers";

test.describe.configure({ mode: "serial" });

test.beforeAll(() => resetDatabase());

test("відкриває головну", async ({ page }) => {
  await openApp(page);
  await expect(page.getByRole("heading", { name: "Баг трекінг" })).toBeVisible();
});
```

## Створення тікета

```typescript
const title = `E2E тест ${Date.now()}`;
await openCreateTicketModal(page);
await page.getByLabel("Заголовок *").fill(title);
await page.getByRole("button", { name: "Створити" }).click();
await expect(page.getByText(title)).toBeVisible();
```

## Негативний тест (порожній заголовок)

```typescript
await openCreateTicketModal(page);
await page.getByRole("button", { name: "Створити" }).click();
await expect(page.getByText("Заголовок обов'язковий")).toBeVisible();
```

## Видалення з confirm-діалогом

```typescript
await page.getByText(title).click();
page.once("dialog", (dialog) => dialog.accept());
await page.getByRole("button", { name: "Видалити" }).click();
await expect(page.getByText(title)).not.toBeVisible();
```

## Фільтр виконавця

```typescript
import { waitForAssigneesLoaded } from "./helpers";

const assigneesLoaded = waitForAssigneesLoaded(page);
await openApp(page);
await assigneesLoaded;

await page.getByRole("combobox").filter({ hasText: "Усі виконавці" }).click();
await page.getByRole("option", { name: "Олена", exact: true }).click();
await expect(page.getByText("Кнопка входу не працює на мобільних")).toBeVisible();
```
