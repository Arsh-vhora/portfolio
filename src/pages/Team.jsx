import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const teamMembers = [
  {
    name: "Aarav Mehta",
    role: "Product Designer",
    image: "https://www.svgrepo.com/show/506667/person.svg",
  },
  {
    name: "Sanya Kapoor",
    role: "Frontend Developer",
    image: "https://www.svgrepo.com/show/506667/person.svg",
  },
  {
    name: "Rohan Patel",
    role: "Backend Engineer",
    image: "https://www.svgrepo.com/show/506667/person.svg",
  },
  {
    name: "Neha Sharma",
    role: "Project Manager",
    image: "https://www.svgrepo.com/show/506667/person.svg",
  },
];

export default function Team() {
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      const direction = i % 2 === 0 ? -100 : 100; // alternate left/right
      gsap.fromTo(
        card,
        { x: direction, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, []);

  return (
    <section className="bg-gray-50 py-20 px-6 md:px-32 mt-12">
      {/* Header Section */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="flex gap-8 items-start">
          {/* Vertical Line Decoration */}
          <div className="hidden md:block relative">
            <div className="w-1 h-32 bg-gradient-to-b from-gray-600 to-gray-600 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-600 rounded-full absolute -left-1 top-0"></div>
            <div className="w-3 h-3 bg-gray-600 rounded-full absolute -left-1 bottom-0"></div>
          </div>
          
          {/* Content */}
          <div className="flex-1">
            <h2 className="text-5xl font-bold text-gray-800 mb-6">Meet Our Team</h2>
            <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">
              Behind every great product is an incredible team. Our talented individuals bring diverse skills, 
              unique perspectives, and shared passion to create solutions that make a real difference. 
              Get to know the people driving innovation and collaboration forward.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 max-w-6xl mx-auto px-4 md:px-0">
        {teamMembers.map((member, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className="bg-white shadow-lg rounded-2xl overflow-hidden transform transition-transform hover:-translate-y-2 hover:shadow-xl"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
              <p className="text-indigo-600 mt-2 font-medium">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}