import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/base.css'
import './styles/auth.css'
import './styles/ui.css'
import './styles/admin.css'
import './styles/gestor.css'
import './styles/publico.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
