// Recovery Table Companion — entry point.
// Known limitation (portfolio project): no service worker / PWA manifest yet,
// so the app requires network access to load and to run USDA searches.
// Offline caching is tracked in README.md under "Future work".
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

