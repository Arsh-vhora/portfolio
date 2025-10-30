import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import insansaLogo from "../assets/insansa_logo.png"
import { useNavigate } from 'react-router'
gsap.registerPlugin(ScrollTrigger)
// import { Link } from 'react-router-dom'


// 'Project', 'About', 'Team', 'Contact'
function Navbar() {
  const navItems = [
    { name:'Project', href:"/#project"},
    { name:"About", href:"/about"},
    { name:"Team", href:"/team"},
    { name:"Contact", href:"/contact"},
  ];
  const [showTop, setShowTop] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState("");
  const [dropdownButton, setDropdownButton] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false); // Default to false (closed)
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

  const handleDropdownClick = (path) => {
    // Use window navigation to avoid router dependency issues
    window.location.assign(path);
    setMobileMenuOpen(false);
  };

  const handleDropDownButtonClick = (id) => {
    // Toggle the dropdown
    setDropdownButton(prev => (prev === id ? "" : id));
  };

  const handleMenuDropDownClick = (menu) => {
    setDropdownOpen(prev => (prev === menu ? "" : menu));

  }

 

  const navigate = useNavigate();


  return (
    <>
    
<header
  ref={navRef}
  className={`navbar hidden md:flex fixed top-3 left-1/2 -translate-x-1/2 z-50 transform transition-all duration-300 
    backdrop-blur-md bg-white shadow-accertinity  border-gray-400  items-center justify-center rounded-xl 
    ${showTop ? 'w-[95%] md:w-[70%]' : 'w-[80%] md:w-[50%] opacity-80'}
  `}
>
  <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between w-full transition-all duration-500">
    {/* Logo */}
    <div
      className={`font-bold text-neutral-700 transition-all duration-500 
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
            target={item.href.startsWith('http') ? '_blank' : undefined}
            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className={`text-neutral-500 hover:text-neutral-500/60 font-medium text-sm transition-colors duration-300 ${!showTop ? 'opacity-90 text-sm' : ''}`}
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
            className={`text-neutral-500 hover:text-neutral-500/60 font-medium text-sm transition-colors duration-300 ${!showTop ? 'opacity-90 text-sm' : ''}`}
            ref={addToLinks}
          >
            {item.name}
          </button>
        )
      }
    })}
  </nav>

  </div>

  
</header>


{/* Mobile navbar starts */}
<div className='flex md:hidden w-full  bg-white shadow-accertinity  justify-between items-center px-4 py-4  backdrop-blur-md fixed top-0 left-0 right-0 z-50'>
  <div className="font-bold text-xl text-neutral-800">
    <a href="/">Insansa</a>
  </div>
 
  {/* Mobile menu icon */}
  <div className="flex items-center">
    <div
      className="flex flex-col space-y-1.5 cursor-pointer"
      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      aria-label="Toggle mobile menu"
    >
      <div className={`bg-neutral-800 h-0.5 w-8 rounded-full transition-all duration-500 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
      <div className={`bg-neutral-800 h-0.5 w-8 rounded-full transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></div>
      <div className={`bg-neutral-800 h-0.5 w-8 rounded-full transition-all duration-500 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
    </div>
  </div>
</div>

{/* mobile menu will be here */}
{/* have to fix the height issue : h-[calc(80vh-10vh )]  */}
  <div className={`fixed top-15 left-0 w-full text-neutral-500 z-40 md:hidden transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        {/* Backdrop + panel container */}
        <div  className="w-auto backdrop-blur-sm h-auto bg-white shadow-accertinity m-4 ">
         {/* Mobile Navigation Menu */}
       

         <div className={`space-y-2   overflow-hidden duration-500 ${mobileMenuOpen ? 'max-h-[85vh] pt-4' : 'max-h-0 pt-0'}`}>

          
          {/* About */}
          <div className='flex px-4 hover:bg-gray-300/20 justify-between items-center   hover:cursor-pointer' 
          onClick={()=>{navigate('/about');
          setMobileMenuOpen(isOpen=>!isOpen);
          handleDropDownButtonClick('');
          }} >
                <button data-dropdown-toggle="dropdownDivider" className="text-neutral-500 font-semibold rounded-lg text-md  py-2.5 text-center inline-flex items-center hover:cursor-pointer " type="button">About

            </button>
            {/* <svg className={`w-2.5 h-2.5 ms-3 transition-transform duration-800  ${dropdownButton === 'about' ? 'rotate-180' : ''}`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4" />
            </svg> */}

          </div>
          {/* Teams */}
          <div className='flex  px-4 hover:bg-gray-300/20 justify-between items-center hover:cursor-pointer' 
          onClick={()=>{navigate('/team');
          setMobileMenuOpen(isOpen=>!isOpen);
          handleDropDownButtonClick('');
          }} >
                <button data-dropdown-toggle="dropdownDivider" className="text-neutral-500 font-semibold rounded-lg text-md  py-2.5 text-center inline-flex items-center hover:cursor-pointer  " type="button">Teams

            </button>
            {/* <svg className={`w-2.5 h-2.5 ms-3 transition-transform duration-800  ${dropdownButton === 'about' ? 'rotate-180' : ''}`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4" />
            </svg> */}

          </div>
         
          <div className='flex  px-4 hover:bg-gray-300/20 justify-between items-center hover:cursor-pointer ' onClick={(event) => handleDropDownButtonClick('products')} >
                <button data-dropdown-toggle="dropdownDivider" className="text-neutral-500 font-semibold rounded-lg text-md  py-2.5 text-center inline-flex items-center  " type="button">Products

            </button>
            <svg className={`w-2.5 h-2.5 ms-3 transition-transform duration-800  ${dropdownButton === 'products' ? 'rotate-180' : ''}`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4" />
            </svg>

          </div>
          <div className={`z-10 px-4 rounded-lg w-full space-y-4 overflow-hidden transition-[max-height,opacity, transofrm] duration-800  ${dropdownButton == "products" ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            <h2 className='text-xl font-bold' >Our Products</h2>
            <div className='felx flex-col space-y-10'>
              <div className='space-y-2' onClick={() => handleDropdownClick('/product/b2b')} >
                <p className='text-md font-semibold'>B2B</p>
                <p className='text-md'>Accepts Payments  from 173+ countries with no local entities</p>
              </div>
              {/* <div className='space-y-2' onClick={() => handleDropdownClick('/product/b2c')}>
                <p className='text-md font-semibold' >B2C</p>
                <p className='text-md'>Accepts Payments  from 173+ countries with no local entities</p>
              </div>
              <div className='space-y-2' onClick={() => handleDropdownClick('/product/b2')}>
                <p className='text-md font-semibold'>B2</p>
                <p className='text-md'>Accepts Payments  from 173+ countries with no local entities</p>
              </div> */}
            </div>

          </div>

         
          <div className={`z-10 px-4 hover:bg-gray-300/20 rounded-lg w-full space-y-4 overflow-hidden transition-[max-height,opacity,transform] duration-800 ${dropdownButton == "Solutions" ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            <h2 className='text-xl font-bold' >Our Solutions</h2>
            <div className='felx flex-col space-y-10'>
              <div className='space-y-2' >
                <p className='text-md font-semibold'>use our api</p>
                <p className='text-md'>suitable for b2b and b2c</p>
              </div>
              {/* <div className='space-y-2'>
                  <p className='text-md font-semibold'>payment Gateway</p>
                  <p className='text-md'>Accepts Payments  from 173+ countries with no local entities</p>
                </div>
                <div className='space-y-2'>
                  <p className='text-md font-semibold'>payment Gateway</p>
                  <p className='text-md'>Accepts Payments  from 173+ countries with no local entities</p>
                </div> */}
            </div>
          </div>
          <div className='flex px-4 hover:bg-gray-300/20 justify-between items-center hover:cursor-pointer p-2' onClick={(event) => handleDropDownButtonClick('Developers')} >
            <button id="dropDownbutton3" data-dropdown-toggle="dropdownDivider" className="text-neutral-500    font-semibold rounded-lg text-md text-center inline-flex items-center " type="button">Developers

            </button>
            <svg className={`w-2.5 h-2.5 ms-3 transition-transform duration-500 ${dropdownButton === 'Developers' ? 'rotate-180' : ''}`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4" />
            </svg>
          </div>
          <div className={`z-10 px-4 rounded-lg w-full space-y-4 overflow-hidden transition-[max-height,opacity, transform] duration-800 ${dropdownButton == "Developers" ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            <h2 className='text-xl font-bold' >Our Dev API</h2>
            <div className='felx flex-col space-y-10'>
              <div className='space-y-2' >
                <p className='text-md font-semibold'>use our api</p>
                <p className='text-md'>suitable for Ecommerce and b2c</p>
              </div>

            </div>
          </div>

          {/* Contact */}
          <div className='flex px-4 hover:bg-gray-300/20 justify-between items-center hover:cursor-pointer' 
          onClick={()=>{navigate('/contact');
          setMobileMenuOpen(isOpen=>!isOpen);
          handleDropDownButtonClick('');
          }} >
                <button data-dropdown-toggle="dropdownDivider" className="text-neutral-500 font-semibold rounded-lg text-md  py-2.5 text-center inline-flex items-center hover:cursor-pointer" type="button">Contact

            </button>
         

          </div>

            {/* positition is mismatching */}
            <div className="w-full flex justify-center items-end bottom-4 left-0 ">
          <p className="text-md font-normal">© 2025 Insansa, All right reserved</p>
         </div>
       </div>
       </div>
  </div>
</>

  )
}

export default Navbar
