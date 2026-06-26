import { test, expect } from "./test";
import { resetDatabase } from "./db";
import { openApp, openCreateTicketModal } from "./helpers";

test.describe.configure({ mode: "serial" });

test.describe("Тікети", () => {
  test.beforeAll(() => {
    resetDatabase();
  });

  test.beforeEach(async ({ page }) => {
    await openApp(page);
  });

  test("створює новий тікет", async ({ page }) => {
    const title = `E2E тест ${Date.now()}`;

    await openCreateTicketModal(page);
    await page.getByLabel("Заголовок *").fill(title);
    await page.getByLabel("Опис").fill("Опис з Playwright тесту");
    await page.getByLabel("Виконавець").fill("Тестер");

    await page.getByRole("button", { name: "Створити" }).click();

    await expect(page.getByText(title)).toBeVisible();
    await expect(
      page.getByText("Тестер", { exact: true }).first()
    ).toBeVisible();
  });

  test("не дозволяє створити тікет без заголовка", async ({ page }) => {
    await openCreateTicketModal(page);
    await page.getByRole("button", { name: "Створити" }).click();

    await expect(page.getByText("Заголовок обов'язковий")).toBeVisible();
  });

  test("відкриває деталі тікета і зберігає зміни", async ({ page }) => {
    const title = `На редагування ${Date.now()}`;
    const updatedTitle = `Оновлено ${Date.now()}`;

    await openCreateTicketModal(page);
    await page.getByLabel("Заголовок *").fill(title);
    await page.getByRole("button", { name: "Створити" }).click();
    await expect(page.getByText(title)).toBeVisible();

    await page.getByText(title).click();

    await expect(
      page.getByRole("heading", { name: "Редагувати тікет" })
    ).toBeVisible();

    await page.getByLabel("Заголовок", { exact: true }).fill(updatedTitle);
    await page.getByRole("button", { name: "Зберегти" }).click();

    await expect(page.getByText(updatedTitle)).toBeVisible();
    await expect(page.getByText(title)).not.toBeVisible();
  });

  test("видаляє тікет", async ({ page }) => {
    const title = `На видалення ${Date.now()}`;

    await openCreateTicketModal(page);
    await page.getByLabel("Заголовок *").fill(title);
    await page.getByRole("button", { name: "Створити" }).click();
    await expect(page.getByText(title)).toBeVisible();

    await page.getByText(title).click();
    page.once("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: "Видалити" }).click();

    await expect(page.getByText(title)).not.toBeVisible();
  });
});
