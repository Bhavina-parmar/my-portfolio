import React from 'react'
import Header from './components/Header'
import ParticlesBackground from './components/ParticlesBackground'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import ProjectsAndContributions from './components/ProjectsAndContributions'
import Certificates from './components/Certificates'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <ParticlesBackground />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <ProjectsAndContributions />
        <Certificates />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
