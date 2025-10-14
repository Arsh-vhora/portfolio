import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import Ronak from "../assets/Ronak.jpg"

const teamMembers = [
  {
    id: 1,
    name: "Ronak Patel",
    role: "Full Stack Developer",
    expertise: "MERN Stack Developer",
    description: "Expert in building full-stack web applications using MongoDB, Express.js, React, and Node.js.",
    image: Ronak
  },
  {
    id: 2,
    name: "John Doe",
    role: "UI/UX Designer",
    expertise: "Design Expert",
    description: "Specialized in creating intuitive and engaging user interfaces with modern design principles.",
    image: Ronak
  },
  {
    id: 3,
    name: "Jane Smith",
    role: "Backend Developer",
    expertise: "Backend Specialist",
    description: "Focused on building robust and scalable server-side applications with modern technologies.",
    image: Ronak
  },
  {
    id: 4,
    name: "Mike Johnson",
    role: "Mobile Developer",
    expertise: "Mobile App Expert",
    description: "Experienced in developing cross-platform mobile applications with latest frameworks.",
    image: Ronak
  },
  {
    id: 5,
    name: "Sarah Wilson",
    role: "DevOps Engineer",
    expertise: "Cloud Infrastructure",
    description: "Specializes in cloud infrastructure, CI/CD pipelines, and automated deployment processes.",
    image: Ronak
  },
  {
    id: 6,
    name: "Alex Chen",
    role: "AI/ML Engineer",
    expertise: "Machine Learning",
    description: "Expert in developing and deploying machine learning models and AI solutions.",
    image: Ronak
  }
];

