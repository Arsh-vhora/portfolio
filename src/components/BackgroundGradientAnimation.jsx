import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export const BackgroundGradientAnimation = () => {
  const gradientRef = useRef(null);

  useEffect(() => {
    const gradient = gradientRef.current;

    // Animate gradient position endlessly
    gsap.to(gradient, {
      backgroundPosition: "200% center",
      duration: 10,
      ease: "linear",
      repeat: -1,
      yoyo: true,
    });
  }, []);

  return (
    <div className="relative w-full max-w-6xl mx-auto overflow-hidden rounded-3xl shadow-lg p-[1px] bg-gradient-to-tr from-slate-300 via-zinc-200 to-slate-400">
      {/* Animated gradient layer */}
      <div
        ref={gradientRef}
        className="absolute inset-0 rounded-3xl blur-3xl opacity-70"
        style={{
          backgroundImage:"linear-gradient(120deg, #001F3F, #004080, #0074D9, #00BFFF, #001F3F)",
          backgroundSize: "200% 200%",
        }}
      ></div>

      {/* Foreground content */}
      <div className="relative z-10 flex flex-col items-center justify-center py-20 text-center">
     
        <h1 className="text-white font-bold text-4xl md:text-5xl mb-3">
         Let's See what Insansa can do for you
        </h1>
        <p className="text-white/80 mb-6 text-lg max-w-md">
          get started in just one click
        </p>
        <a
          href="#"
          className="bg-black text-white px-6 py-3 rounded-full font-semibold shadow-md hover:bg-gray-900 transition"
        >
          Get Started →
        </a>
      </div>

      {/* Optional subtle white overlay */}
      <div className="absolute inset-0 bg-white/10 rounded-3xl pointer-events-none" />
    </div>
  );
};
