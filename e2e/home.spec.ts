import { test, expect } from "./test";
import { resetDatabase } from "./db";
import { openApp } from "./helpers";

test.describe.configure({ mode: "serial" });

test.describe("Головна сторінка", () => {
  test.beforeAll(() => {
    resetDatabase();
  });

  test.beforeEach(async ({ page }) => {
    await openApp(page);
  });

  test("відображає заголовок і канбан-колонки", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "Баг трекінг", level: 1 })
    ).toBeVisible();
    await expect(
      page.getByText("Канбан-дошка для відстеження багів")
    ).toBeVisible();

    await expect(page.getByRole("heading", { name: "To Do" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "In Progress" })
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Done" })).toBeVisible();
  });

  test("показує тікети з seed-даних", async ({ page }) => {
    await expect(
      page.getByText("Кнопка входу не працює на мобільних")
    ).toBeVisible();
    await expect(page.getByText("Неправильне відображення дати")).toBeVisible();
    await expect(page.getByText("Виправити орфографію в футері")).toBeVisible();
  });

  test("має панель фільтрів і пошуку", async ({ page }) => {
    await expect(
      page.getByPlaceholder("Пошук за заголовком або описом...")
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Новий тікет" })).toBeVisible();
  });
});
