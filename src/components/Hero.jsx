import React, { useEffect, useRef } from 'react'
import gsap from 'gsap';
import TrustedBy from './TrustedBy';
 
 
export default function Hero() {
 
  const containerRef = useRef(null)
  const highlightRef = useRef(null)
 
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
 
    // Cursor-follow highlight setup (null-safe)
    const el = containerRef.current
    const hl = highlightRef.current
    if (el && hl) {
      gsap.set(hl, { x: 0, y: 0, scale: 0.6, opacity: 0, transformOrigin: '50% 50%' })
 
      const onMove = (e) => {
        const rect = el.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        gsap.to(hl, { x, y, duration: 0.35, ease: 'power3.out', opacity: 1, scale: 1 })
      }
 
      const onEnter = () => {
        gsap.to(hl, { scale: 1.15, duration: 0.28, ease: 'power3.out', opacity: 1 })
      }
 
      const onLeave = () => {
        gsap.to(hl, { scale: 0.6, opacity: 0, duration: 0.45, ease: 'power3.out' })
      }
 
      el.addEventListener('mousemove', onMove)
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
      return () => {
        if (el) {
          el.removeEventListener('mousemove', onMove)
          el.removeEventListener('mouseenter', onEnter)
          el.removeEventListener('mouseleave', onLeave)
        }
      }
    }
 
  }, []);
   
 
  return (
    <div className='flex flex-col h-screen' 
      style={{ fontFamily: "Roboto, sans-serif" }}

    >
 
      <section ref={containerRef} className="relative overflow-hidden flex flex-col h-full translate-y-12  items-center justify-center text-center px-2 md:px-42">
      {/* highlight element (follows cursor) */}
      <div
        ref={highlightRef}
        aria-hidden
        className="pointer-events-none absolute w-44 h-44 rounded-full bg-gradient-to-br from-blue-300/30 to-purple-400/25 blur-xl"
        style={{ left: 0, top: 0, transform: 'translate(-50%, -50%)' }}
      />
      {/* Heading */}
      <h1 className="text1 text-4xl md:text-6xl font-bold text-gray-800 leading-tight mb-6 md:px-24">
        Building next Generation Projects with AI powering <span className="text-blue-600">Insansa Tech</span>
      </h1>
 
      {/* Subtext */}
      <p className="text2 text-gray-600 max-w-2xl mb-8 text-lg md:text-xl">
        Empowering innovation with modern technology solutions — we build products
        that transform ideas into impactful digital experiences.
      </p>
 
      {/* CTA Buttons */}
      <div className="flex gap-4">
        {/* <button className="px-6 py-3 rounded-full bg-blue-600 text-white font-semibold text-lg hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-xl">
         
          </button> */}
 
        {/* <button className="explr px-6 py-3 rounded-full border-2 border-blue-300 text-gray-700 font-semibold text-lg hover:bg-gray-100 transition-all duration-300">
          Explore More        
        </button> */}
      <button href="#" className="button" style={{'--clr': '#757070'}}>
        <span className="button__icon-wrapper">
          <svg
            viewBox="0 0 14 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="button__icon-svg"
            width="10"
          >
            <path
              d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
              fill="currentColor"
            ></path>
          </svg>

          <svg
            viewBox="0 0 14 15"
            fill="none"
            width="10"
            xmlns="http://www.w3.org/2000/svg"
            className="button__icon-svg button__icon-svg--copy"
          >
            <path
              d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
              fill="currentColor"
            ></path>
          </svg>
        </span>
        Explore All
      </button>

      </div>
 
    </section>
    
    <div className='mt-auto'>
 
         {/* <TrustedBy/> */}
    </div>
           
    </div>
  )
}