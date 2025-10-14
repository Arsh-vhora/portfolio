import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Award, Linkedin } from 'lucide-react';
import Ronak from "../assets/Ronak.jpg";

const teamMembers = [
  {
    id: 1,
    name: "Ronak Patel",
    role: "Full Stack Developer",
    specialty: "Backend Developer",
    gradient: "from-orange-400 via-pink-400 to-blue-600",
    image: Ronak,
    linkedin: "https://www.linkedin.com/in/patel-ronak27/"
  },
 
  {
    id: 2,
    name: "Ash Ghaemi",
    role: "Growth Marketing Lead",
    specialty: "ex-Investor",
    gradient: "from-pink-500 via-orange-400 to-blue-600",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ash",
    linkedin: "https://www.linkedin.com/in/ash-ghaemi/"
  },
  {
    id: 3,
    name: "Jacob Van",
    role: "Growth Marketing",
    specialty: "Creator (Youtuber)",
    gradient: "from-blue-400 via-cyan-400 to-blue-600",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jacob",
    linkedin: "https://www.linkedin.com/in/jacob-van/"
  },
  {
    id: 4,
    name: "Baljit Singh",
    role: "SDE",
    specialty: "Backend Developer",
    gradient: "from-purple-500 via-pink-500 to-blue-500",
    image: "",//https://thebaljitsingh.netlify.app/assets/baljit-CWxbJFD8.jpg
    linkedin: "https://www.linkedin.com/in/stas-khorunzhyi/"
  },
  {
    id: 5,
    name: "Maebeam",
    role: "Software Engineer",
    specialty: "Early Team (Contributor)",
    gradient: "from-gray-400 via-purple-400 to-blue-600",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mae",
    linkedin: "#"
  },
  {
    id: 6,
    name: "Sarah Chen",
    role: "Product Designer",
    specialty: "UX/UI Expert",
    gradient: "from-green-400 via-teal-400 to-blue-500",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    linkedin: "https://www.linkedin.com/in/sarah-chen/"
  },
   
];

export default function TeamCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState([0, 1, 2, 3, 4]);
  const carouselRef = useRef(null);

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
  };

  const handlePrev = () => {
    const newIndex = (currentIndex - 1 + teamMembers.length) % teamMembers.length;
    setCurrentIndex(newIndex);
    updateVisibleCards(newIndex);
  };

  useEffect(() => {
    updateVisibleCards(0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 flex items-center justify-center p-8 relative">
      
      {/* Navigation Buttons on Left Side */}
      <div className="absolute left-8 top-1/2 transform -translate-y-1/2 flex flex-col gap-4 z-20">
        <button
          onClick={handlePrev}
          className="bg-white rounded-xl p-3 hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110"
          aria-label="Previous"
        >
          <ChevronLeft className="w-6 h-6 text-gray-800" />
        </button>

        <button
          onClick={handleNext}
          className="bg-white rounded-xl p-3 hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110"
          aria-label="Next"
        >
          <ChevronRight className="w-6 h-6 text-gray-800" />
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl w-full">
        {/* Team Cards Carousel */}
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
                  className={`flex-shrink-0 transition-all duration-500 ${
                    isCenter ? "scale-100 opacity-100" : "scale-90 opacity-60"
                  }`}
                  style={{ width: "280px" }}
                >
                  <div
                    className={`bg-black/40 ${member.gradient} rounded-3xl p-8 shadow-2xl h-96 flex flex-col items-center justify-between relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-black opacity-10"></div>

                    {/* Avatar */}
                    <div className="relative z-10 w-48 h-48 rounded-3xl overflow-hidden bg-white/20 backdrop-blur-sm shadow-xl">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="relative z-10 text-center">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <Award className="w-5 h-5 text-white" />
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-blue-400 transition"
                        >
                          <Linkedin className="w-5 h-5 text-white" />
                        </a>
                      </div>

                      <h3 className="text-white font-bold text-xl mb-1">
                        {member.role}
                      </h3>
                      <p className="text-white text-2xl font-bold mb-1">
                        {member.name}
                      </p>
                      <p className="text-white/90 text-sm">
                        [ {member.specialty} ]
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center gap-2 mt-12">
          {teamMembers.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "w-16 bg-yellow-400"
                  : "w-8 bg-gray-600"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
