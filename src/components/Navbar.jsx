import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function Navbar() {
  const navItems = ['Home', 'About', 'Project', 'Services', 'Team', 'Career', 'Contact']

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

  return (
    <header
      ref={navRef}
      className="navbar w-full fixed top-0 z-50 backdrop-blur-sm bg-white/40 border-b border-gray-100 transition-all"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="logo font-bold text-2xl tracking-tight text-gray-900 cursor-pointer">
          Insansa
        </div>

        <nav className="flex gap-8 items-center">
          {navItems.map((item) => (
            <a
              key={item}
              href={`${item.toLowerCase()}`}
              ref={addToLinks}
              className="relative text-gray-700 font-medium text-[15px] transition-colors hover:text-blue-600"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
