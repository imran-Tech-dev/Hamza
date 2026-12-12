import React from 'react'
import Contactmap from '../compent/ui/map'
import Navbar from '../compent/shared/Navbar'
import Footer from '../compent/shared/Footer'
import Cta from '../compent/ui/Cta'
import Feature from '../compent/ui/Feature'
import Blog from '../compent/ui/Blog'

function Contact() {
  return (
    <div>
      <Contactmap />
      <Blog />
      <Feature />
      <Cta />
     

    </div>
  )
}

export default Contact
