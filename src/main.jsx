import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'

// Fonts, loaded from our own site (Fontsource packages).
import '@fontsource/b612/latin-400.css'
import '@fontsource/b612/latin-400-italic.css'
import '@fontsource/b612/latin-700.css'
import '@fontsource/barlow-condensed/latin-600.css'
import '@fontsource/doto/latin-900.css'

import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/pages.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BASE_URL is the "base" value from vite.config.js */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
