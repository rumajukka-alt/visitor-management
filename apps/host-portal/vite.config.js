// --------------------------------
// Visitor Management System
// Version 0.1.6
// File: vite.config.js
// Copyright: BigJ @2026
// --------------------------------


import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  server: {
    port: 5174,
    strictPort: true,
  },
})