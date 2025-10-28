import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";


gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const text1 = text1Ref.current;
      const text2 = text2Ref.current;
      const para = containerRef.current.querySelector(".text2");
      const button = containerRef.current.querySelector(".explr");

      // ---------- SPLIT FIRST LINE ----------
      const chars1 = text1.textContent.split("");
      text1.innerHTML = chars1
        .map((ch) => `<span class='char1 inline-block'>${ch === " " ? "&nbsp;" : ch}</span>`)
        .join("");

      // // ---------- SPLIT SECOND LINE ----------
      // const chars2 = text2.textContent.split("");
      // text2.innerHTML = chars2
      //   .map((ch) => `<span class='char2 inline-block'>${ch === " " ? "&nbsp;" : ch}</span>`)
      //   .join("");


      const split2 = new SplitType(text2, { types: "lines" });


      // ---------- TIMELINE ----------
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      // 1️⃣ First line animation (character fade-up)
      tl.fromTo(
        text1.querySelectorAll(".char1"),
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.03,
        }
      );

      // 2️⃣ Second line animation (same style as first line)
         tl.from(split2.lines, {
        rotationX: -100,
        transformOrigin: "50% 50% -160px",
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.25,
      }, "-=0.2");

      // 3️⃣ Paragraph fade-up
      tl.fromTo(
        para,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.1"
      );

      // 4️⃣ Button fade-up (keep your existing style, just animate in)
      tl.fromTo(
        button,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.3"
      );

      return () => {
        split2.revert();
      };
      
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="flex flex-col h-screen" style={{ fontFamily: "Roboto, sans-serif" }}>
      <section
        ref={containerRef}
        className="relative overflow-hidden flex flex-col h-full items-center justify-center text-center px-4"
      >
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight mb-4 md:px-24 selection:bg-black selection:text-white">
          <span ref={text1Ref}>Building next Generation Projects</span>
          <br />
          <span ref={text2Ref}>
            with <span className="inline-block relative z-10 text-white after:content-[''] after:-z-10 after:absolute after:inset-0 after:w-full after:h-full after:bg-blue-400 after:-skew-10">AI</span> powering <span className=" ">Insansa Tech</span>
          </span>
        </h1>

        {/* Paragraph */}
        <p className="text2 text-gray-600 max-w-2xl mb-8 text-lg md:text-xl selection:bg-black selection:text-white">
          Empowering innovation with modern technology solutions — we build products that transform
          ideas into impactful digital experiences.
        </p>

        {/* Button (keep styling exactly as you have it) */}
        <button
          href="#"
          className="explr button 
        
          "
          style={{ "--clr": "#1f1d1d",}}

        >
          
          <span className="button__icon-wrapper ">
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
      </section>
    </div>
  );
}
