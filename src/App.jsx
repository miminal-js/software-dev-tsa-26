import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './home'
import Cam from './cam'

function App() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path='/home' element={<Home />} />
            <Route path='/' element={<Home />} />
            <Route path='/cam' element={<Cam />} />
        </Routes>
    </BrowserRouter>
  )
}

export default App
