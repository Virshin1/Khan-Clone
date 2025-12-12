import React from 'react'
import { Route, Routes ,Link } from 'react-router-dom'
import Contact from './pages/contact.jsx'
import Home from './pages/home.jsx'
import About from './pages/about.jsx'
import './App.css'

function App() {
  return (
    <>
      <div>
        <nav style={{ display: "flex", gap: "1rem", padding: "1rem", backgroundColor: "#f0f0f0" }}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </>
  )
}

export default App
