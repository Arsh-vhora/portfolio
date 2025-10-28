import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const containerRef = useRef(null);

  useEffect(() => {
    const elements = containerRef.current.querySelectorAll(".fade-up");

    gsap.fromTo(
      elements,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-white text-gray-800 py-32 px-6 md:px-20">
      {/* Section Header */}
      <div className="text-center mb-12 fade-up">
        <h2 className="text-4xl font-bold tracking-wide text-gray-900 mb-3">
          About Insansa
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
      </div>

      {/* Content Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Image Section */}
        <div className="fade-up">
          <img
            src="https://www.fast2sms.com/landing/Fast2SMS-Office-New.jpg"
            alt="Insansa Office"
            className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
          />
        </div>

        {/* Info Section */}
        <div className="space-y-4 fade-up">
          <ul className="space-y-3 text-lg">
            <li>
              <span className="font-semibold text-blue-700">Established:</span>{" "}
              21 July, 2011
            </li>
            <li>
              <span className="font-semibold text-blue-700">Founder:</span>{" "}
              John Doe
            </li>
            <li>
              <span className="font-semibold text-blue-700">Headquarters:</span>{" "}
              New Delhi, India
            </li>
            <li>
              <span className="font-semibold text-blue-700">Specialization:</span>{" "}
              Enterprise Communication Solutions
            </li>
            <li>
              <span className="font-semibold text-blue-700">Mission:</span>{" "}
              Empowering businesses with reliable and fast communication tools.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
