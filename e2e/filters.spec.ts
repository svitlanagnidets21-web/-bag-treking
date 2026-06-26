import { test, expect } from "./test";
import { resetDatabase } from "./db";
import { openApp, waitForAssigneesLoaded } from "./helpers";

test.describe.configure({ mode: "serial" });

test.describe("Фільтри та пошук", () => {
  test.beforeAll(() => {
    resetDatabase();
  });

  test.beforeEach(async ({ page }) => {
    const assigneesLoaded = waitForAssigneesLoaded(page);
    await openApp(page);
    await assigneesLoaded;
  });

  test("фільтрує тікети за пошуком", async ({ page }) => {
    const search = page.getByPlaceholder("Пошук за заголовком або описом...");
    await search.fill("темну тему");

    await expect(page.getByText("Додати темну тему")).toBeVisible();
    await expect(
      page.getByText("Кнопка входу не працює на мобільних")
    ).not.toBeVisible();
  });

  test("фільтрує за виконавцем", async ({ page }) => {
    await page
      .getByRole("combobox")
      .filter({ hasText: "Усі виконавці" })
      .click();
    await page.getByRole("option", { name: "Олена", exact: true }).click();

    await expect(
      page.getByText("Кнопка входу не працює на мобільних")
    ).toBeVisible();
    await expect(page.getByText("Виправити орфографію в футері")).toBeVisible();
    await expect(
      page.getByText("Неправильне відображення дати")
    ).not.toBeVisible();
  });

  test("скидає активні фільтри", async ({ page }) => {
    await page.getByPlaceholder("Пошук за заголовком або описом...").fill("темну");
    await expect(page.getByText("Додати темну тему")).toBeVisible();

    await page.getByRole("button", { name: "Скинути фільтри" }).click();

    await expect(
      page.getByText("Кнопка входу не працює на мобільних")
    ).toBeVisible();
    await expect(page.getByText("Додати темну тему")).toBeVisible();
  });
});
