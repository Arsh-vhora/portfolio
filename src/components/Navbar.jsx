import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

function Navbar() {
  const navItems = ['Project', 'Services', 'Team', 'Contact']
  const [showTop, setShowTop] = useState(false);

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


  useEffect(()=>{


    console.log(showTop);
  },[showTop]);

  return (
<header
  ref={navRef}
  className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 transform transition-all duration-300 
    backdrop-blur-md bg-black/40 border-b border-gray-100 flex items-center justify-center 
    ${showTop ? 'w-1/2 md:w-[70%] rounded-xl' : 'w-1/2 md:w-[50%] rounded-full'}
  `}
>
  <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between w-full transition-all duration-500">
    {/* Logo */}
    <div
      className={`font-bold text-xl text-white transition-all duration-500 
        ${showTop ? 'text-2xl' : 'text-lg'}
      `}
    >
      Insansa
    </div>

    {/* Navigation */}
    <nav className="flex gap-8 items-center">
      {navItems
        .slice(0, showTop ? navItems.length : 3) // <-- show only 3 when scrolled
        .map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className={`text-gray-200 hover:text-white font-medium text-sm transition-colors duration-300
              ${!showTop ? 'opacity-90 text-xs' : ''}
            `}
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