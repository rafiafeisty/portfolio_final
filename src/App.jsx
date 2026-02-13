import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Banner from './components/Banner'
import Expertise from './components/Expertise'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
    <div className="min-h-screen bg-black dots-bg">
    <div id="header"><Header/></div>
    <div id="banner"><Banner/></div>
    <div id="expertise"><Expertise/></div>
    <div id="about"><About/></div>
    <div id="projects"><Projects/></div>
    <div className='dots-bg' id="contact"><Contact/></div>
    <div id="footer"><Footer/></div>
    </div>
    </>
  )
}

export default App
