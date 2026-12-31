import '@fontsource/instrument-sans/400.css'
import '@fontsource/instrument-sans/600.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './app/App'
import { AuthGate } from './app/AuthGate'
import { startTheme } from './lib/theme'
import './ui/tokens.css'

const root = document.getElementById('root')
if (!root) throw new Error('Missing #root element')

startTheme()

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <AuthGate>
        <App />
      </AuthGate>
    </BrowserRouter>
  </StrictMode>,
)
