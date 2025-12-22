import './App.css'
import Button from "./components/Button.jsx"
import Display from './components/Display/Display.jsx';
import SamplePage from './pages/SamplePage.jsx';
import Home from './pages/Home.jsx';
import CountPage from './pages/CountPage.jsx';

import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useState } from "react"
import { useEffect } from "react"

function App() {
  

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sample" element={<SamplePage />} />
        <Route path="/count" element={<CountPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
