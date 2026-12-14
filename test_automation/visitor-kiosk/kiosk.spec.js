// --------------------------------
// Visitor Management System
// Version 0.1.7
// File: kiosk.spec.js
// Copyright: BigJ @2026
// --------------------------------

import { expect, test } from "@playwright/test";

const api = "http://localhost:8000";
const hostId = "00000000-0000-0000-0000-000000000001";
const ndaDocumentId = "00000000-0000-0000-0000-000000000002";
let kioskEvents;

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
    kioskEvents = [];
    await page.route(`${api}/kiosk/event`, async (route) => {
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

        kioskEvents.push(JSON.parse(request.postData() || "{}"));
        await route.fulfill({
            status: 202,
            headers,
            contentType: "application/json",
            body: JSON.stringify({ status: "recorded" }),
        });
    });
    await page.route(`${api}/copyright`, (route) => route.fulfill({
        contentType: "application/json",
        body: JSON.stringify({
            copyright: "BigJ",
            year: 2026,
            status: "Confidential",
        }),
    }));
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

test("logs kiosk open and close events with a persistent device ID", async ({ page }) => {
    await page.goto("/");
    await expect.poll(() => kioskEvents.length).toBe(1);
    expect(kioskEvents[0].event_type).toBe("OPEN");

    const deviceId = await page.evaluate(() => localStorage.getItem("kiosk-device-id"));
    expect(deviceId).toBeTruthy();
    expect(kioskEvents[0].device_identifier).toBe(deviceId);

    await page.evaluate(() => window.dispatchEvent(new Event("beforeunload")));
    await expect.poll(() => kioskEvents.length).toBe(2);
    expect(kioskEvents[1].event_type).toBe("CLOSE");
    expect(kioskEvents[1].device_identifier).toBe(deviceId);
});

test("continues kiosk operation when lifecycle logging is unavailable", async ({ page }) => {
    await page.route(`${api}/kiosk/event`, (route) => route.fulfill({ status: 503 }));

    await page.goto("/");

    await expect(page.getByRole("heading", { name: "Tervetuloa" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Aloita" })).toBeEnabled();
});

test("caps lock types uppercase Nordic and Latin letters", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Aloita" }).click();

    const nameField = page.getByLabel("Nimi", { exact: true });
    const capsLockButton = page.getByRole("button", { name: "Isot kirjaimet" });
    const keyboardRows = page.locator(".screen-keyboard .keyboard-row");
    await expect(keyboardRows).toHaveCount(4);
    await expect(keyboardRows.nth(0).locator("button")).toHaveText(
        [..."qwertyuiopå"],
    );
    await expect(keyboardRows.nth(1).locator("button")).toHaveText(
        [..."asdfghjklöä"],
    );
    await expect(keyboardRows.nth(2).locator("button")).toHaveText([
        "⇪",
        ..."zxcvbnmæø",
        "⌫",
    ]);
    await expect(keyboardRows.nth(3).locator("button")).toHaveText(["?123", "Väli"]);

    await capsLockButton.click();
    await expect(capsLockButton).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "A", exact: true }).click();
    await page.getByRole("button", { name: "Ä", exact: true }).click();
    await expect(nameField).toHaveValue("AÄ");

    await capsLockButton.click();
    await page.getByRole("button", { name: "b", exact: true }).click();
    await expect(nameField).toHaveValue("AÄb");

    await page.getByRole("button", { name: "Numerot ja erikoismerkit" }).click();
    await expect(keyboardRows.nth(0).locator("button")).toHaveText([..."1234567890"]);
    await page.getByRole("button", { name: "@", exact: true }).click();
    await page.getByRole("button", { name: ".", exact: true }).click();
    await expect(nameField).toHaveValue("AÄb@.");

    await page.getByRole("button", { name: "Kirjaimet" }).click();
    await expect(keyboardRows.nth(0).locator("button")).toHaveText([... "qwertyuiopå"]);
});

test("completion without a saved signature returns to the welcome page", async ({ page }) => {
    await page.goto("/complete");

    await expect(page).toHaveURL("/");
    await expect(page.getByRole("heading", { name: "Tervetuloa" })).toBeVisible();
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
    await expect(page.getByText(
        "Copyright: BigJ @2026 v0.1.7 CONFIDENTIAL",
    )).toBeVisible();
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
    await expect(page.getByText(/7 s/)).toBeVisible();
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

    await expect(page).toHaveURL("/", { timeout: 10000 });
    await expect(page.getByRole("heading", { name: "Tervetuloa" })).toBeVisible({ timeout: 6000 });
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