import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import DonatePage from './pages/DonatePage.jsx'
import ContactPage from './pages/ContactPage'
import AboutPage from './pages/AboutPage'
import CurrentCampaigns from './pages/CurrentCampaigns.jsx'
import ThankYouPage from './pages/ThankYouPage'
import Navbar from './pages/components/Navbar.jsx'
import Footer from './pages/components/footer.jsx'
import Notfo from './pages/components/notiformation.jsx'
function App() {
  
  return (<>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/donate" element={<DonatePage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/CurrentCampaigns" element={<CurrentCampaigns />} />
      <Route path="/thank-you" element={<ThankYouPage />} />
     < Route path="/Navbar" element={<Navbar />} />
      < Route path="/Footer" element={<Footer />} />
       < Route path="/Notfo" element={<Notfo />} />

    </Routes>
  </>)
}

export default App


