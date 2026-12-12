import React from 'react'
import { Link } from 'react-router-dom';
function Navbar() {
  return (
     
<header className="text-gray-300 body-font bg-gradient-to-r from-[#050816] via-[#101b3d] to-[#050816] shadow-lg">
  <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">

    {/* Hamza Logo + Name */}
    <Link
      to="/"
      className="flex title-font font-bold items-center text-white mb-4 md:mb-0"
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
        <span className="text-white text-xl font-extrabold">
          HA
        </span>
      </div>

      <span className="ml-3 text-2xl tracking-wide">
        Hamza <span className="text-blue-400">Portfolio</span>
      </span>
    </Link>

    {/* Navigation */}
    <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center">

      <Link to="/" className="mr-5 hover:text-blue-400 transition duration-300">
        Home
      </Link>

      <Link to="/Aboutpage" className="mr-5 hover:text-blue-400 transition duration-300">
        About
      </Link>

      <Link to="/Skills" className="mr-5 hover:text-blue-400 transition duration-300">
        Skills
      </Link>

      <Link to="/Projectpage" className="mr-5 hover:text-blue-400 transition duration-300">
        Projects
      </Link>

      <Link to="/Contact" className="mr-5 hover:text-blue-400 transition duration-300">
        Contact
      </Link>

    </nav>

  </div>
</header>

  )
}

export default Navbar
