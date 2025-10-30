import React from "react";
import { 
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, 
  FaPython, FaJava 
} from "react-icons/fa";
import { 
  SiTailwindcss, SiSpringboot, SiMongodb, SiJavascript, 
  SiTypescript, SiAngular, SiMysql, SiGo, 
  SiNextdotjs, SiExpress 
} from "react-icons/si";


const skills = [
  // Frontend
  { name: "React", icon: <FaReact className="text-blue-400 text-4xl" /> },
  { name: "Angular", icon: <SiAngular className="text-red-600 text-4xl" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-white text-4xl" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400 text-4xl" /> },

  // Backend
  { name: "Spring Boot", icon: <SiSpringboot className="text-green-500 text-4xl" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-400 text-4xl" /> },
  { name: "Express.js", icon: <SiExpress className="text-gray-300 text-4xl" /> },

  // Databases
  { name: "MongoDB", icon: <SiMongodb className="text-green-600 text-4xl" /> },
  { name: "MySQL", icon: <SiMysql className="text-blue-500 text-4xl" /> },

  // Languages
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-400 text-4xl" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-500 text-4xl" /> },
  { name: "Java", icon: <FaJava className="text-red-600 text-4xl" /> },
  { name: "Python", icon: <FaPython className="text-yellow-300 text-4xl" /> },
  { name: "Go", icon: <SiGo className="text-cyan-500 text-4xl" /> },

  // Tools & Cloud
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500 text-4xl" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-500 text-4xl" /> },
  { name: "Git", icon: <FaGitAlt className="text-red-500 text-4xl" /> },
];

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col items-center justify-center px-6 md:px-16 bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white"
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
        My <span className="bg-gradient-to-r from-yellow-400 to-orange-600 text-transparent bg-clip-text">Skills</span>
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center p-6 bg-gray-800 rounded-2xl shadow-lg hover:scale-105 hover:shadow-yellow-500/30 transition-transform duration-500"
          >
            {skill.icon}
            <p className="mt-3 text-lg font-medium">{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
