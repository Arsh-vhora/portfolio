import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import insansaLogo from "../assets/insansa_logo.png"
gsap.registerPlugin(ScrollTrigger)
import { Link } from 'react-router-dom'

function Navbar() {
  const navItems = ['Project', 'About', 'Team', 'Contact']
  const [showTop, setShowTop] = useState(true);
  const navRef = useRef(null)
  const linksRef = useRef([])

  linksRef.current = []

  const addToLinks = (el) => {
    if (el && !linksRef.current.includes(el)) linksRef.current.push(el)
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro Animation
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('.logo', {
        x: -40,
        opacity: 0,
        duration: 0.8,
      })

      tl.from(
        linksRef.current,
        {
          y: -10,
          opacity: 0,
          stagger: 0.1,
          duration: 0.6,
        },
        '-=0.4'
      )

      // Hover animations
      linksRef.current.forEach((link) => {
        const underline = document.createElement('span')
        underline.className =
          'absolute bottom-0 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 ease-out'
        link.appendChild(underline)
        link.style.position = 'relative'
        link.style.overflow = 'hidden'

        link.addEventListener('mouseenter', () => {
          gsap.to(link, { y: -2, duration: 0.2, ease: 'power2.out' })
          gsap.to(underline, { width: '100%', duration: 0.3, ease: 'power2.out' })
        })

        link.addEventListener('mouseleave', () => {
          gsap.to(link, { y: 0, duration: 0.2, ease: 'power2.out' })
          gsap.to(underline, { width: '0%', duration: 0.3, ease: 'power2.in' })
        })
      })

      // Navbar scroll background animation
      gsap.to('.navbar', {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        boxShadow: '0 2px 15px rgba(0,0,0,0.1)',
        backdropFilter: 'blur(10px)',
        scrollTrigger: {
          trigger: document.body,
          start: 'top -10',
          end: '+=1',
          toggleActions: 'play none none reverse',
        },
        duration: 0.3,
      })
    }, navRef)

    return () => ctx.revert()
  }, [])




  // new effect for the navbar
   useEffect(() => {

    let lastY = window.scrollY;

    const controlNavbar = () => {
      //this function will call on each scroll

      const currentY = window.scrollY;
      const diff = currentY-lastY;

      if (diff>40 && currentY>80) {
        //going down then hide only show the second strip
        setShowTop(false);
        lastY = currentY;
      } else if(diff<-40) {
        //goes up then show the both
        setShowTop(true);
        lastY = currentY;
      }
      
    };

    window.addEventListener("scroll", controlNavbar);

    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };
  }, []);

  return (
<header
  ref={navRef}
  className={`navbar fixed top-3 left-1/2 -translate-x-1/2 z-50 transform transition-all duration-300 
    backdrop-blur-md bg-black/70 border-gray-400 flex items-center justify-center 
    ${showTop ? 'w-full md:w-[70%] rounded-xl' : 'w-1/2 md:w-[50%] rounded-xl opacity-50'}
  `}
>
  <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between w-full transition-all duration-500">
    {/* Logo */}
    <div
      className={`font-bold text-xl text-white transition-all duration-500 
        ${showTop ? 'text-2xl' : 'text-lg'}
        `}
    >
        {/* <img src={insansaLogo} alt="insansa logo" height={80} width={80} /> */}
      Insansa
    </div>

    {/* Navigation */}
    <nav className="flex gap-8 items-center">
      {navItems.map((item) => {
        const idMap = {
          Project: 'project',
          About: 'about',
          Services: 'services',
          Team: 'team',
          Contact: 'contact',
        }
        const targetId = idMap[item]

        const handleClick = (e) => {
          e.preventDefault()
          const el = document.getElementById(targetId)
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        }

        return (
          <button
            key={item}
            onClick={handleClick}
            className={`text-gray-100 hover:text-white font-medium text-sm transition-colors duration-300 ${!showTop ? 'opacity-90 text-sm' : ''}`}
            ref={addToLinks}
          >
            {item}
          </button>
        )
      })}
    </nav>
  </div>
</header>

  )
}

export default Navbar
