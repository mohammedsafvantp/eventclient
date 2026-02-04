import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import './bootstrap.min.css'
import ContextAPI from './ContextAPI/ContextAPI.jsx'




createRoot(document.getElementById('root')).render(
     <StrictMode>
     <BrowserRouter>
            <ContextAPI>
              <App />
              </ContextAPI>
      </BrowserRouter>
      </StrictMode>,
)
