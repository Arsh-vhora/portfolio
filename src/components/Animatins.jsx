import React, { useEffect, useRef } from 'react'
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger"; 


export default function Animation() {
  const boxRef = useRef(null)
  const titleRef = useRef(null)

  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(titleRef.current, {
        x: "-150%",
        scrollTrigger: {
          trigger: boxRef.current,
          scroller: "body",
          // markers: true,
          start: "top 0%",
          end: "bottom -100%", //-100%
          pin: true,
          scrub: 2,
          anticipatePin: 1
        }
      })
    })
    return () => ctx.revert()
  },[])

  useEffect(()=>{
    document.body.style.overflowX = "hidden";

    return ()=>{
      document.body.style.overflowX="auto"
    }
  })


  return (
    // pin property will be used
    <div ref={boxRef} className='h-[20vh] w-full  '>
      <div>
      <h2 ref={titleRef} className='uppercase text-[20vw] px-[5vw] font-extrabold'>Overview</h2>
      </div>
    </div>
  )
}

