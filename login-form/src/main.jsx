import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import WebSite from './WebSite.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WebSite />
  </StrictMode>,
)
