// --------------------------------
// Visitor Management System
// Version 0.1.6
// File: kiosk.spec.js
// Copyright: BigJ @2026
// --------------------------------

import { expect, test } from "@playwright/test";

const api = "http://localhost:8000";
const hostId = "00000000-0000-0000-0000-000000000001";
const ndaDocumentId = "00000000-0000-0000-0000-000000000002";

async function fulfillCheckIn(route, status = 201, response = {
    visitor_id: "visitor-1",
    visit_id: "visit-1",
}) {
    const request = route.request();
    const origin = request.headers().origin;
    const headers = {
        "access-control-allow-origin": origin || "*",
        "access-control-allow-methods": "POST, OPTIONS",
        "access-control-allow-headers": "content-type",
    };

    if (request.method() === "OPTIONS") {
        await route.fulfill({ status: 204, headers });
        return;
    }

    await route.fulfill({
        status,
        headers,
        contentType: "application/json",
        body: JSON.stringify(response),
    });
}

test.beforeEach(async ({ page }) => {
    await page.route(`${api}/hosts`, (route) => route.fulfill({
        contentType: "application/json",
        body: JSON.stringify([
            [hostId, "E007", "Matti", "Rautio", "matti@example.test", true],
        ]),
    }));
    await page.route(`${api}/nda/active**`, (route) => route.fulfill({
        contentType: "application/json",
        body: JSON.stringify({
            id: ndaDocumentId,
            version: "1.0",
            language_code: "fi",
            title: "Salassapitosopimus",
            content: "Kaikki näkemäsi on luottamuksellista.",
        }),
    }));
    await page.route(`${api}/visits/check-in`, (route) => fulfillCheckIn(route));
});

test("visitor completes registration only after accepting the NDA and signing", async ({ page }) => {
    let submittedRegistration;
    await page.route(`${api}/visits/check-in`, async (route) => {
        if (route.request().method() === "OPTIONS") {
            await fulfillCheckIn(route);
            return;
        }
        submittedRegistration = route.request().postDataJSON();
        await fulfillCheckIn(route);
    });

    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Tervetuloa" })).toBeVisible();
    await page.getByRole("button", { name: "English" }).click();
    await expect(page.getByRole("heading", { name: "Welcome" })).toBeVisible();
    await page.getByRole("button", { name: "Suomi" }).click();
    await page.getByRole("button", { name: "Aloita" }).click();

    await page.getByLabel("Nimi").fill("Äino Örn");
    await page.getByLabel("Yritys").fill("Esimerkki Oy");
    await page.getByLabel("Sähköposti").fill("aino@example.test");
    await page.getByLabel("Tapaat").selectOption(hostId);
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
    await expect(page.getByText("Äino Örn", { exact: true })).toBeVisible();
    await expect(page.getByText("Matti Rautio on valittu tapaamisyhteyshenkilöksi.")).toBeVisible();

    const registration = await page.evaluate(() => JSON.parse(
        sessionStorage.getItem("visitor-registration"),
    ));
    expect(registration.signature).toBe(true);
    expect(registration.signedAt).toBeTruthy();
    expect(registration.visitorId).toBe("visitor-1");
    expect(registration.visitId).toBe("visit-1");
    expect(submittedRegistration.signature_data).toMatch(/^data:image\/png;base64,/);
    expect(submittedRegistration.first_name).toBe("Äino");
    expect(submittedRegistration.last_name).toBe("Örn");
    expect(submittedRegistration.company).toBe("Esimerkki Oy");
    expect(submittedRegistration.host_id).toBe(hostId);
    expect(submittedRegistration.nda_document_id).toBe(ndaDocumentId);

    await page.getByRole("button", { name: "Aloita uusi rekisteröinti" }).click();
    await expect(page.getByRole("heading", { name: "Tervetuloa" })).toBeVisible();
});

test("registration stays on the signature page when the backend cannot save it", async ({ page }) => {
    await page.route(`${api}/visits/check-in`, (route) => fulfillCheckIn(
        route,
        503,
        { detail: "Database unavailable" },
    ));

    await page.goto("/");
    await page.getByRole("button", { name: "Aloita" }).click();
    await page.getByLabel("Nimi").fill("Äino Örn");
    await page.getByLabel("Yritys").fill("Esimerkki Oy");
    await page.getByLabel("Sähköposti").fill("aino@example.test");
    await page.getByLabel("Tapaat").selectOption(hostId);
    await page.getByRole("button", { name: "Jatka" }).click();
    await page.getByRole("checkbox", { name: "Olen lukenut ja hyväksyn ehdot" }).check();
    await page.getByRole("button", { name: "Jatka" }).click();

    const canvas = page.locator("canvas");
    const bounds = await canvas.boundingBox();
    if (!bounds) throw new Error("Signature canvas is not visible.");
    await page.mouse.move(bounds.x + 30, bounds.y + 60);
    await page.mouse.down();
    await page.mouse.move(bounds.x + 180, bounds.y + 95, { steps: 8 });
    await page.mouse.up();
    await page.getByRole("button", { name: "Hyväksy ja allekirjoita" }).click();

    await expect(page.getByRole("alert")).toHaveText(
        "Ilmoittautumista ei voitu tallentaa. Tarkista yhteys ja yritä uudelleen.",
    );
    await expect(page).toHaveURL(/\/signature$/);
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