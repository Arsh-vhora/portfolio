import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BackgroundGradientAnimation } from "./BackgroundGradientAnimation";

export default function Animation() {
  const boxRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        x: "-100%",
        scrollTrigger: {
          trigger: boxRef.current,
          scroller: "body",
          start: "top 50%",
          end: "bottom 50%",
          scrub: 1.5,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.body.style.overflowX = "hidden";
    return () => {
      document.body.style.overflowX = "auto";
    };
  }, []);

  return (
    <div className="flex flex-col bg-white">
    
      {/* Animated Headline */}
      <div
        ref={boxRef}
        className="h-[30vh] w-full flex items-center justify-center bg-white overflow-hidden"
      >
        <h2
          ref={titleRef}
          className="uppercase text-[12vw] md:text-[10vw] px-[5vw] font-extrabold whitespace-nowrap text-gray-900"
        >
          Our Expertise
        </h2>
      </div>

   
      {/* Portfolio Showcase */}
      <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6 py-20">
        <div className="max-w-6xl w-full space-y-12">
          <div className="text-center space-y-4">
            <h3 className="text-4xl font-bold text-gray-900">Recent Projects</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Showcasing our commitment to quality and innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "E-Commerce Platform",
                category: "Web Application",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
              },
              {
                title: "Brand Identity",
                category: "Design System",
                image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80"
              },
              {
                title: "Mobile Experience",
                category: "App Development",
                image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80"
              },
              {
                title: "Analytics Dashboard",
                category: "Data Visualization",
                image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
              }
            ].map((project, index) => (
              <div
                key={index}
                className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                  <p className="text-blue-300 text-sm font-medium mb-1">
                    {project.category}
                  </p>
                  <h4 className="text-white text-2xl font-bold">
                    {project.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* CTA Section */}
     
 <div className="min-h-[500px] flex items-center justify-center bg-[#f6f7fa]">
      <BackgroundGradientAnimation />
    </div>    </div>
  );
}