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
    <section id="services" ref={containerRef} className="w-full bg-slate-900 py-20" aria-label="Work & About section">
      {/* allow scrolling via #about as well */}
      <div id="about" className="sr-only" />
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left column - heading + paragraphs */}
          <div className="text-left">
            <h2 ref={headingRef} className="text-4xl md:text-5xl font-extrabold leading-snug text-white mb-6">
              Transforming Ideas Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-violet-500">Digital Reality</span>
            </h2>

            <p ref={el => (paraRefs.current[0] = el)} className="text-lg text-slate-300 mb-6">
              We are a team of passionate creators, developers, and strategists dedicated to building exceptional digital experiences. With years of expertise in design and technology, we help businesses innovate and scale.
            </p>

            <p ref={el => (paraRefs.current[1] = el)} className="text-lg text-slate-300">
              Our mission is to bridge the gap between imagination and implementation, creating solutions that not only look stunning but perform flawlessly.
            </p>
          </div>

          {/* Right column - stats grid */}
          <div className="grid grid-cols-2 gap-8">
            {stats.map((s, i) => (
              <div
                key={s.label}
                ref={el => (statRefs.current[i] = el)}
                className="flex flex-col items-start md:items-center lg:items-start text-white"
              >
                <div className="text-4xl md:text-5xl font-bold text-sky-400 mb-2">{s.value}</div>
                <div className="text-sm text-slate-300">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default WorkExperiance

