import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from "gsap/ScrollTrigger"; 

export default function TextAnimations() {
  const titleRef = useRef();
  const mainRef = useRef();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const h1Text = titleRef.current;

      // Split text into spans
      const splittedText = h1Text.textContent.split("");
      h1Text.innerHTML = splittedText.map((ch, idx) => {

        return (`<span class='inline-block ${idx+1>Math.floor(splittedText.length/2)?'a':'b'} '>${ch}</span>`)
      }).join("");

      // Animate characters on scroll
      gsap.from(h1Text.querySelectorAll("span.a"), {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",   // when the top of the element hits 80% of the viewport
          end: "top 50%",
          toggleActions: "play none none reverse", // play when entering, reverse when leaving
          // markers: true,
        },
        y: 80,
        duration: 0.4,
        delay:0.5,
        stagger: 0.15,
        opacity: 0,
        // ease: "power3.out"
      });

       gsap.from(h1Text.querySelectorAll("span.b"), {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",   // when the top of the element hits 80% of the viewport
          end: "top 50%",
          toggleActions: "play none none reverse", // play when entering, reverse when leaving
          // markers: true,
        },
        y: 80,
        duration: 0.4,
        delay:0.5,
        stagger: 0.15,
        opacity: 0,
        // ease: "power3.out"
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="h-[100vh] flex justify-center items-center">
      <h2 ref={titleRef} className="text-[19vw] font-bold inline-block">
        SPACEBAR
      </h2>
    </div>
  );
}
