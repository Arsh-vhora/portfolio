import React, { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";

export default function Project() {
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRef = useRef(null); // Ref for the content container
  const tabsContainerRef = useRef(null);
  const tabRefs = useRef([]);

  const tabs = [
    {
      title: "Analytics Dashboard",
      image: "https://www.findhackers.co/analytics_dashboard.png",
      description:
        "Gain insights into your performance with real-time analytics and visual dashboards.",
      buttonText: "Learn More",
    },
    {
      title: "Project Management",
      image: "https://www.findhackers.co/analytics_dashboard.png",
      description:
        "Streamline your workflow with intuitive tools for collaboration and task tracking.",
      buttonText: "Explore",
    },
    {
      title: "Team Collaboration",
      image: "https://www.findhackers.co/analytics_dashboard.png",
      description:
        "Empower your team to communicate, share updates, and reach milestones together.",
      buttonText: "Get Started",
    },
    {
      title: "Client Reports",
      image: "https://www.findhackers.co/analytics_dashboard.png",
      description:
        "Deliver comprehensive, data-driven reports to your clients in just a few clicks.",
      buttonText: "View Reports",
    },
  ];


  const intervalRef = useRef(null);

  const mainBox = useRef(null);
  const box1 = useRef(null);
  const box2 = useRef(null);

useEffect(() => {
  // Animate the main (yellow) box
  gsap.to(box2.current, {
    scrollTrigger: {
      trigger: mainBox.current,
      start: "top 80%",
      end: "top 40%",
      scrub: 1,  // direct connection to scroll
      // markers: false,
    },
    x: 1100,
    rotation: 360,
    ease: "power2.out",
  });

  // Animate the follower (red) box
  gsap.to(box1.current, {
    scrollTrigger: {
      trigger: mainBox.current,
      start: "top 80%",
      end: "top 40%",
      scrub: 2, // lower scrub → follows a bit behind
      // markers: false,
    },
    x: 1100,
    rotation: 360,
    ease: "power2.out",
    delay: 0.2, // small delay makes it feel like it's following
  });
}, []);

  
  // Auto-rotate tabs
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % tabs.length);
    }, 4000);
    return () => clearInterval(intervalRef.current);
  }, []);


  const handleTabClick = (index)=>{
    // interval = "jflskd";
    if(activeIndex===index) return;
    
    if(intervalRef.current){
      clearInterval(intervalRef.current);
      // console.log(intervalRef.current,index);
      // i have to start new interval here
      setActiveIndex(index);
    }
    intervalRef.current = setInterval(()=>{
      setActiveIndex((prev)=> (prev+1) % tabs.length);
      },4000);
    }

  // Fade-up animation on content change
  useEffect(() => {
    
    if (contentRef.current) {
      gsap.fromTo(contentRef.current.children, {
        opacity: 0,
        y: 50,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
      },{
        opacity:1,
        y:0,
        duration:0.6,
        stagger:0.1,
        ease:"power3.out"
      });
    }
  }, [activeIndex]);

  // Auto-scroll active tab into view on small screens
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      const target = tabRefs.current[activeIndex];
      if (target && tabsContainerRef.current) {
        target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, [activeIndex]);

  return (
    <section id="project" className="min-h-[600px] flex justify-center items-center bg-white mt-8 px-4 " >
  <div className="w-full md:w-[85%]  h-auto md:h-[80%]  rounded-2xl shadow-lg p-6 md:p-10 border-t ">
    
    {/* Top navigation */}
    <div ref={tabsContainerRef} className="relative flex flex-nowrap overflow-x-auto scrollbar-hide whitespace-nowrap px-4 md:px-12 justify-start md:justify-around gap-4 md:gap-6 pb-4 md:pb-4">
      {tabs.map((tab, index) => (
        <div
          key={index}
          onClick={() => handleTabClick(index)}
          ref={(el) => (tabRefs.current[index] = el)}
          className={`relative flex-none whitespace-nowrap md:whitespace-normal pb-2 text-sm md:text-lg font-medium transition-all duration-500 hover:cursor-pointer ${
            activeIndex === index
              ? "text-black md:basis-[25%]"
              : "text-gray-400 hover:text-gray-600 md:basis-[20%] "
          }`}
          >
            {tab.title}
          {/* Base track under the active underline */}
          <div className="hidden md:block absolute z-0 left-0 top-8 w-full h-[2px] rounded-full bg-neutral-300"></div>
          {activeIndex === index && (
            <div className={`hidden md:block absolute z-10   top-8 w-[85%] h-[2px] rounded-full transition-all animate-progress duration-300 ease-out ${activeIndex===index?'bg-slate-600':'bg-neutral-300'}`}></div>
          )}
        </div>
      ))}
      {/* Single centered underline on mobile */}
    </div>
      <div className="flex md:hidden mx-auto h-[2px] w-10 bg-neutral-600"></div>

    {/* Content area */}
    <div
      ref={contentRef}
      className="flex flex-col md:flex-row gap-8 md:gap-10 mt-8 md:mt-10 items-center"
    >
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src={tabs[activeIndex].image}
          alt={tabs[activeIndex].title}
          className="w-full max-h-sm  max-w-sm md:max-w-xl rounded-xl shadow-md transition-all duration-500"
        />
      </div>

      <div className="w-full md:w-1/2 text-center md:text-left">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          {tabs[activeIndex].title}
        </h2>
        <p className="mt-3 md:mt-4 text-sm md:text-base text-gray-600 leading-relaxed">
          {tabs[activeIndex].description}
        </p>
        <button
          className="mt-5 md:mt-6 px-5 md:px-6 py-2.5 md:py-3 bg-black text-white font-semibold rounded-full shadow hover:bg-gray-700 transition-all"
        >
          {tabs[activeIndex].buttonText}
        </button>
      </div>
    </div>
    {/* due to this entire div is misbehaving */}
  {/* <div className="flex mt-12 relative w-1/2" ref={mainBox} >
   <div className=" h-10 w-10 bg-red-400 rounded" ref={box1} ></div>
    <div className="absolute h-10 w-10 bg-amber-200 rounded" ref={box2}  ></div>    
  </div> */}
  </div>
</section>

  );
}
