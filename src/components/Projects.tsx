import React, { useState, useEffect } from "react";
import cypso from "../assets/img/cypso_web.png";
import coffee from "../assets/img/coffee.png";
import shoeshop from "../assets/img/shoeshop.jpg";
import { FaGithub, FaExternalLinkAlt, FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github?: string;
  demo?: string;
}

const projects: Project[] = [
  {
    title: "Cypso Lab Website",
    description: "Cypso Labs' Frontend is a responsive web app built with Next.js, styled using Tailwind CSS, and enhanced with animations via Framer Motion. It uses MUI for UI components and follows a clean folder structure for scalability.",
    image: cypso,
    technologies: ["React", "TypeScript", "Tailwind", "Next.js", "Git"],
    github: "https://github.com/",
    demo: "https://www.cypsolabs.com/",
  },
  {
    title: "Coffee Shop Management",
    description: "A comprehensive MERN stack web app for managing inventory, customers, employees, and finances with real-time updates and reporting.",
    image: coffee,
    technologies: ["MongoDB", "Express.js", "React", "Node"],
    github: "https://github.com/tharushamadhushan/coffee",
    demo: "#",
  },
  {
    title: "Shoe Shop Management",
    description: "A full-stack system for managing shoe inventory, sales, and customer data using Spring Boot and MySQL.",
    image: shoeshop,
    technologies: ["Spring Boot", "JWT", "MySQL", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/username/motionmentor",
    demo: "#",
  },
];

const Projects: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // Auto-play
  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % projects.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlay, projects.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
    setIsAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
    setIsAutoPlay(false);
  };

  return (
    <section
      id="projects"
      className="relative min-h-screen px-6 md:px-16 py-20 bg-gradient-to-br from-black via-slate-900 to-black text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-yellow-400 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-orange-600 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Title */}
      <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 relative z-10">
        <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-600 bg-clip-text text-transparent animate-pulse">
          Projects
        </span>
      </h2>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Carousel Container */}
        <div className="relative h-[500px] md:h-[600px] overflow-hidden rounded-3xl">
          <div
            className="flex transition-transform duration-700 ease-in-out h-full"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {projects.map((proj, index) => (
              <div
                key={index}
                className="w-full flex-shrink-0 px-4 md:px-8 flex items-center justify-center"
              >
                {/* Glass Card */}
                <div className="group relative w-full max-w-5xl h-full bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-yellow-400/30 hover:border-yellow-400/60 transition-all duration-500">
                  
                  {/* Glow Effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400/50 via-transparent to-yellow-400/50 rounded-3xl blur-xl opacity-0 group-hover:opacity-70 transition-opacity duration-700 -z-10"></div>

                  <div className="h-full p-6 md:p-10 flex flex-col md:flex-row gap-8">
                    {/* Image */}
                    <div className="flex-1 relative overflow-hidden rounded-2xl">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-6 flex flex-col justify-center">
                      <div>
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                          {proj.title}
                        </h3>
                        <div className="h-1 w-20 bg-yellow-400 rounded-full"></div>
                      </div>

                      <p className="text-gray-300 text-lg leading-relaxed">
                        {proj.description}
                      </p>

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-3">
                        {proj.technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="px-4 py-2 bg-yellow-400/20 backdrop-blur-sm border border-yellow-400/40 text-yellow-300 font-medium rounded-full text-sm shadow-lg hover:bg-yellow-400/30 hover:shadow-yellow-400/40 transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex gap-4">
                        {proj.github && (
                          <a
                            href={proj.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-400 text-black font-bold rounded-xl shadow-lg hover:bg-yellow-300 hover:shadow-yellow-400/50 transition-all duration-300"
                          >
                            <FaGithub /> GitHub
                          </a>
                        )}
                        {proj.demo && proj.demo !== "#" && (
                          <a
                            href={proj.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-700 text-white font-bold rounded-xl shadow-lg hover:bg-gray-600 transition-all duration-300"
                          >
                            <FaExternalLinkAlt /> Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-yellow-400/20 backdrop-blur-sm rounded-full border border-yellow-400/50 text-yellow-300 hover:bg-yellow-400/40 hover:text-white transition-all duration-300 shadow-lg z-20"
          aria-label="Previous"
        >
          <FaChevronLeft className="text-xl" />
        </button>

        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-yellow-400/20 backdrop-blur-sm rounded-full border border-yellow-400/50 text-yellow-300 hover:bg-yellow-400/40 hover:text-white transition-all duration-300 shadow-lg z-20"
          aria-label="Next"
        >
          <FaChevronRight className="text-xl" />
        </button>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === currentIndex
                  ? "bg-yellow-400 w-10 shadow-lg shadow-yellow-400/50"
                  : "bg-gray-600 hover:bg-gray-500"
              }`}
            />
          ))}
        </div>

        {/* Counter */}
        <p className="text-center mt-4 text-gray-400 text-sm">
          Project <span className="text-yellow-400 font-bold">{currentIndex + 1}</span> / {projects.length}
        </p>
      </div>
    </section>
  );
};

export default Projects;