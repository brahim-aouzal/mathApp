import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import './assets/global.css'
import Lecture from './components/Lesson'
import Home from './components/Home'
import Field from './components/Topic'
import Register from './components/Register'
import Logout from './components/Logout'
import Login from './components/Login'
function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lesson/:id" element={<Lecture />} />
        <Route path="topic/:id" element={<Field />} />
        <Route path="/user/register" element={<Register />} />
        <Route path="/user/logout" element={<Logout />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
        <Route path="/user/login" element={<Login />} />


      
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
