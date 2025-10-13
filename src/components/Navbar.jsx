import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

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
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('.logo', {
        x: -50,
        opacity: 0,
        duration: 0.8,
      })

      tl.from(linksRef.current, {
        y: -5,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
      }, "-=0.4")

      linksRef.current.forEach((link) => {
        link.addEventListener('mouseenter', () => {
          gsap.to(link, { y: -2, duration: 0.2, ease: 'power2.out' })
        })
        link.addEventListener('mouseleave', () => {
          gsap.to(link, { y: 0, duration: 0.2, ease: 'power2.out' })
        })
      })
    }, navRef)

    return () => ctx.revert()
  }, [])

  return (
    <header
      className="w-full fixed top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-100"
      ref={navRef}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="logo font-bold text-xl text-gray-900">Insansa</div>

        <nav className="flex gap-8 items-center">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors"
              ref={addToLinks}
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