export default function Team() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const contentRef = useRef(null);
  const carouselRef = useRef(null);
  const animationRef = useRef(null);

  // Initialize card refs and setup rotation animation
  useEffect(() => {
    // Initialize array with the correct length
    cardRefs.current = new Array(teamMembers.length).fill(null);

    // Create rotation animation
    const startRotation = () => {
      if (!isPaused && carouselRef.current) {
        // Calculate total width of all members (including the extra first member at end)
        const itemWidth = 176; // 144px (w-36) + 32px (gap-8)
        const totalWidth = itemWidth * (teamMembers.length + 1); // +1 for the extra first member

        animationRef.current = gsap.to(carouselRef.current, {
          x: -totalWidth,
          duration: teamMembers.length * 3, // 3 seconds per member
          ease: "none",
          repeat: -1,
          onUpdate: () => {
            // Calculate progress and update current index
            const progress = Math.abs(gsap.getProperty(carouselRef.current, "x"));
            const currentSlide = Math.floor((progress / totalWidth) * teamMembers.length) % teamMembers.length;
            
            if (currentSlide !== currentIndex) {
              const tl = gsap.timeline();
              
              // Animate previous image down
              tl.to(cardRefs.current[currentIndex], {
                scale: 1,
                opacity: 0.7,
                duration: 0.4,
                ease: "power2.out"
              }, 0);
              
              // Animate new image up
              tl.to(cardRefs.current[currentSlide], {
                scale: 1.25,
                opacity: 1,
                duration: 0.4,
                ease: "back.out(1.7)"
              }, 0);

              // Update content
              tl.to(contentRef.current, {
                y: 20,
                opacity: 0,
                duration: 0.3,
                ease: "power2.in"
              }, 0)
              .to(contentRef.current, {
                y: 0,
                opacity: 1,
                duration: 0.5,
                ease: "power3.out",
                delay: 0.2
              });

              setCurrentIndex(currentSlide);
            }
          },
          onRepeat: () => {
            // Reset position and current index at the end of each cycle
            gsap.set(carouselRef.current, { x: 0 });
            setCurrentIndex(0);
            
            // Reset the visual state of all images
            cardRefs.current.forEach((card, index) => {
              gsap.to(card, {
                scale: index === 0 ? 1.25 : 1,
                opacity: index === 0 ? 1 : 0.7,
                duration: 0.4,
                ease: "power2.out"
              });
            });

            // Reset content display
            gsap.to(contentRef.current, {
              y: 20,
              opacity: 0,
              duration: 0.3,
              ease: "power2.in",
              onComplete: () => {
                gsap.to(contentRef.current, {
                  y: 0,
                  opacity: 1,
                  duration: 0.5,
                  ease: "power3.out"
                });
              }
            });
          }
        });
      }
    };

    startRotation();

    return () => {
      if (animationRef.current) {
        animationRef.current.kill();
      }
    };
  }, [isPaused]);

  // Handle navigation
  const navigate = (direction) => {
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % teamMembers.length
      : (currentIndex - 1 + teamMembers.length) % teamMembers.length;

    const tl = gsap.timeline();

    // Animate profile images
    cardRefs.current.forEach((card, index) => {
      if (index === currentIndex) {
        tl.to(card, {
          scale: 1,
          opacity: 0.7,
          duration: 0.4,
          ease: "power2.out"
        }, 0);
      }
      else if (index === newIndex) {
        tl.to(card, {
          scale: 1.25,
          opacity: 1,
          duration: 0.4,
          ease: "back.out(1.7)"
        }, 0);
      }
    });

    // Animate content
    tl.to(contentRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in"
    }, 0)
    .to(contentRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.5,
      ease: "power3.out",
      delay: 0.2
    });

    setCurrentIndex(newIndex);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
          Our Expert Team
        </h2>

        <div className="flex items-center justify-center gap-8" ref={containerRef}>
          {/* Prev Button */}
          <button
            onClick={() => {
              setIsPaused(true);
              if (animationRef.current) {
                animationRef.current.pause();
              }
              navigate('prev');
              setTimeout(() => setIsPaused(false), 5000);
            }}
            onMouseEnter={() => {
              setIsPaused(true);
              if (animationRef.current) {
                animationRef.current.pause();
              }
            }}
            onMouseLeave={() => setIsPaused(false)}
            className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Team Members */}
          <div className="flex-1 max-w-4xl overflow-hidden">
            <div className="relative">
              {/* Member Images */}
              <div className="overflow-hidden mb-16">
                <div ref={carouselRef} className="flex gap-8" style={{ width: 'max-content', padding: '0 20px' }}>
                  {[...teamMembers, ...teamMembers, teamMembers[0]].map((member, index) => (
                    <div key={`${member.id}-${index}`} className="py-8">
                      <div
                        ref={el => cardRefs.current[index % teamMembers.length] = el}
                        className={`w-36 h-36 rounded-full overflow-hidden cursor-pointer transition-transform duration-300 shadow-lg transform
                          ${index % teamMembers.length === currentIndex ? 'scale-125 ring-4 ring-blue-500' : 'opacity-70 hover:opacity-100'}`}
                        onClick={() => {
                          const memberIndex = index % teamMembers.length;
                          if (memberIndex !== currentIndex) {
                            setIsPaused(true);
                            if (animationRef.current) {
                              animationRef.current.pause();
                            }

                            const tl = gsap.timeline();
                            tl.to(cardRefs.current[currentIndex], {
                              scale: 1,
                              opacity: 0.7,
                              duration: 0.4,
                              ease: "power2.out"
                            }, 0)
                            .to(cardRefs.current[memberIndex], {
                              scale: 1.25,
                              opacity: 1,
                              duration: 0.4,
                              ease: "back.out(1.7)"
                            }, 0)
                            .to(contentRef.current, {
                              y: 20,
                              opacity: 0,
                              duration: 0.3,
                              ease: "power2.in"
                            }, 0)
                            .to(contentRef.current, {
                              y: 0,
                              opacity: 1,
                              duration: 0.5,
                              ease: "power3.out",
                              delay: 0.2
                            });

                            setCurrentIndex(memberIndex);
                            setTimeout(() => setIsPaused(false), 5000);
                          }
                        }}
                        onMouseEnter={() => {
                          setIsPaused(true);
                          if (animationRef.current) {
                            animationRef.current.pause();
                          }
                        }}
                        onMouseLeave={() => setIsPaused(false)}
                      >
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Member Details */}
              <div 
                ref={contentRef}
                className="text-center bg-white rounded-xl shadow-lg p-8"
              >
                <h3 className="text-3xl font-bold text-gray-800 mb-2">
                  {teamMembers[currentIndex].name}
                </h3>
                <p className="text-blue-600 font-semibold text-xl mb-2">
                  {teamMembers[currentIndex].role}
                </p>
                <p className="text-purple-600 font-medium mb-4">
                  {teamMembers[currentIndex].expertise}
                </p>
                <p className="text-gray-600">
                  {teamMembers[currentIndex].description}
                </p>
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={() => {
              setIsPaused(true);
              if (animationRef.current) {
                animationRef.current.pause();
              }
              navigate('next');
              setTimeout(() => setIsPaused(false), 5000);
            }}
            onMouseEnter={() => {
              setIsPaused(true);
              if (animationRef.current) {
                animationRef.current.pause();
              }
            }}
            onMouseLeave={() => setIsPaused(false)}
            className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}