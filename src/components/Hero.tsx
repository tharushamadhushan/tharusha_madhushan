import React, { useState, useEffect } from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaGithub, FaPhoneAlt} from "react-icons/fa";
import profileImg from "../assets/img/heroimage.jpeg";

const titles = [
  "Full Stack Developer",
  "Web Developer",
  "UI/UX Designer",
];

const Hero: React.FC = () => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % titles.length;
      const fullText = titles[i];

      if (isDeleting) {
        setText(fullText.substring(0, text.length - 1));
      } else {
        setText(fullText.substring(0, text.length + 1));
      }

      // Switch to delete after full text
      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1200);
      }
      // Switch to next title after delete
      else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center px-6 md:px-16 bg-gradient-to-br from-slate-900 to-black text-white"
    >
      {/* Left Content */}
      <div className="flex-1 text-center lg:text-left space-y-6 py-20">
        <h2 className="text-2xl font-semibold opacity-90">Hello, I'm</h2>
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Tharusha Madhushan
        </h1>

        {/* Typing Animation */}
        <p className="max-w-xl text-xl lg:text-2xl text-gray-200 font-medium">
          <span className="bg-gradient-to-r from-red-400 to-yellow-400 text-transparent bg-clip-text">{text}</span>
          <span className="animate-pulse bg-gradient-to-r from-red-400 to-yellow-400 text-transparent bg-clip-text">|</span>
        </p>

        {/* Social Media & CTA */}
        <div className="flex justify-center md:justify-start space-x-4 mt-4">
          <a
            href="#contact"
            className="
              group relative inline-flex items-center gap-2 px-6 py-3 bg-yellow-400/20 backdrop-blur-md border border-yellow-400/30 text-yellow-300 font-semibold rounded-xl shadow-lg shadow-yellow-500/10hover:bg-yellow-400/30 hover:border-yellow-400/50 hover:shadow-yellow-400/20 transition-all duration-300 overflow-hidden">
            {/* Optional: Animated background blob */}
            <span className="absolute inset-0 -z-10 bg-gradient-to-r from-yellow-400/40 to-transparent opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700"></span>

            Contact Me
            <span className="flex items-center justify-center w-8 h-8 bg-yellow-400/30 rounded-full group-hover:bg-yellow-400/50 transition-colors">
              <FaPhoneAlt className="text-yellow-600 text-sm" />
            </span>
          </a>
          <a href="#" className="group relative w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-yellow-400/20 hover:border-yellow-400/50 hover:text-yellow-300 transition-all duration-300 overflow-hidden shadow-md hover:shadow-yellow-400/30">
            <span className="absolute inset-0 rounded-full bg-yellow-400 opacity-0 group-hover:opacity-30 scale-50 group-hover:scale-100 transition-transform duration-500"></span>
            <FaFacebookF className="relative z-10 text-lg" />
          </a>
          <a href="#" className="group relative w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-yellow-400/20 hover:border-yellow-400/50 hover:text-yellow-300 transition-all duration-300 overflow-hidden shadow-md hover:shadow-yellow-400/30">
            <span className="absolute inset-0 rounded-full bg-yellow-400 opacity-0 group-hover:opacity-30 scale-50 group-hover:scale-100 transition-transform duration-500"></span>
            <FaTwitter className="relative z-10 text-lg" />
          </a>
          <a href="#" className="group relative w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-yellow-400/20 hover:border-yellow-400/50 hover:text-yellow-300 transition-all duration-300 overflow-hidden shadow-md hover:shadow-yellow-400/30">
            <span className="absolute inset-0 rounded-full bg-yellow-400 opacity-0 group-hover:opacity-30 scale-50 group-hover:scale-100 transition-transform duration-500"></span>
            <FaInstagram className="relative z-10 text-lg" />
          </a>
          <a href="#" className="group relative w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-yellow-400/20 hover:border-yellow-400/50 hover:text-yellow-300 transition-all duration-300 overflow-hidden shadow-md hover:shadow-yellow-400/30">
            <span className="absolute inset-0 rounded-full bg-yellow-400 opacity-0 group-hover:opacity-30 scale-50 group-hover:scale-100 transition-transform duration-500"></span>
            <FaGithub className="relative z-10 text-lg" />
          </a>
          <a href="#" className="group relative w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-yellow-400/20 hover:border-yellow-400/50 hover:text-yellow-300 transition-all duration-300 overflow-hidden shadow-md hover:shadow-yellow-400/30">
            <span className="absolute inset-0 rounded-full bg-yellow-400 opacity-0 group-hover:opacity-30 scale-50 group-hover:scale-100 transition-transform duration-500"></span>
            <FaLinkedinIn className="relative z-10 text-lg" />
          </a>
        </div>
      </div>

      {/* Right Image */}
      <div className="flex-1 flex justify-center mt-8 md:mt-0 pb-20 lg:pb-0">
        <div className="relative w-96 sm:w-xl h-auto group">
          {/* Orbital Ring */}
          <div className="absolute inset-0 border-2 border-white border-opacity-30 rounded-full animate-orbit group-hover:animate-orbit-fast"></div>
          {/* Pulsating Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-transparent opacity-0 group-hover:opacity-20 rounded-full blur-xl transition-opacity duration-700"></div>
          {/* Image */}
          <img
            src={profileImg}
            alt="Tharusha Madhushan's profile picture"
            className="w-96 h-96 sm:w-full sm:h-full object-cover rounded-full shadow-2xl transform group-hover:scale-105 group-hover:shadow-yellow-400/50 transition-all duration-700"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;