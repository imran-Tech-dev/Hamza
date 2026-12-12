import React from 'react'
import Navbar from '../compent/shared/Navbar'
import Aboutcontent from '../compent/ui/Aboutcontent'
import Footer from '../compent/shared/Footer'
import Cta from '../compent/ui/Cta'
import About from '../compent/ui/About'
import Team from '../compent/ui/Team'
import Blog from '../compent/ui/Blog'

function Aboutpage() {
  return (
    <div>
      <Aboutcontent />
      <About />
      <Cta />
       <Blog />
       <Team />   
     
    </div>
  )
}

export default Aboutpage
