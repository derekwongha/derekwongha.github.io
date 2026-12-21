import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import EnquiryCaseStudy from './pages/EnquiryCaseStudy.jsx'
import './index.css'
import './tastelocal.css'
import './smartshop.css'
import './localai.css'
import './enquiry.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EnquiryCaseStudy />
  </StrictMode>,
)
