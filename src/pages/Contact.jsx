import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, MapPin, Send } from "lucide-react";


gsap.registerPlugin(ScrollTrigger);

const contactInfo = [

  {
    icon: MapPin,
    title: "Visit Us",
    details: "B-216, Monalisa Business Center, Vadodara, India",
    link: "#",
  },
];

export default function Contact() {
  const headerRef = useRef(null);
  const formRef = useRef(null);
  const cardsRef = useRef([]);
  const inputRefs = useRef([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    // Header animation
    gsap.fromTo(
      headerRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );

    // Form container animation
    gsap.fromTo(
      formRef.current,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, delay: 0.3, ease: "power3.out" }
    );

    // Form inputs stagger animation
    gsap.fromTo(
      inputRefs.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        delay: 0.6,
        ease: "power3.out",
      }
    );

    // Contact cards animation with ScrollTrigger
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.5 + i * 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", subject: "", message: "" });
    console.log("form submitted");
  };

  const containerStyle = {
  width: "100%",
  height: "400px",
  borderRadius: "12px",
};

const location = {
  lat: 28.6139, // Example: Delhi latitude
  lng: 77.2090, // Example: Delhi longitude
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 pt-24">
      {/* Hero Section */}
      <section className="py-12 px-4 md:px-12 lg:px-32">
        <div ref={headerRef} className="max-w-6xl mx-auto opacity-0">
          <div className="flex gap-8 items-start mb-12">
            {/* Vertical Line Decoration */}
                      <div className="hidden md:block relative">
            <div className="w-1 h-32 bg-gradient-to-b from-gray-600 to-gray-600 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-600 rounded-full absolute -left-1 top-0"></div>
            <div className="w-3 h-3 bg-gray-600 rounded-full absolute -left-1 bottom-0"></div>
          </div>

            {/* Content */}
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6">
                Let's Start a <span className="text-black ">Conversation</span>
              </h1>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-3xl">
                Have a project in mind? Want to collaborate? Or just want to say hello? 
                We'd love to hear from you. Drop us a message and we'll get back to you as soon as possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="pb-16 px-4 md:px-12 lg:px-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
            {/* Contact Form */}
            <div ref={formRef} className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 lg:p-12 opacity-0">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Send us a Message</h2>
              <div className="space-y-6">
                <div ref={(el) => (inputRefs.current[0] = el)} className="opacity-0">
                  {/* use seprate Input component instade of this one */}
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2 after:content-['*'] after:ml-1 after:text-red-500">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full shadow-input inline px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 focus:border-gray-300 focus:bg-gray-100 border-transparent transition-all  duration-200 outline-none"
                    placeholder="John Doe"
                  />
                </div>

                <div ref={(el) => (inputRefs.current[1] = el)} className="opacity-0">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2 after:content-['*'] after:ml-1 after:text-red-500">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border shadow-input inline px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 focus:border-gray-300 focus:bg-gray-100 border-transparent transition-all  duration-200 outline-none
                      invalid:ring-red-500 invalid:shadow-none
                      
                    "
                    placeholder="john@example.com"
                  />
                </div>

                <div ref={(el) => (inputRefs.current[2] = el)} className="opacity-0">
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2 after:content-['*'] after:ml-1 after:text-red-500">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full shadow-input inline px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 focus:border-gray-300 focus:bg-gray-100 border-transparent transition-all  duration-200 outline-none"
                    placeholder="How can we help?"
                  />
                </div>

                <div ref={(el) => (inputRefs.current[3] = el)} className="opacity-0">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2 after:content-['*'] after:ml-1 after:text-red-500">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className="w-full shadow-input inline px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 focus:border-gray-300 focus:bg-gray-100 border-transparent transition-all  duration-200 outline-none"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <div ref={(el) => (inputRefs.current[4] = el)} className="opacity-0">
                  <button
                    onClick={handleSubmit}
                    className="w-full bg-black hover:bg-neutral-900 hover:translate-y-0.5 active:scale-98 
                    after:content-[''] after:w-1/2 after:h-[400px] after:absolute
                    after:bg-white/20 relative overflow-hidden after:-left-20 after:-top-20
                    after:rotate-10 hover:after:translate-x-[200%] after:-translate-x-20 after:backdrop:blur-[0.5px] after:transition-all after:duration-800
                    text-white py-2 px-4  rounded-md  font-semibold  gap-2 hover:shadow-lg transition-all  duration-150 cursor-pointer"
                  >
                    Send Message
                  </button>
                </div>
              </div>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-6">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Get in Touch</h2>
                <p className="text-gray-600 text-base md:text-lg">
                  Choose your preferred way to reach us. We're here to help and answer any questions you might have.
                </p>
              </div>

              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <div
                    key={i}
                    ref={(el) => (cardsRef.current[i] = el)}
                    className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 opacity-0"
                  >
                    <div className="flex items-start gap-4">
                      <div className=" p-3 rounded-xl flex-shrink-0">
                        <Icon className="text-black" size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">{info.title}</h3>
                        <a
                          href={info.link}
                          className="text-gray-600 hover:text-indigo-600 transition-colors text-sm md:text-base break-words"
                        >
                          {info.details}
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Map Placeholder */}
              <div 
                ref={(el) => (cardsRef.current[3] = el)}
                className="bg-white rounded-2xl shadow-2xl p-4 overflow-hidden opacity-0"
              >
                <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl">
                  <div className="relative w-full" style={{paddingBottom: '62.5%'}}>
                    <iframe
                      title="Insansa Location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.927694499485!2d73.18776397460692!3d22.280728643605915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc5a60a1edc93%3A0x201f8987a307459d!2sMonalisa%20Business%20Center!5e0!3m2!1sen!2sin!4v1761558821820!5m2!1sen!2sin"
                      className="absolute inset-0 w-full h-full rounded-xl"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
