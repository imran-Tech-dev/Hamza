import React from 'react'
import Navbar from '../compent/shared/Navbar'
import Footer from '../compent/shared/Footer'
import About from '../compent/ui/About'

import Blog from '../compent/ui/Blog'
import Cards from '../compent/ui/Cards'
import Showcase from '../compent/ui/Showcase'

function Aboutpage() {
  return (
    <div>
    
      <About />
       <Cards />
       <Blog /> 
       <Showcase />

     
    </div>
  )
}

export default Aboutpage
