// --------------------------------
// Visitor Management System
// Version 0.1.7
// File: vite.config.js
// Copyright: BigJ @2026
// --------------------------------


import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __APP_VERSION__: JSON.stringify(
      readFileSync(new URL("../../VERSION", import.meta.url), "utf-8").trim(),
    ),
  },
  server: {
    port: 5173,
    strictPort: true,
  },
})