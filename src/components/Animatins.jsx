import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BackgroundGradientAnimation } from "./BackgroundGradientAnimation";
import { Link } from "react-router-dom";

export default function Animation() {
  const boxRef = useRef(null);
  const titleRef = useRef(null);

  const slugify = (str) =>
    str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        x: "-100%",
        scrollTrigger: {
          trigger: boxRef.current,
          // markers:1,
          scroller: "body",
          start: "top 80%",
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
    <div className="flex flex-col bg-white mb-12">
    
      {/* Animated Headline */}
      <div
        ref={boxRef}
        className="h-[30vh] w-full flex items-center justify-center bg-white overflow-hidden"
      >
        <h2
          ref={titleRef}
          className="uppercase text-[12vw] md:text-[10vw] px-[5vw] font-extrabold whitespace-nowrap text-gray-900"
        >
          Our Projects
        </h2>
      </div>

   
      {/* Portfolio Showcase */}
      <div className="min-h-screen flex flex-col items-center justify-center px-6 ">
        <div className="max-w-6xl space-y-8 w-full ">
          <div className="text-center ">
            {/* <h3 className="text-4xl font-bold text-gray-900">Recent Projects</h3> */}
            <p className="text-gray-600 max-w-2xl mx-auto">
              Showcasing our commitment to quality and innovation
            </p>
          </div>

          {(() => {
            const items = [
              {
                title: "E-Commerce Platform",
                category: "Web Application",
                image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
                description:
                  "Modern storefront with cart, checkout, and admin dashboard. Built for speed and conversion.",
                timeline: "Q1–Q2 2025",
                role: "Design, Frontend, Integrations",
                tech: ["React", "Tailwind", "Stripe", "GSAP"],
                link: "#",
              },
              {
                title: "Brand Identity",
                category: "Design System",
                video:
                  "https://nysqpplgplawtciouzwz.supabase.co/storage/v1/object/public/landing-page/profile_demo/profile_demo_website.webm",
                description:
                  "Scalable tokens, typography, and components to keep your product consistent across platforms.",
                timeline: "6 Weeks",
                role: "Design System, Guidelines",
                tech: ["Figma", "Tokens", "Docs"],
                link: "#",
              },
              {
                title: "Mobile Experience",
                category: "App Development",
                image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&q=80",
                description:
                  "Native-feel mobile app UX with offline support, push notifications, and analytics.",
                timeline: "Ongoing",
                role: "UI/UX, React Native",
                tech: ["React Native", "Expo", "Redux"],
                link: "#",
              },
              {
                title: "Analytics Dashboard",
                category: "Data Visualization",
                image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&q=80",
                description:
                  "Real-time KPIs, drill-down charts, and sharable reports for data-driven teams.",
                timeline: "8 Weeks",
                role: "Frontend, Charts",
                tech: ["React", "D3", "Tailwind"],
                link: "#",
              },
              {
                title: "Marketing Website",
                category: "Web Design",
                image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80",
                description:
                  "A/B tested landing pages optimized for lead generation and SEO.",
                timeline: "4 Weeks",
                role: "Design, Development",
                tech: ["Next.js", "Tailwind", "Vercel"],
                link: "#",
              },
              {
                title: "Client Portal",
                category: "SaaS Platform",
                image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&q=80",
                description:
                  "Secure portal for client onboarding, support tickets, and document exchange.",
                timeline: "12 Weeks",
                role: "Full-stack",
                tech: ["React", "Node", "Postgres"],
                link: "#",
              },
            ];
            return (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {items.map((project, index) => (
                  <div
                    key={index}
                    className="group relative rounded-2xl overflow-hidden bg-white ring-1 ring-black/5 shadow-sm transition-all duration-300 transform-gpu will-change-transform hover:-translate-y-1 hover:shadow-2xl hover:ring-blue-200/60"
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-64 md:h-80 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : project.video ? (
                      <video
                        className="w-full h-64 md:h-80 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        src={project.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                    ) : null}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <div>
                        <p className="text-blue-200 text-xs md:text-sm font-medium mb-1">
                          {project.category}
                        </p>
                        <h4 className="text-white text-xl md:text-2xl font-bold">
                          {project.title}
                        </h4>
                      </div>
                      <Link
                        to={`/project/${slugify(project.title)}`}
                        state={{ project }}
                        className="opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200 px-4 py-2 rounded-full bg-white text-black text-sm font-semibold shadow"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      </div>

    </div>
  );
}