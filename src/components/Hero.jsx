import React, { useEffect } from 'react'
import gsap from 'gsap';
import TrustedBy from './TrustedBy';


export default function Hero() {

  useEffect(() => {

    //if i am already sett the styling then use to, else you have to take care of the using of .from

    gsap.set(".text1", { opacity: 0, y: -20 });
    gsap.set(".text2", { opacity: 0, y: -20 });
    gsap.set(".explr", {opacity:0, scale:0.8});

    const tl = gsap.timeline();

    // animate heading
    tl.to(".text1", {
      opacity: 1,
      y: 0,
      delay: 0.5,
      duration: 1,
      ease: "back.out(1.7)",
    });

    // animate paragraph
    tl.to(".text2", {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "back.out(1.7)",
    }, "-=0.8"); //it is in the timeline to it goes one by one so i'm reducing the starting time of the animation by subtracting -=0.8

    tl.to(".explr", {
      opacity:1,
      scale:1.2,
      ease:"back.out(1.7)"
    }, "-=0.8")


  }, []);
    

  return (
    <div className='flex flex-col h-screen'>

      <section className=" flex flex-col mt-64 items-center justify-center text-center px-42 bg-transparent">
      {/* Heading */}
      <h1 className="text1 text-4xl md:text-6xl font-bold text-gray-800 leading-tight mb-6">
        Building next Generation Projects with AI powering <span className="text-green-600">Insansa Tech</span>
      </h1>

      {/* Subtext */}
      <p className="text2 text-gray-600 max-w-2xl mb-8 text-lg md:text-xl">
        Empowering innovation with modern technology solutions — we build products
        that transform ideas into impactful digital experiences.
      </p>

      {/* CTA Buttons */}
      <div className="flex gap-4">
        {/* <button className="px-6 py-3 rounded-full bg-green-600 text-white font-semibold text-lg hover:bg-green-700 transition-all duration-300 shadow-md hover:shadow-xl">
          
          </button> */}

        <button className="explr px-6 py-3 rounded-full border-2 border-green-300 text-gray-700 font-semibold text-lg hover:bg-gray-100 transition-all duration-300">
          Explore More        
        </button>
      </div>


      
    </section>
    <div className='mt-auto'>

         {/* <TrustedBy/> */}
    </div>
            
    </div>
  )
}
