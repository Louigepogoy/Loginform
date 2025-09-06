import './index.css'
import App from './App.jsx'

import LoginForm from './Components/Loginform.jsx'

import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Use LoginForm or App depending on what you want to show */}
    <LoginForm />
    {/* <App /> */}
  </StrictMode>
)
