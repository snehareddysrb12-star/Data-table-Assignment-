import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.jsx'
import DataTable from './index.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DataTable/>
  </StrictMode>,
)
