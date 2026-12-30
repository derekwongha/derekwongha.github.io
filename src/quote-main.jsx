import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import QuoteCaseStudy from './pages/QuoteCaseStudy.jsx'
import './index.css'
import './tastelocal.css'
import './smartshop.css'
import './localai.css'
import './enquiry.css'
import './tuition.css'
import './quote.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QuoteCaseStudy />
  </StrictMode>,
)
