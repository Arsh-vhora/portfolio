import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '8+', label: 'Years of Experience' },
  { value: '150+', label: 'Projects Completed' },
  { value: '100+', label: 'Clients Served' },
  { value: '25+', label: 'Team Members' },
]

const WorkExperiance = () => {
  const containerRef = useRef(null)
  const headingRef = useRef(null)
  const paraRefs = useRef([])
  const statRefs = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Main container animation
      const mainTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "center center",
          toggleActions: "play none none reverse",
          markers: false // Set to true for debugging
        }
      });

      // Heading animation
      mainTl.from(headingRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
      })
      // Paragraphs animation
      .from(paraRefs.current, {
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.4");

      // Stats container animation
      const statsContainer = containerRef.current.querySelector('.grid-cols-2');
      mainTl.from(statsContainer, {
        opacity: 0,
        duration: 0.5
      }, "-=0.3");

      // Stats animations
      statRefs.current.forEach((stat, index) => {
        const valueEl = stat.querySelector('.stat-value');
        const value = stats[index].value;
        const endNum = parseInt(value);
        
        // Create ScrollTrigger for each stat
        ScrollTrigger.create({
          trigger: stat,
          start: "top 80%",
          once: true,
          onEnter: () => {
            // Fade in animation
            gsap.fromTo(stat, 
              { y: 30, opacity: 0 },
              { 
                y: 0, 
                opacity: 1, 
                duration: 0.6,
                ease: "power2.out",
                delay: index * 0.1
              }
            );

            // Counting animation
            gsap.fromTo(valueEl,
              { innerText: 0 },
              {
                innerText: endNum,
                duration: 2,
                ease: "power2.out",
                snap: { innerText: 1 },
                delay: index * 0.1 + 0.3,
                onUpdate: function() {
                  if (value.includes('+')) {
                    valueEl.innerText = Math.ceil(this.targets()[0].innerText) + '+';
                  }
                }
              }
            );
          }
        });

        // Simple hover effect
        stat.addEventListener("mouseenter", () => {
          gsap.to(stat, {
            y: -5,
            duration: 0.2,
            ease: "power2.out"
          });
        });

        stat.addEventListener("mouseleave", () => {
          gsap.to(stat, {
            y: 0,
            duration: 0.2,
            ease: "power2.out"
          });
        });
      });

      // Background parallax effect
      gsap.to(containerRef.current.querySelector('.bg-gradient-to-b'), {
        backgroundPosition: "50% 100%",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative w-full py-20 overflow-hidden perspective-1000 px-4 md:px-2"
      aria-label="Work & About section"
    >
      {/* Background gradient with overlay effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white" />
      {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.25),transparent_50%)]" /> */}
      {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.25),transparent_60%)]" /> */}
      <div id="about" className="sr-only" />

      <div className="relative max-w-7xl mx-auto  z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left column - heading + paragraphs */}
          <div className="text-left">
            <h2
              ref={headingRef}
              className="text-4xl md:text-5xl font-extrabold leading-snug text-black mb-6"
            >
              Transforming Ideas Into{' '}
              <span className="after:content-[''] md:w-[30%] md:pl-4 text-white after:h-full after:rotate-5 after:mt-2 after:w-full inline-block relative z-10 after:absolute after:-z-10 after:inset-0 after:bg-blue-400 after:-skew-10">
                Digital 
              </span> Reality
            </h2>

            <p
              ref={el => (paraRefs.current[0] = el)}
              className="text-lg text-black-300 mb-6 leading-relaxed"
            >
              We are a team of passionate creators, developers, and strategists dedicated to
              building exceptional digital experiences. With years of expertise in design and
              technology, we help businesses innovate and scale.
            </p>

            <p
              ref={el => (paraRefs.current[1] = el)}
              className="text-lg text-black/90 leading-relaxed"
            >
              Our mission is to bridge the gap between imagination and implementation, creating
              solutions that not only look stunning but perform flawlessly.
            </p>
          </div>

          {/* Right column - stats grid */}
          <div className="grid grid-cols-2 gap-8 [perspective:1000px]">
            {stats.map((s, i) => (
              <div
                key={s.label}
                ref={el => (statRefs.current[i] = el)}
                className="flex flex-col items-start md:items-center lg:items-start text-black bg-white p-6 rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="stat-value text-4xl md:text-5xl font-bold text-sky-500 mb-2">
                  {s.value}
                </div>
                <div className="text-sm text-gray-700 font-medium tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WorkExperiance
