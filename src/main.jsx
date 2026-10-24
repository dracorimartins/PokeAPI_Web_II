import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import PokeAPI from './PokeAPI.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PokeAPI />
  </StrictMode>,
)
