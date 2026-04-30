import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Nav from './components/nav/Nav'
import Header from './components/Header/Header'
import About from './components/About/About'
import Project from './components/Project/Project'
import ArtistPart from './components/ArtistPart/ArtistPart'
import Footer from './components/Footer/Footer'
import Why from './components/Why/Why'
import Contact from './components/Contact/Contact'

function App() {

  return (
    <>
      <Nav />
      <Header />
      {/* <About /> */}
      <Why />
      <Project />
      {/* <ArtistPart /> */}
      <Contact />
      <Footer />
    </>
  )
}
export default App
