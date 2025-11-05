import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Footer() {
  const footerRef = useRef(null);
  const socialIconsRef = useRef([]);
  const linksRef = useRef([]);

  socialIconsRef.current = [];
  linksRef.current = [];

  const addToSocialIcons = (el) => {
    if (el && !socialIconsRef.current.includes(el)) {
      socialIconsRef.current.push(el);
    }
  };

  const addToLinks = (el) => {
    if (el && !linksRef.current.includes(el)) {
      linksRef.current.push(el);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create animation timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom-=100",
          toggleActions: "play none none reverse",
          markers: false,
        },
      });

      // Animate footer background
      // tl.from(footerRef.current, {
      //   opacity: 1,
      //   duration: 1,
      //   ease: "power3.out"
      // })

      // Animate links with stagger
      tl.from(linksRef.current, {
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.6,
        ease: "back.out(1.7)",
      });

      // Animate social icons with bounce
      tl.from(
        socialIconsRef.current,
        {
          // scale: 0,
          rotation: -180,
          opacity: 0,
          // stagger: 0.1,
          // duration: 0.8,
          // ease: "elastic.out(1, 0.5)"
        },
        "-=0.8"
      );

      // Add hover animations to social icons
      socialIconsRef.current.forEach((icon) => {
        icon.addEventListener("mouseenter", () => {
          gsap.to(icon, {
            scale: 1.2,
            duration: 0.3,
            ease: "back.out(2)",
          });
        });

        icon.addEventListener("mouseleave", () => {
          gsap.to(icon, {
            scale: 1,
            duration: 0.3,
            ease: "back.out(2)",
          });
        });
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="bg-[#001F3F] text-white py-6"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
              Insansa
            </h2>
            <p className="text-gray-400 text-sm">
              Creating innovative solutions for tomorrow's challenges. We
              specialize in delivering high-quality digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-200">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { label: "Home", id: "home" },
                { label: "About", id: "about" },
                { label: "Services", id: "services" },
                { label: "Projects", id: "project" },
                { label: "Team", id: "team" },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => {
                      const el = document.getElementById(item.id);
                      if (el)
                        el.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                    }}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                    ref={addToLinks}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-200">Services</h3>
            <ul className="space-y-2">
              {[
                "Web Development",
                "Mobile Apps",
                "UI/UX Design",
                "Consulting",
                "Support",
              ].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {}}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                    ref={addToLinks}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-200">Contact Us</h3>
            <div className="space-y-2 text-gray-400 text-sm">
              <p>B 321, Monalisa Business center, Manjalpur Vadodara, 390011</p>
              <p> +91 9819 847 308</p>
              <p>divyendra.purohit@insansa.com</p>
            </div>
            {/* Social Media Icons */}
            <div className="flex space-x-4 justify-center  md:justify-start pt-2">
              {[
                {
                  icon: "ri-linkedin-fill",
                  link: "https://www.linkedin.com/company/insansa-techknowledge",
                },
                { icon: "ri-twitter-fill", link: "#" },
                { icon: "ri-instagram-fill", link: "#" },
                { icon: "ri-github-fill", link: "#" },
                { icon: "ri-facebook-fill", link: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  ref={addToSocialIcons}
                  className="bg-gray-700 p-2 rounded-full hover:bg-blue-500 transition-colors"
                >
                  <i className={`${social.icon} text-lg`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-4 pt-4 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Insansa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
