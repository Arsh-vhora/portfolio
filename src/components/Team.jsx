import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, Award, Linkedin } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Ronak from "../assets/Ronak.jpg";

gsap.registerPlugin(ScrollTrigger);

const teamMembers = [
  {
    id: 1,
    name: "Ronak Patel",
    role: "Full Stack Developer",
    specialty: "Backend Developer",
    image: Ronak,
    linkedin: "https://www.linkedin.com/in/patel-ronak27/",
  },
  {
    id: 2,
    name: "Ash Ghaemi",
    role: "Growth Marketing Lead",
    specialty: "ex-Investor",
    image: 'https://plus.unsplash.com/premium_photo-1760428410219-8b764bb4562f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764',
    linkedin: "https://www.linkedin.com/in/ash-ghaemi/",
  },
  {
    id: 3,
    name: "Jacob Van",
    role: "Growth Marketing",
    specialty: "Creator (Youtuber)",
    image: "https://plus.unsplash.com/premium_photo-1760428410219-8b764bb4562f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764",
    linkedin: "https://www.linkedin.com/in/jacob-van/",
  },
  {
    id: 4,
    name: "Baljit Singh",
    role: "Software Engineer",
    specialty: "Backend Developer",
    image: Ronak,
    linkedin: "https://www.linkedin.com/in/stas-khorunzhyi/",
  },
  {
    id: 5,
    name: "Sarah Chen",
    role: "Product Designer",
    specialty: "UX/UI Expert",
    image: "https://plus.unsplash.com/premium_photo-1760428410219-8b764bb4562f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764",
    linkedin: "https://www.linkedin.com/in/sarah-chen/",
  },
];

export default function TeamCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState([0, 1, 2, 3, 4]);
  const carouselRef = useRef(null);

  // Visible card update
  const updateVisibleCards = (index) => {
    const visible = [];
    for (let i = 0; i < 5; i++) {
      visible.push((index + i) % teamMembers.length);
    }
    setVisibleCards(visible);
  };

  const handleNext = () => {
    const newIndex = (currentIndex + 1) % teamMembers.length;
    setCurrentIndex(newIndex);
    updateVisibleCards(newIndex);
    gsap.fromTo(
      ".team-card",
      { x: 60, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
    );
  };

  const handlePrev = () => {
    const newIndex =
      (currentIndex - 1 + teamMembers.length) % teamMembers.length;
    setCurrentIndex(newIndex);
    updateVisibleCards(newIndex);
    gsap.fromTo(
      ".team-card",
      { x: -60, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
    );
  };

  useEffect(() => {
    updateVisibleCards(0);

    gsap.fromTo(
      ".team-section",
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".team-section",
          start: "top 85%",
        },
      }
    );
  }, []);

  return (
    <section className="team-section relative min-h-screen bg-white flex items-center justify-center px-12 py-20">
      {/* Left Navigation */}
      <div className="absolute left-22 top-1/2 transform -translate-y-1/2 flex flex-col gap-4 z-20">
        <button
          onClick={handlePrev}
          className="bg-white border border-gray-200 rounded-xl p-3 hover:bg-blue-50 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-110"
        >
          <ChevronLeft className="w-6 h-6 text-blue-800" />
        </button>
        <button
          onClick={handleNext}
          className="bg-white border border-gray-200 rounded-xl p-3 hover:bg-blue-50 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-110"
        >
          <ChevronRight className="w-6 h-6 text-blue-800" />
        </button>
      </div>

      {/* Carousel */}
      <div className="max-w-6xl w-full">
        <h2 className="text-center text-4xl md:text-5xl font-bold text-blue-900 mb-12">
          Meet Our Team
        </h2>

        <div className="relative overflow-hidden">
          <div
            ref={carouselRef}
            className="flex gap-6 transition-transform duration-500 ease-out justify-center"
          >
            {visibleCards.map((memberIndex, idx) => {
              const member = teamMembers[memberIndex];
              const isCenter = idx === 2;

              return (
                <div
                  key={`${member.id}-${idx}`}
                  className={`team-card flex-shrink-0 transition-all duration-500 ${
                    isCenter ? "scale-100 opacity-100" : "scale-90 opacity-60"
                  }`}
                  style={{ width: "260px" }}
                >
                  <div className="relative bg-white border border-gray-200 rounded-2xl shadow-xl p-6 h-96 flex flex-col items-center justify-between transition-transform duration-300 hover:scale-[1.03]">
                    {/* Avatar */}
                    <div className="relative z-10 w-40 h-40 rounded-2xl overflow-hidden border border-gray-200 shadow-md">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="relative z-10 text-center">
                      <div className="flex items-center justify-center gap-3 mb-2">
                        <Award className="w-5 h-5 text-blue-600" />
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-blue-600 transition"
                        >
                          <Linkedin className="w-5 h-5 text-gray-600 hover:text-blue-600" />
                        </a>
                      </div>
                      <h3 className="text-gray-800 font-semibold text-lg">
                        {member.role}
                      </h3>
                      <p className="text-blue-800 font-bold text-2xl">
                        {member.name}
                      </p>
                      <p className="text-gray-500 text-sm mt-1">
                        [ {member.specialty} ]
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {teamMembers.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === currentIndex ? "w-16 bg-blue-600" : "w-8 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
