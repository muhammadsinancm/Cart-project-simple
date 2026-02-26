import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Router from './Routes/ROuter.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <Router/> */}
  </StrictMode>,
)
