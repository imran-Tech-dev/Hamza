import React from 'react'
import Navbar from '../compent/shared/Navbar'
import Hero from '../compent/ui/Hero'
import About from '../compent/ui/About'
import Footer from '../compent/shared/Footer'
import Blog from '../compent/ui/Blog'
import Cards from '../compent/ui/Cards'
import Projects from '../compent/ui/Projects'
import Skill from '../compent/ui/Skill'
import Contactpage from '../compent/ui/Contactpage'
import Showcase from '../compent/ui/Showcase'



function Home() {
  return (
    <div>
    <Hero />
    <About />
    <Skill />
    <Projects />
    <Cards />
    <Showcase />
    <Blog />
    <Contactpage />
    </div>
  )
}

export default Home
