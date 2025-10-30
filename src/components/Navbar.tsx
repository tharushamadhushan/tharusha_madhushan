import { useState } from "react";
import { FaDownload } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-8xl mx-auto px-6 lg:px-16 py-4 flex justify-between items-center">

        {/* Desktop Menu */}
        <ul className="hidden lg:flex space-x-15 text-white">
          <li><a href="#home" className="px-4 py-2 rounded-full text-md shadow-md hover:bg-gradient-to-r from-yellow-500 to-orange-500 hover:text-black transition">Home</a></li>
          <li><a href="#about" className="px-4 py-2 rounded-full text-md shadow-md hover:bg-gradient-to-r from-yellow-500 to-orange-500 hover:text-black transition">About</a></li>
          <li><a href="#projects" className="px-4 py-2 rounded-full text-md shadow-md hover:bg-gradient-to-r from-yellow-500 to-orange-500 hover:text-black transition">Projects</a></li>
          <li><a href="#skills" className="px-4 py-2 rounded-full text-md shadow-md hover:bg-gradient-to-r from-yellow-500 to-orange-500 hover:text-black transition">Skills</a></li>
          <li><a href="#experience-education" className="px-4 py-2 rounded-full text-md shadow-md hover:bg-gradient-to-r from-yellow-500 to-orange-500 hover:text-black transition">Education & Experience</a></li>
          <li><a href="#contact" className="px-4 py-2 rounded-full text-md shadow-md hover:bg-gradient-to-r from-yellow-500 to-orange-500 hover:text-black transition">Contact</a></li>
          <a
            href="/assets/files/Tharusha Resume.pdf"
            download="Tharusha Resume.pdf"
            className="flex px-3 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold rounded-sm shadow-lg hover:bg-yellow-300 transition"
          >
            Download Resume
            <span className="pl-2 pt-1"><FaDownload /></span>
          </a>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <ul className="lg:hidden bg-white shadow-md flex flex-col space-y-4 px-6 py-4 text-gray-700 font-medium">
          <li><a href="#home" className="px-4 py-2 rounded-full text-md hover:bg-gradient-to-r from-red-400 to-yellow-400 hover:text-black transition">Home</a></li>
          <li><a href="#about" className="px-4 py-2 rounded-full text-md hover:bg-yellow-400 hover:text-black transition">About</a></li>
          <li><a href="#projects" className="px-4 py-2 rounded-full text-md hover:bg-yellow-400 hover:text-black transition">Projects</a></li>
          <li><a href="#skills" className="px-4 py-2 rounded-full text-md hover:bg-yellow-400 hover:text-black transition">Skills</a></li>
          <li><a href="#experience-education" className="px-4 py-2 rounded-full text-md hover:bg-yellow-400 hover:text-black transition">Education & Experience</a></li>
          <li><a href="#contact" className="px-4 py-2 rounded-full text-md hover:bg-yellow-400 hover:text-black transition">Contact</a></li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
