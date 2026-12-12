import React from 'react'
import Navbar from '../compent/shared/Navbar'
import Footer from '../compent/shared/Footer'
import Project from '../compent/ui/project'
import Cta from '../compent/ui/Cta'
import Blog from '../compent/ui/Blog'
import Feature from '../compent/ui/Feature'

function Projectpage() {
  return (
    <div>
     
      <Project />
      <Blog />
     <Feature />
      <Cta />
     
    </div>
  )
}

export default Projectpage
