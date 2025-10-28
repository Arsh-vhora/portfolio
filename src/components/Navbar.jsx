import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import insansaLogo from "../assets/insansa_logo.png"
gsap.registerPlugin(ScrollTrigger)
import { Link } from 'react-router-dom'


// 'Project', 'About', 'Team', 'Contact'
function Navbar() {
  const navItems = [{ name:'Project', href:"/#project"},{name:"About", href:"/about"},{name:"Team", href:"/team"}, {name:"Contact", href:"/contact"}];
  const [showTop, setShowTop] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navRef = useRef(null)
  const linksRef = useRef([])

  linksRef.current = []

  const addToLinks = (el) => {
    if (el && !linksRef.current.includes(el)) linksRef.current.push(el)
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleNavClick = (targetId) => {
    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setIsMenuOpen(false) // Close mobile menu after navigation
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

  // Effect to handle mobile menu scroll behavior and body scroll lock
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Close mobile menu on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMenuOpen]);

  return (
<header
  ref={navRef}
  className={`navbar fixed top-3 left-1/2 -translate-x-1/2 z-50 transform transition-all duration-300 
    backdrop-blur-md bg-black/70 border-gray-400 flex items-center justify-center 
    ${showTop ? 'w-[95%] md:w-[70%] rounded-xl' : 'w-[80%] md:w-[50%] rounded-xl opacity-80'}
  `}
>
  <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between w-full transition-all duration-500">
    {/* Logo */}
    <div
      className={`font-bold text-white transition-all duration-500 
        ${showTop ? 'text-xl md:text-2xl' : 'text-lg md:text-lg'}
        `}
    >
        {/* <img src={insansaLogo} alt="insansa logo" height={80} width={80} /> */}
      <a href="/">Insansa</a>
    </div>

    {/* Desktop Navigation */}
 <nav className="hidden md:flex gap-8 items-center">
  {navItems.map((item) => {
    const idMap = {
      Project: 'project',
      About: 'about',
      Services: 'services',
      Team: 'team',
      Contact: 'contact',
    }
    const targetId = idMap[item.name]

    if (item.href) {
      // Render as link
      return (
        <a
          key={item.name}
          href={item.href}
          className={`text-gray-100 hover:text-white font-medium text-sm transition-colors duration-300 ${!showTop ? 'opacity-90 text-sm' : ''}`}
          ref={addToLinks}
        >
          {item.name}
        </a>
      )
    } else {
      // Render as scroll button
      return (
        <button
          key={item.name}
          onClick={() => handleNavClick(targetId)}
          className={`text-gray-100 hover:text-white font-medium text-sm transition-colors duration-300 ${!showTop ? 'opacity-90 text-sm' : ''}`}
          ref={addToLinks}
        >
          {item.name}
        </button>
      )
    }
  })}
</nav>


    {/* Mobile Menu Button */}
    <button
      onClick={toggleMenu}
      className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1"
      aria-label="Toggle menu"
    >
      <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
      <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
      <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
    </button>
  </div>

  {/* Mobile Menu Overlay */}
  <div className={`fixed inset-0 z-40 md:hidden transition-all duration-300  ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
    {/* Backdrop */}
    {/* <div 
      className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      onClick={() => setIsMenuOpen(false)}
    ></div> */}
    
    {/* Menu Panel */}
    <div className={`absolute top-0 right-0 h-full w-full  sm:w-96 bg-black/90 backdrop-blur-md transform transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="font-bold text-xl text-white"><a href="/#">Insansa</a></div>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="text-white hover:text-gray-300 transition-colors"
            aria-label="Close menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Navigation Items */}
        <nav className="flex-1 px-6 py-8 bg-black/90">
          <ul className="space-y-6">
            {navItems.map((item) => {
              const idMap = {
                Project: 'project',
                About: 'about',
                Services: 'services',
                Team: 'team',
                Contact: 'contact',
              }
              const targetId = idMap[item]

              return (
                <li key={item.name}>
                  <button
                    onClick={() => handleNavClick(targetId)}
                    className="text-white hover:text-blue-400 font-medium text-lg transition-colors duration-300 w-full text-left py-2 border-b border-gray-700 hover:border-blue-400"
                  >
                    {item.name}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
        
        {/* Footer */}
        <div className="p-6 border-t border-gray-700">
          <p className="text-gray-400 text-sm text-center">
            © 2024 Insansa. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  </div>
</header>

  )
}

export default Navbar
