import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

import './styles/tokens.css'
import './styles/base.css'
import './styles/cursor.css'
import './styles/nav.css'
import './styles/hero.css'
import './styles/headlamp.css'
import './styles/text.css'
import './styles/about.css'
import './styles/skills.css'
import './styles/cards.css'
import './styles/experience.css'
import './styles/credentials.css'
import './styles/modal.css'
import './styles/footer.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
