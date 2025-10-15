import React, { useEffect, useRef } from "react";
import Faq from "react-faq-component";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const data = {
  title: "Frequently Asked Questions",
  rows: [
    {
      title: "How does this work?",
      content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
        In sed tempor sem. Aenean vel turpis feugiat, ultricies metus at, consequat velit.`,
    },
    {
      title: "Can I use it for commercial projects?",
      content:
        "Yes, you can use it freely for personal or commercial purposes under the license terms.",
    },
    {
      title: "How can I customize the styles?",
      content: `You can use inline styles, CSS, or Tailwind utility classes to make the FAQ match your brand.`,
    },
    {
      title: "What’s the current version?",
      content: <p>Current version is <strong>1.2.1</strong></p>,
    },
  ],
};

const styles = {
  titleTextColor: "#1e3a8a", // blue-800
  rowTitleColor: "#1e40af", // blue-900
  rowContentColor: "#374151", // gray-700
  arrowColor: "#1e40af",
};

const config = {
  animate: true,
  tabFocus: true,
};

export default function FaqComponent() {
  const faqRef = useRef(null);

  useEffect(() => {
    const el = faqRef.current;

    // Animate container fade-in
    gsap.fromTo(
      el,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
        },
      }
    );

    // Animate each FAQ row in sequence
    gsap.utils.toArray(".faq-row").forEach((row, i) => {
      gsap.fromTo(
        row,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: row,
            start: "top 90%",
          },
        }
      );
    });
  }, []);

  return (
    <section
      ref={faqRef}
      className="relative px-6 md:px-24 lg:px-48 py-16 bg-gradient-to-b from-blue-50 to-white overflow-hidden"
    >
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-blue-900">
        Got Questions? We’ve Got Answers.
      </h2>

      <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
        <Faq data={data} styles={styles} config={config} />
      </div>

      {/* Subtle background animation */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.1),transparent_70%)]" />
    </section>
  );
}
