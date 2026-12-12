import React from 'react'
import Navbar from '../compent/shared/Navbar'
import Hero from '../compent/ui/Hero'
import About from '../compent/ui/About'
import Project from '../compent/ui/project'
import Team from '../compent/ui/Team'
import Footer from '../compent/shared/Footer'
import Cta from '../compent/ui/Cta'
import Contactmap from '../compent/ui/map'
import Blog from '../compent/ui/Blog'
import Feature from '../compent/ui/Feature'
import Contact from './Contact'


function Home() {
  return (
    <div>
    <Hero />
    <About />
    <Project />
    <Blog />
    <Feature />
    <Cta />
    <Contact />
    <Team />
    </div>
  )
}

export default Home
