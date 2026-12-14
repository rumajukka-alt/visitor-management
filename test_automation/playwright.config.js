// --------------------------------
// Visitor Management System
// Version 0.1.7
// File: playwright.config.js
// Copyright: BigJ @2026
// --------------------------------

import { defineConfig } from "@playwright/test";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const automationDirectory = dirname(fileURLToPath(import.meta.url));
const kioskDirectory = resolve(automationDirectory, "..", "apps", "visitor-kiosk");

export default defineConfig({
    testDir: "./visitor-kiosk",
    fullyParallel: false,
    forbidOnly: Boolean(process.env.CI),
    retries: process.env.CI ? 1 : 0,
    reporter: "list",
    use: {
        baseURL: "http://127.0.0.1:5187",
        browserName: "chromium",
        headless: true,
        screenshot: "only-on-failure",
    },
    webServer: {
        command: "npm run dev -- --host 127.0.0.1 --port 5187 --strictPort --bypass-lock",
        cwd: kioskDirectory,
        env: {
            VITE_API_URL: "http://localhost:8000",
        },
        url: "http://127.0.0.1:5187",
        reuseExistingServer: !process.env.CI,
        timeout: 60_000,
    },
});