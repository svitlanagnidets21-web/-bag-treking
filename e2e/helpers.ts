import type { Page } from "@playwright/test";

export async function waitForTicketsLoaded(page: Page) {
  await page.getByRole("heading", { name: "Баг трекінг" }).waitFor();
  await page.locator(".animate-spin").waitFor({ state: "hidden" });
  await page.getByRole("heading", { name: "To Do" }).waitFor();
}

export async function waitForAssigneesLoaded(page: Page) {
  await page.waitForResponse(
    (response) =>
      response.url().includes("/api/assignees") && response.status() === 200
  );
}

export async function openApp(page: Page) {
  const ticketsLoaded = page.waitForResponse(
    (response) =>
      response.url().includes("/api/tickets") && response.status() === 200
  );

  await page.goto("/");
  await ticketsLoaded;
  await waitForTicketsLoaded(page);
}

export async function openCreateTicketModal(page: Page) {
  await page.getByRole("button", { name: "Новий тікет" }).click();
  await page.getByRole("heading", { name: "Створити тікет" }).waitFor();
}
