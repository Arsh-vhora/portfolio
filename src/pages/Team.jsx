import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Ronak from "../assets/Ronak.jpg";
gsap.registerPlugin(ScrollTrigger);

const teamMembers = [
  {
    name: "Aarav Mehta",
    role: "Product Designer",
    image: Ronak,
    github: "#",
    linkedin: "#",
  },
  {
    name: "Sanya Kapoor",
    role: "Frontend Developer",
    image: Ronak,
    github: "https://github.com/harshvaidya04",
    linkedin: "#",
  },
  {
    name: "Rohan Patel",
    role: "Backend Engineer",
    image: "https://www.svgrepo.com/show/506667/person.svg",
    github: "#",
    linkedin: "#",
  },
  {
    name: "Neha Sharma",
    role: "Project Manager",
    image: "https://www.svgrepo.com/show/506667/person.svg",
    github: "#",
    linkedin: "#",
  },
];

export default function Team() {
  const cardsRef = useRef([]);
  const headerRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal to match landing/hero style
      gsap.fromTo(
        headerRef.current,
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }
      );

      // Decorative line reveal
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, opacity: 0 },
        { scaleY: 1, opacity: 1, duration: 0.8, delay: 0.15, transformOrigin: "top" }
      );

      // Cards staggered entrance using ScrollTrigger
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 40, autoAlpha: 0, scale: 0.98 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none reverse" },
            delay: i * 0.06,
          }
        );
      });
    });

    // separate hover listeners so we can clean them up explicitly
    const listeners = [];
    cardsRef.current.forEach((card) => {
      if (!card) return;
      const onEnter = () => {
        gsap.to(card, { y: -8, scale: 1.02, duration: 0.32, ease: "power2.out" });
        const overlay = card.querySelector(".card-overlay");
        const img = card.querySelector(".team-image");
        const underline = card.querySelector(".role-underline");
        overlay && gsap.to(overlay, { opacity: 1, duration: 0.28 });
        img && gsap.to(img, { scale: 1.06, duration: 0.45, ease: "power2.out" });
        underline && gsap.to(underline, { width: "100%", duration: 0.35, ease: "power2.out" });
      };
      const onLeave = () => {
        gsap.to(card, { y: 0, scale: 1, duration: 0.3, ease: "power2.out" });
        const overlay = card.querySelector(".card-overlay");
        const img = card.querySelector(".team-image");
        const underline = card.querySelector(".role-underline");
        overlay && gsap.to(overlay, { opacity: 0, duration: 0.28 });
        img && gsap.to(img, { scale: 1, duration: 0.45, ease: "power2.out" });
        underline && gsap.to(underline, { width: "0%", duration: 0.35, ease: "power2.out" });
      };
      card.addEventListener("mouseenter", onEnter);
      card.addEventListener("mouseleave", onLeave);
      listeners.push({ card, onEnter, onLeave });
    });

    return () => {
      // revert GSAP context (kills created tweens/ScrollTriggers)
      ctx.revert();
      // remove manual listeners
      listeners.forEach(({ card, onEnter, onLeave }) => {
        try {
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
        } catch (e) {
          // ignore if already removed or card is null
        }
      });
    };
  }, []);

  return (
    <div id="team" className="min-h-screen bg-gradient-to-b from-blue-50 to-white pt-20 pb-24 pt-32">
      <section className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <div ref={headerRef} className="mb-12 opacity-0">
          <div className="flex items-start gap-8">
            <div ref={lineRef} className="hidden md:flex flex-col items-center">
<div className="hidden md:block relative">
            <div className="w-1 h-32 bg-gradient-to-b from-gray-600 to-gray-600 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-600 rounded-full absolute -left-1 top-0"></div>
            <div className="w-3 h-3 bg-gray-600 rounded-full absolute -left-1 bottom-0"></div>
          </div>            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">Meet Our <span className="text-blue-600">Team</span></h2>
              <p className="text-gray-600 max-w-3xl">Talented individuals who bring diverse skills and a shared passion to build great products. We collaborate closely and move fast to deliver impact.</p>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {teamMembers.map((member, i) => (
              <article
                key={member.name + i}
                ref={(el) => (cardsRef.current[i] = el)}
                className="group relative bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer opacity-0 transform-gpu"
                aria-label={`${member.name} — ${member.role}`}
              >
                <div className="card-overlay absolute inset-0 bg-gradient-to-br from-blue-500/12 to-indigo-500/8 opacity-0 pointer-events-none z-10" />

                <div className="relative h-64 md:h-56 lg:h-64 overflow-hidden bg-gray-100">
                  <img src={member.image} alt={member.name} className="team-image w-full h-full object-cover transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/24 to-transparent" />
                </div>

                <div className="p-5 bg-white">
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">{member.name}</h3>
                  <div className="relative inline-block">
                    <p className="text-gray-600">{member.role}</p>
                    <div className="role-underline absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-300" />
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    <a
                      href={member.github || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${member.name}'s GitHub`}
                      className="text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors"
                    >
                      {/* GitHub icon */}
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
                        <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1-.02-1.96-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.67 1.25 3.32.96.1-.75.4-1.25.72-1.54-2.56-.29-5.26-1.28-5.26-5.72 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.15 1.18a10.86 10.86 0 012.87-.39c.97 0 1.95.13 2.87.39 2.18-1.49 3.14-1.18 3.14-1.18.63 1.57.24 2.73.12 3.02.73.81 1.18 1.84 1.18 3.1 0 4.45-2.71 5.42-5.29 5.7.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.21.66.79.55C20.71 21.39 24 17.08 24 12c0-6.27-5.23-11.5-12-11.5z" />
                      </svg>
                    </a>

                    <a
                      href={member.linkedin || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${member.name}'s LinkedIn`}
                      className="text-gray-600 hover:text-blue-700 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors"
                    >
                      {/* LinkedIn icon */}
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
                        <path d="M20.447 20.452H17.2v-5.569c0-1.328-.027-3.036-1.85-3.036-1.853 0-2.136 1.446-2.136 2.941v5.664H9.004V9h3.077v1.561h.044c.429-.81 1.478-1.664 3.043-1.664 3.254 0 3.855 2.143 3.855 4.927v6.667zM5.337 7.433a1.785 1.785 0 11.001-3.569 1.785 1.785 0 01-.001 3.569zM7.119 20.452H3.556V9h3.563v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                      </svg>
                    </a>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}