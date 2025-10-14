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
    gsap.set(motionSVGRef.current, { scale: 0.1, autoAlpha: 1 });
    gsap.set(tractorRef.current, { transformOrigin: "50% 50%" });

    let rotateTo = gsap.quickTo(tractorRef.current, "rotation"),
      prevDirection = 0;

    // Create scroll-triggered motion path animation
    gsap.to(motionSVGRef.current, {
      scrollTrigger: {
        trigger: motionPathRef.current,
        start: "top center",
        end: () => "+=" + motionPathRef.current.getBoundingClientRect().height,
        scrub: 0.5,
        markers: true,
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
    <div className="h-full bg-gray-300 flex flex-col items-center justify-center my-12 p-12">
      <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-20">
        Explore Our Projects
      </h2>

      <svg
        ref={svgRef}
        id="linesvg"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 869 3002"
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
          d="M155.395,383.31 C152.773,390.548 92.401,646.162 250.215,727.041 453.479,831.213 835.629,715.412 832.33,924.268 830.006,1071.385 20.339,1040.965 22.58,1206.204 24.517,1348.994 835.125,1320.378 832.275,1445.504 827.175,1669.362 57.235,1623.348 56.673,1760.63 55.674,2004.272 837.157,1936.609 837.205,2053.845 837.283,2246.807 137.92199,2252.96102 137.92199,2252.96102 "
        />

        <g ref={motionSVGRef} id="motionSVG">
          {/* <g ref={tractorRef} id="tractor">
            <path
              d="M589.3 260.9v30H371.4v-30H268.9v513h117.2v-304l109.7-99.1h202.1V260.9z"
              fill="#E1F0FF"
            ></path>
            <path
              d="M516.1 371.1l-122.9 99.8v346.8h370.4V371.1z"
              fill="#E1F0FF"
            ></path>
          </g> */}
          <g ref={motionSVGRef} id="motionSVG">
            <g ref={tractorRef} id="logo">
              {/* <svg
                xmlns="http://www.w3.org/2000/svg"
                width="700"
                height="700"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  color: "#2563eb", // Tailwind blue-600
                  cursor: "pointer",
                  filter: "drop-shadow(0 0 12px rgba(37,99,235,0.6))",
                }}
              >
                <path d="M2 5v14l9-7Zm11 0v14l9-7Z" />
              </svg> */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="300"
                height="300"
                viewBox="0 0 24 24"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="m22 2l-7 20l-4-9l-9-4zm0 0L11 13"
                />
              </svg>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
