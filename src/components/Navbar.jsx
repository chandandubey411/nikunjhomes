import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import logo from "../assets/logo.png"; // logo image path

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Properties", path: "/properties" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="Nikunj Homes"
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${
                  isActive
                    ? "text-black border-b-2 border-black"
                    : "text-gray-700 hover:text-black"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* DESKTOP CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:9560547010"
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold border border-black rounded-full hover:bg-black hover:text-white transition"
          >
            <Phone size={16} />
            Call
          </a>
          <a
            href="https://wa.me/919560547010"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-green-600 text-white rounded-full hover:bg-green-700 transition"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-gray-800"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 bg-black/60 z-50 transition ${
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="absolute top-0 right-0 w-[80%] max-w-sm h-full bg-white p-6">
          
          {/* CLOSE */}
          <button
            className="absolute top-4 right-4"
            onClick={() => setMobileOpen(false)}
          >
            <X size={26} />
          </button>

          {/* MOBILE LINKS */}
          <nav className="mt-12 flex flex-col gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `text-lg font-semibold ${
                    isActive ? "text-black" : "text-gray-700"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* MOBILE CTA */}
          <div className="mt-8 flex flex-col gap-3">
            <a
              href="tel:9560547010"
              className="flex items-center justify-center gap-2 px-4 py-3 font-semibold border border-black rounded-full"
            >
              <Phone size={18} />
              Call Now
            </a>
            <a
              href="https://wa.me/919560547010"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 font-semibold bg-green-600 text-white rounded-full"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
