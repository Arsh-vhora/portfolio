import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export default function Project() {
  const svgRef = useRef(null);
  const motionSVGRef = useRef(null);
  const tractorRef = useRef(null);
  const motionPathRef = useRef(null);
  const labelRefs = useRef([]);
  const projects = [
    {
      id: 0,
      progress: 0.22,
      title: "E‑Commerce Platform",
      overview:
        "A high‑performance storefront delivering fast checkout, smooth motion, and trust‑building micro‑interactions.",
      image: "https://picsum.photos/id/1011/800/500",
      side: "left",
    },
    {
      id: 1,
      progress: 0.5,
      title: "Brand Microsite",
      overview:
        "An immersive, scroll‑driven story for product launches, crafted with GSAP timelines and subtle parallax.",
      image: "https://picsum.photos/id/1025/800/500",
      side: "right",
    },
    {
      id: 2,
      progress: 0.78,
      title: "SaaS Dashboard",
      overview:
        "Realtime analytics dashboard with motion‑enhanced charts, onboarding tours, and delightful empty states.",
      image: "https://picsum.photos/id/1043/800/500",
      side: "left",
    },
    //  {
    //   id: 3,
    //   progress: 0.55,
    //   title: "SaaS Dashboard",
    //   overview:
    //     "Realtime analytics dashboard with motion‑enhanced charts, onboarding tours, and delightful empty states.",
    //   image: "https://picsum.photos/id/1043/800/500",
    //   side: "right",
    // },
  ];
  const cardRefs = useRef([]);

  useEffect(() => {
    // Ensure all elements exist
    if (
      !svgRef.current ||
      !motionPathRef.current ||
      !motionSVGRef.current ||
      !tractorRef.current
    )
      return;

    // Set initial states
    gsap.set(svgRef.current, { opacity: 1 });
    gsap.set(motionSVGRef.current, { scale: 1, autoAlpha: 1 });
    gsap.set(tractorRef.current, { transformOrigin: "50% 50%" });

    let rotateTo = gsap.quickTo(tractorRef.current, "rotation"),
      prevDirection = 0;

    // Create scroll-triggered motion path animation for the moving icon
    gsap.to(motionSVGRef.current, {
      scrollTrigger: {
        trigger: motionPathRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
        // markers: true,
        onUpdate: (self) => {
          if (prevDirection !== self.direction) {
            rotateTo(self.direction === 1 ? 0 : -180);
            prevDirection = self.direction;
          }
        },
      },
      ease: pathEase(motionPathRef.current),
      motionPath: {
        path: motionPathRef.current,
        align: motionPathRef.current,
        alignOrigin: [0.5, 0.5],
        autoRotate: 90,
      },
    });

    // Position 3 project labels along the path in side gaps
    const positionLabels = () => {
      try {
        const svgEl = svgRef.current;
        const svgRect = svgEl.getBoundingClientRect();
        const viewBox = svgEl.viewBox.baseVal;
        const scaleX = svgRect.width / viewBox.width;
        const scaleY = svgRect.height / viewBox.height;
        const rawPath = MotionPathPlugin.getRawPath(motionPathRef.current);

        projects.forEach((proj, i) => {
          const pos = MotionPathPlugin.getPositionOnPath(rawPath, proj.progress);
          const px = pos.x * scaleX;
          const py = pos.y * scaleY;
          const labelEl = labelRefs.current[i];
          if (!labelEl) return;

          const isLeftHalf = px < svgRect.width / 2;
          const horizontalOffset = isLeftHalf ? 140 : -140;
          labelEl.style.left = `${px}px`;
          labelEl.style.top = `${py}px`;
          labelEl.style.transform = `translate(-50%, -50%) translateX(${horizontalOffset}px)`;
          labelEl.style.opacity = "1";
        });
      } catch (e) {
        // ignore positioning errors
      }
    };

    positionLabels();
    window.addEventListener("resize", positionLabels);
    // Animate alternating project cards on scroll
    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const isLeft = projects[idx]?.side === "left";
      gsap.set(el, { x: isLeft ? -80 : 80, autoAlpha: 0 });
      gsap.to(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
        },
        x: 0,
        autoAlpha: 1,
        duration: 0.8,
        ease: "power2.out",
      });
    });

    return () => {
      window.removeEventListener("resize", positionLabels);
      // ScrollTrigger will auto-clean up on unmount via GSAP context in larger apps
    };
  }, []);

  // Helper function: custom ease
  function pathEase(path, config = {}) {
    let axis = config.axis || "y",
      precision = config.precision || 1,
      rawPath = MotionPathPlugin.cacheRawPathMeasurements(
        MotionPathPlugin.getRawPath(path),
        Math.round(precision * 12)
      ),
      useX = axis === "x",
      start = rawPath[0][useX ? 0 : 1],
      end =
        rawPath[rawPath.length - 1][
          rawPath[rawPath.length - 1].length - (useX ? 2 : 1)
        ],
      range = end - start,
      l = Math.round(precision * 200),
      inc = 1 / l,
      positions = [0],
      a = [0],
      minIndex = 0,
      smooth = [0],
      minChange = (1 / l) * 0.6,
      smoothRange = config.smooth === true ? 7 : Math.round(config.smooth) || 0,
      fullSmoothRange = smoothRange * 2,
      getClosest = (p) => {
        while (positions[minIndex] <= p && minIndex++ < l) {}
        a.push(
          ((p - positions[minIndex - 1]) /
            (positions[minIndex] - positions[minIndex - 1])) *
            inc +
            minIndex * inc
        );
        smoothRange &&
          a.length > smoothRange &&
          a[a.length - 1] - a[a.length - 2] < minChange &&
          smooth.push(a.length - smoothRange);
      },
      i = 1;

    for (; i < l; i++) {
      positions[i] =
        (MotionPathPlugin.getPositionOnPath(rawPath, i / l)[axis] - start) /
        range;
    }
    positions[l] = 1;
    for (i = 0; i < l; i++) {
      getClosest(i / l);
    }
    a.push(1);
    if (smoothRange) {
      smooth.push(l - fullSmoothRange + 1);
      smooth.forEach((i) => {
        let start = a[i],
          j = Math.min(i + fullSmoothRange, l),
          inc = (a[j] - start) / (j - i),
          c = 1;
        i++;
        for (; i < j; i++) {
          a[i] = start + inc * c++;
        }
      });
    }
    l = a.length - 1;
    return (p) => {
      let i = p * l,
        s = a[i | 0];
      return i ? s + (a[Math.ceil(i)] - s) * (i % 1) : 0;
    };
  }

  return (
    <div className="relative isolate h-full bg-white flex flex-col items-center justify-center px-6 mb-64 md:px-10 lg:px-16 py-12 md:py-20">
      <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-12 md:mb-16 text-center">
        Explore Our Projects
      </h2>

      {/* Curved path with moving icon */}
      <div className="relative w-full flex justify-center pb-20 md:pb-28 min-h-[600px] md:min-h-[800px]">
        <svg
          ref={svgRef}
          id="linesvg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 869 1002"
          className="block w-full max-w-5xl h-auto overflow-visible"
        >
        <style>{`
          .st0 {
            fill: none;
            stroke: black;
            stroke-width: 4;
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke-miterlimit: 10;
          }
        `}</style>

        <path
          ref={motionPathRef}
          id="motionPath"
          className="st0"
          d="M455.395,183.31 C152.773,390.548 92.401,646.162 250.215,727.041 453.479,831.213 835.629,715.412 832.33,924.268 830.006,1071.385 20.339,1040.965 22.58,1206.204 24.517,1348.994 835.125,1320.378 832.275,1445.504 827.175,1669.362 57.235,1623.348 56.673,1760.63 55.674,2004.272 837.157,1936.609 837.205,2053.845 837.283,2246.807 137.92199,2252.96102 137.92199,2252.96102 "
        />

        <g ref={motionSVGRef} id="motionSVG" className="pointer-events-none">
          <g ref={tractorRef} id="logo">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="48"
              height="48"
              viewBox="0 0 24 24"
            >
              <path
                fill="none"
                stroke="#2563eb"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m22 2l-7 20l-4-9l-9-4zm0 0L11 13"
              />
            </svg>
          </g>
        </g>
        </svg>

       
      </div>

      {/* Alternating project sections */}
      <div className="w-full max-w-6xl space-y-12 md:space-y-16">
        {projects.map((proj, i) => (
          <section
            key={`card-${proj.id}`}
            ref={(el) => (cardRefs.current[i] = el)}
            className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center ${
              proj.side === "left" ? "" : "md:[&>*:first-child]:order-2"
            }`}
          >
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200">
              <img src={proj.image} alt={proj.title} className="w-full h-64 md:h-80 object-cover" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-3">{proj.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-4">{proj.overview}</p>
              <ul className="list-disc ml-5 text-gray-700 space-y-1">
                <li>Feature highlight one</li>
                <li>Feature highlight two</li>
                <li>Feature highlight three</li>
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
