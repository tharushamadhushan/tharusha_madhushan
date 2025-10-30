import React, { useEffect, useState } from "react";
import { FaDownload } from "react-icons/fa";

const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center px-6 md:px-16 py-20 bg-gradient-to-b from-black to-slate-900 text-white"
    >
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/5 to-transparent blur-3xl"></div>

      <div className="relative max-w-4xl mx-auto text-center md:text-left space-y-8">
        {/* Title */}
        <h2
          className={`text-5xl md:text-6xl font-bold transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          About <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text">Me</span>
        </h2>

        {/* Paragraphs with Fade-in */}
        <div className="space-y-6 text-lg md:text-xl text-gray-300 leading-relaxed">
          <p
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            Hi, I’m <span className="font-semibold text-white">Tharusha Madhushan</span>, a passionate{" "}
            <span className="text-yellow-400 font-medium">Full Stack Developer</span> from Sri Lanka.
          </p>
          
          <p
            className={`transition-all duration-1000 delay-500 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            I love building 
          modern web and mobile applications that combine creativity with 
          functionality. My goal is to craft seamless digital experiences that 
          inspire and connect people.
          </p>

          <p
            className={`transition-all duration-1000 delay-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            As an Trainee Software Engineer, I am passionate about building scalable and efficient
          software solutions that solve real-world problems. I have a solid foundation in software
          development principles and hands-on experience with modern technologies and
          frameworks.
          </p>
        </div>

        {/* Download Button */}
        <div
          className={`mt-10 flex justify-center md:justify-start transition-all duration-1000 delay-900 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          
          <a
              href="/assets/files/Tharusha Resume.pdf"
              download="Tharusha_Resume.pdf"
              className="group relative inline-flex items-center gap-2 px-6 py-3 bg-yellow-400/20 backdrop-blur-md border border-yellow-400/30 text-yellow-300 font-semibold rounded-xl shadow-lg shadow-yellow-500/10hover:bg-yellow-400/30 hover:border-yellow-400/50 hover:shadow-yellow-400/20 transition-all duration-300 overflow-hidden">
              {/* Optional: Animated background blob */}
              <span className="absolute inset-0 -z-10 bg-gradient-to-r from-yellow-400/40 to-transparent opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700"></span>
          
              <FaDownload className="text-xl" />
              Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;