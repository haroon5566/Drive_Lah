import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import { Routes, Route } from "react-router-dom"
import Device from './components/Device'
import Footer from './components/Footer'


const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/device' element={<Device />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
