import React from 'react'

function Hero() {
  return (
    <section class="text-gray-600 body-font">
  <div class="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
    <div class="lg:flex-grow1 md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
        <h1 class="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">Hi, I'm Muhammad Hamza
        <br class="hidden lg:inline-block"/>A Passionate Frontend Developer
      </h1>
      <h1 class="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900"/>

      <p class="mb-8 leading-relaxed">I build exceptional digital experiences that are fast, accessible, and visually appealing. Let's create something amazing together.</p>
      <div class="flex justify-center">
        <button class="inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">Hire Me</button>
        <button class="ml-4 inline-flex text-gray-700 bg-gray-100 border-0 py-2 px-6 focus:outline-none hover:bg-gray-200 rounded text-lg">View Work</button>
      </div>
    </div>
   
<div className="profile-container">
  <div className="profile-circle">
    <img
      src="/profile.webp"
      alt="My Profile"
      className="profile-image"
    />
  </div>
</div>

  </div>
</section>
  )
}

export default Hero
