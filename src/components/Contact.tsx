import React, { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // You can integrate email sending service like EmailJS or backend API
    alert(`Message sent! Name: ${formData.name}, Email: ${formData.email}`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-16 bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white"
    >
      {/* Left: Contact Info */}
      <div className="flex-1 mb-10 md:mb-0 md:mr-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-yellow-400 to-orange-600 text-transparent bg-clip-text">Contact Me</h2>
        <p className="text-gray-300 mb-6">
          I’d love to hear from you! Whether you have a question, project idea, or just want to connect, feel free to reach out.
        </p>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 text-gray-300">
            <FaEnvelope className="text-yellow-400 text-xl" />
            <span>tharushamadhushan555@gmail.com</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <FaPhoneAlt className="text-yellow-400 text-xl" />
            <span>+94 76 943 5569</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <FaMapMarkerAlt className="text-yellow-400 text-xl" />
            <span>Colombo, Sri Lanka</span>
          </div>
        </div>
      </div>

      {/* Right: Contact Form */}
      <div className="flex-1 w-full max-w-md">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 bg-gray-800 p-8 rounded-2xl shadow-lg"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="p-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="p-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="p-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 h-32 resize-none"
            required
          />
          <button
            type="submit"
            className="group relative inline-flex items-center gap-2 px-6 py-3 bg-yellow-400/20 backdrop-blur-md border border-yellow-400/30 text-yellow-300 font-semibold rounded-xl shadow-lg shadow-yellow-500/10hover:bg-yellow-400/30 hover:border-yellow-400/50 hover:shadow-yellow-400/20 transition-all duration-300 overflow-hidden">
            <span className="absolute inset-0 -z-10 bg-gradient-to-r from-yellow-400/40 to-transparent opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700"></span>
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
