import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Myname from './Name.jsx'
import Farm from './farm.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <App />
     {/*
    <Farm  animals='akaliza' type='human' crops='hhh'/>
   
    <Myname />
    */}
  </StrictMode>,
)
