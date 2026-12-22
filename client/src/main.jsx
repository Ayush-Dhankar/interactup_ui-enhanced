import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Opening from './Opening.jsx'
import { observeDecorations } from './lib/decorativeMotion'

const disconnect = observeDecorations()
if (import.meta.hot && disconnect) import.meta.hot.dispose(disconnect)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Opening />
    <App />
  </StrictMode>
)
