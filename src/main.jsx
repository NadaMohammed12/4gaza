import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './pages/components/Navbar.jsx'
import Footer from './pages/components/footer.jsx'
import Notfo from './pages/components/notiformation.jsx'
import { DonationProvider } from "./pages/components/DonationContext.jsx"
import './i18n/i18n'
import "@fortawesome/fontawesome-free/css/all.min.css";

document.documentElement.dir = "rtl"




ReactDOM.createRoot(document.getElementById('root')).render(
  
  <React.StrictMode>
     <DonationProvider>
    <BrowserRouter>
      <Navbar/>
      <Notfo/>
      <App />
     <Footer />
    </BrowserRouter>
    </DonationProvider>
  </React.StrictMode>
)
