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
      // Initial timeline for page load animations
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // Logo animation: slides in from left and fades in
      tl.from('.logo', {
        x: -50,
        opacity: 0,
        duration: 0.8,
      })

      // Nav links animation: stagger from top with a fade
      tl.from(linksRef.current, {
        y: -5,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
      }, "-=0.4") // Overlap with logo animation

      // Optional: subtle scale animation for the whole navbar
      tl.from(navRef.current, {
        scaleY: 0.95,
        duration: 1,
        ease: 'power2.inOut',
      }, "<")

      // hover animations
      linksRef.current.forEach((link) => {
        link.addEventListener('mouseenter', () => {
          gsap.to(link, { y: -4, scale: 1.04, duration: 0.18, ease: 'power2.out' })
        })
        link.addEventListener('mouseleave', () => {
          gsap.to(link, { y: 0, scale: 1, duration: 0.18, ease: 'power2.out' })
        })
      })
    }, navRef)

    return () => ctx.revert()
  }, [])

  return (
    <header
      className="w-full sticky top-0 z-40 backdrop-blur-sm bg-white/60 border-b border-gray-200"
      ref={navRef}
    >
      <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
        <div className="logo flex items-center h-8 font-extrabold text-lg text-slate-900">Insansa</div>

        <nav className="flex gap-4 items-center" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item}
              href={`${item.toLowerCase()}`}
              className="inline-flex items-center h-8 text-slate-900 no-underline font-medium px-3 rounded-md hover:bg-slate-100 transition-transform"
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