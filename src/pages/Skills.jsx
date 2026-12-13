import React from 'react'
import Navbar from '../compent/shared/Navbar'
import Footer from '../compent/shared/Footer'
import Blog from '../compent/ui/Blog'
import Skill from "../compent/ui/Skill";
import Cards from '../compent/ui/Cards'
import Showcase from '../compent/ui/Showcase'

function Skills() {
  return (
    <div>
       <Skill />
      <Blog />
      <Cards />
      <Showcase />
    </div>
  )
}

export default Skills
