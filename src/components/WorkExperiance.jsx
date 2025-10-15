import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'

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
      const tl = gsap.timeline()
      tl.from(headingRef.current, { y: 20, opacity: 0, duration: 0.6, ease: 'power2.out' })
        .from(paraRefs.current, { y: 12, opacity: 0, stagger: 0.12, duration: 0.5 }, '-=0.3')
        .from(statRefs.current, { x: 30, opacity: 0, stagger: 0.12, duration: 0.5, ease: 'power2.out' }, '-=0.4')
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative w-full py-20 overflow-hidden"
      aria-label="Work & About section"
    >
      {/* Background gradient with overlay effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white" />
      {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.25),transparent_50%)]" /> */}
      {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.25),transparent_60%)]" /> */}
      <div id="about" className="sr-only" />

      <div className="relative max-w-6xl mx-auto px-6 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left column - heading + paragraphs */}
          <div className="text-left">
            <h2
              ref={headingRef}
              className="text-4xl md:text-5xl font-extrabold leading-snug text-black mb-6"
            >
              Transforming Ideas Into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-violet-500">
                Digital Reality
              </span>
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
          <div className="grid grid-cols-2 gap-8">
            {stats.map((s, i) => (
              <div
                key={s.label}
                ref={el => (statRefs.current[i] = el)}
                className="flex flex-col items-start md:items-center lg:items-start text-black bg-black/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.1)] hover:scale-105 transition-transform duration-300"
              >
                <div className="text-4xl md:text-5xl font-bold text-sky-400 mb-2 drop-shadow-lg">
                  {s.value}
                </div>
                <div className="text-sm text-black font-medium tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WorkExperiance
