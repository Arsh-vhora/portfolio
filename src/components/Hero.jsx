import React, { useEffect } from 'react'
import gsap from 'gsap';


export default function Hero() {

  // useEffect(()=>{

  //   gsap.
  // },[]);

  
  return (
 <section className="h-screen flex flex-col items-center justify-center text-center px-6 bg-transparent">
      {/* Heading */}
      <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight mb-6">
        Welcome to <span className="text-green-600">Insansa Tech</span>
      </h1>

      {/* Subtext */}
      <p className="text-gray-600 max-w-2xl mb-8 text-lg md:text-xl">
        Empowering innovation with modern technology solutions — we build products 
        that transform ideas into impactful digital experiences.
      </p>

      {/* CTA Buttons */}
      <div className="flex gap-4">
        <button className="px-6 py-3 rounded-full bg-green-600 text-white font-semibold text-lg hover:bg-green-700 transition-all duration-300 shadow-md hover:shadow-xl">
          Explore More
        </button>

        {/* <button className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 font-semibold text-lg hover:bg-gray-100 transition-all duration-300">
          Contact Us
        </button> */}
      </div>
    </section>
  )
}
