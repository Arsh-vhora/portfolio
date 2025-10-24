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
    <section className="bg-gray-50 py-20 px-32 mt-12">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          A passionate group of professionals dedicated to creating amazing digital experiences.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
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
