import React from 'react'
import Home from './pages/Home'
import Navbar from './compent/shared/Navbar'
import Aboutpage from './pages/Aboutpage'
import Skills from './pages/Skills'
import Projectpage from './pages/Projectpage'
import Contact from './pages/Contact'
import Footer from './compent/shared/Footer'
import { BrowserRouter,  Routes, Route } from 'react-router-dom';
function App() {
  return (

    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Aboutpage" element={<Aboutpage />} />
        <Route path="/Skills" element={<Skills />} />
        <Route path="/Projectpage" element={<Projectpage />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>    
      <Footer />
    </BrowserRouter>
   )
}
   
export default App
