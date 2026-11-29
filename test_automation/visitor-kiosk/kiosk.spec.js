// --------------------------------
// Visitor Management System
// Version 0.1.4
// File: kiosk.spec.js
// Copyright: BigJ @2026
// --------------------------------

import { expect, test } from "@playwright/test";

const api = "http://localhost:8000";

test.beforeEach(async ({ page }) => {
    await page.route(`${api}/hosts`, (route) => route.fulfill({
        contentType: "application/json",
        body: JSON.stringify([
            [7, "E007", "Matti", "Rautio", "matti@example.test", true],
        ]),
    }));
    await page.route(`${api}/nda/active**`, (route) => route.fulfill({
        contentType: "application/json",
        body: JSON.stringify({
            id: "3",
            version: "1.0",
            language_code: "fi",
            title: "Salassapitosopimus",
            content: "Kaikki näkemäsi on luottamuksellista.",
        }),
    }));
});

test("visitor completes registration only after accepting the NDA and signing", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Tervetuloa" })).toBeVisible();
    await page.getByRole("button", { name: "English" }).click();
    await expect(page.getByRole("heading", { name: "Welcome" })).toBeVisible();
    await page.getByRole("button", { name: "Suomi" }).click();
    await page.getByRole("button", { name: "Aloita" }).click();

    await page.getByLabel("Nimi").fill("Aino Esimerkki");
    await page.getByLabel("Yritys").fill("Esimerkki Oy");
    await page.getByLabel("Sähköposti").fill("aino@example.test");
    await page.getByLabel("Tapaat").selectOption("7");
    await page.getByRole("button", { name: "Jatka" }).click();

    await expect(page.getByRole("heading", {
        level: 1,
        name: "Salassapitosopimus",
    })).toBeVisible();
    const ndaContinue = page.getByRole("button", { name: "Jatka" });
    await expect(ndaContinue).toBeDisabled();
    await page.getByRole("checkbox", { name: "Olen lukenut ja hyväksyn ehdot" }).check();
    await ndaContinue.click();

    const signButton = page.getByRole("button", { name: "Hyväksy ja allekirjoita" });
    await signButton.click();
    await expect(page.getByRole("alert")).toHaveText("Lisää allekirjoitus ennen jatkamista.");

    const canvas = page.locator("canvas");
    const bounds = await canvas.boundingBox();
    if (!bounds) {
        throw new Error("Signature canvas is not visible.");
    }
    await page.mouse.move(bounds.x + 30, bounds.y + 60);
    await page.mouse.down();
    await page.mouse.move(bounds.x + 180, bounds.y + 95, { steps: 8 });
    await page.mouse.up();
    await signButton.click();

    await expect(page.getByRole("heading", { name: "Kiitos, olet valmis" })).toBeVisible();
    await expect(page.getByText("Aino Esimerkki", { exact: true })).toBeVisible();
    await expect(page.getByText("Matti Rautio on valittu tapaamisyhteyshenkilöksi.")).toBeVisible();

    const registration = await page.evaluate(() => JSON.parse(
        sessionStorage.getItem("visitor-registration"),
    ));
    expect(registration.signature).toMatch(/^data:image\/png;base64,/);
    expect(registration.signedAt).toBeTruthy();

    await page.getByRole("button", { name: "Aloita uusi rekisteröinti" }).click();
    await expect(page.getByRole("heading", { name: "Tervetuloa" })).toBeVisible();
});

test("host API failure is shown and prevents continuing", async ({ page }) => {
    await page.route(`${api}/hosts`, (route) => route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({ detail: "Host service unavailable" }),
    }));

    await page.goto("/");
    await page.getByRole("button", { name: "Aloita" }).click();
    await expect(page.getByRole("alert")).toContainText("Yhteyshenkilöitä ei voitu ladata");
    await expect(page.getByRole("button", { name: "Jatka" })).toBeDisabled();
});

test("direct access to signing redirects to visitor details", async ({ page }) => {
    await page.goto("/signature");
    await expect(page).toHaveURL(/\/visitor$/);
    await expect(page.getByRole("heading", { name: "Kerro, kuka olet" })).toBeVisible();
});
