import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FaFacebookF, href: "#" },
    { icon: FaTwitter, href: "#" },
    { icon: FaInstagram, href: "#" },
    { icon: FaLinkedinIn, href: "#" },
    { icon: FaGithub, href: "#" },
  ];

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative bg-gradient-to-t from-black to-slate-900 text-gray-300 border-t border-yellow-400/20">
      {/* Optional: Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-transparent to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Left: Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">
              Tharusha <span className="text-yellow-400">Madhushan</span>
            </h3>
            <p className="text-sm text-gray-400 max-w-xs">
              Full Stack Developer | Crafting digital experiences with code & design.
            </p>
          </div>

          {/* Center: Quick Links */}
          <div className="flex justify-center">
            <div className="space-y-2">
              <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 text-sm inline-flex items-center group"
                    >
                      <span className="w-4 h-px bg-yellow-400/50 mr-2 scale-0 group-hover:scale-100 transition-transform"></span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Social Icons */}
          <div className="flex justify-center md:justify-end">
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="
                      group relative w-10 h-10 flex items-center justify-center 
                      rounded-full 
                      bg-white/10 backdrop-blur-sm 
                      border border-white/20 
                      text-gray-400 
                      hover:bg-yellow-400/20 hover:border-yellow-400/50 
                      hover:text-yellow-300 
                      transition-all duration-300 
                      overflow-hidden
                      shadow-md hover:shadow-yellow-400/30
                    "
                  >
                    <span className="absolute inset-0 rounded-full bg-yellow-400 opacity-0 group-hover:opacity-30 scale-50 group-hover:scale-100 transition-transform duration-500"></span>
                    <Icon className="relative z-10 text-lg transition-colors duration-300" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="mt-10 pt-6 border-t border-white/10 text-center">
          <p className="text-xs text-gray-500">
            © {currentYear} Tharusha Madhushan. All rights reserved. 
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;