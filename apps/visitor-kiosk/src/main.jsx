// --------------------------------
// Visitor Management System
// Version 0.1.5
// File: main.jsx
// Copyright: BigJ @2026
// --------------------------------


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)