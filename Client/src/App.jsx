import { useState } from 'react'
import {BrowserRouter as Router, Route, Routes} from "react-router-dom"
import WelcomePage from './pages/WelcomePage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import Register from './pages/Register'


function App() {


  return (
    <Router>
      <Routes>
        <Route path='/' element = {<WelcomePage />}/>
        <Route path='/HomePage' element = {<HomePage />}/>
        <Route path='/LoginPage' element = {<LoginPage />}/>
        <Route path='/Register' element = {<Register />}/>
       
      </Routes>
    </Router>
  )
}

export default App
