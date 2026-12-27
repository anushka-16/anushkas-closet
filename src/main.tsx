import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { SessionProvider } from './session'
import { applyStoredTheme } from './theme'
import { ErrorBoundary } from './ui/ErrorBoundary'
import './styles/tokens.css'
import './styles/base.css'

applyStoredTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <SessionProvider>
          <App />
        </SessionProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)

// The app can stay open on the home screen for days. If a new version has gone live since,
// its older files are gone, so load the new one (once, and only when online).
window.addEventListener('vite:preloadError', () => {
  try {
    if (!navigator.onLine || sessionStorage.getItem('closet-reloaded')) return
    sessionStorage.setItem('closet-reloaded', '1')
    location.reload()
  } catch {
    // Can't remember that it reloaded, so don't risk a loop.
  }
})

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register('/sw.js')
}
