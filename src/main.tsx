import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import '@fontsource/newsreader/300.css'
import '@fontsource/newsreader/300-italic.css'
import '@fontsource/newsreader/400.css'
import '@fontsource/newsreader/400-italic.css'
// Cyrillic companion: Newsreader has no Cyrillic glyphs, so Russian text in
// the serif stack falls through to Lora while Latin keeps Newsreader.
import '@fontsource/lora/400.css'
import '@fontsource/lora/400-italic.css'
import '@fontsource/lora/500.css'
import '@fontsource/lora/600.css'
import '@fontsource/inter-tight/400.css'
import '@fontsource/inter-tight/500.css'
import '@fontsource/inter-tight/600.css'

import './styles/index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
