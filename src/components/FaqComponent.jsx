import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FAQ_ITEMS = [
  {
    id: 1,
    q: "How does this work?",
    a:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In sed tempor sem. Aenean vel turpis feugiat, ultricies metus at, consequat velit.",
  },
  {
    id: 2,
    q: "Can I use it for commercial projects?",
    a:
      "Yes, you can use it freely for personal or commercial purposes under the license terms.",
  },
  {
    id: 3,
    q: "How can I customize the styles?",
    a:
      "You can use inline styles, CSS, or Tailwind utility classes to make the FAQ match your brand.",
  },
  {
    id: 4,
    q: "What’s the current version?",
    a: "Current version is 1.2.1",
  },
];

export default function FaqComponent() {
  const containerRef = useRef(null);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
        },
      }
    );

    // animate rows on reveal
    const rows = el.querySelectorAll(".faq-row");
    gsap.set(rows, { opacity: 0, y: 20 });
    rows.forEach((row, i) => {
      gsap.to(row, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: i * 0.06,
        ease: "power2.out",
        scrollTrigger: {
          trigger: row,
          start: "top 92%",
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={containerRef}
      className="relative px-6 md:px-24 lg:px-48 py-16 bg-gradient-to-b from-blue-50 to-white overflow-hidden"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-blue-900">
        Got Questions? We’ve Got Answers.
      </h2>

      <div className="bg-white rounded-2xl shadow-lg p-4 md:p-8">
        <div className="space-y-3">
          {FAQ_ITEMS.map((it) => (
            <div
              key={it.id}
              className="faq-row border-b last:border-b-0"
            >
              <button
                aria-expanded={openId === it.id}
                aria-controls={`faq-panel-${it.id}`}
                onClick={() => toggle(it.id)}
                className="w-full text-left py-4 px-3 flex items-center justify-between"
              >
                <span className="text-lg font-medium text-gray-800">{it.q}</span>
                <svg
                  className={`h-5 w-5 transform transition-transform duration-200 ${
                    openId === it.id ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              <div
                id={`faq-panel-${it.id}`}
                className={`px-3 pb-4 overflow-hidden transition-all duration-300 ${
                  openId === it.id ? "max-h-96" : "max-h-0"
                }`}
              >
                <p className="text-gray-600">{it.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.06),transparent_70%)]" />
    </section>
  );
}
