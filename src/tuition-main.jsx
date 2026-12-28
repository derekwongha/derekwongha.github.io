import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import TuitionCaseStudy from './pages/TuitionCaseStudy.jsx'
import './index.css'
import './tastelocal.css'
import './smartshop.css'
import './localai.css'
import './enquiry.css'
import './tuition.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TuitionCaseStudy />
  </StrictMode>,
)
