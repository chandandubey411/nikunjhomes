import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">

        {/* ================= BRAND ================= */}
        <div>
          <img
            src={logo}
            alt="Nikunj Homes"
            className="h-14 mb-4 bg-white p-2 rounded"
          />
          <p className="text-sm leading-relaxed">
            Nikunj Homes is a professional real estate consultancy and property
            management company based in Indirapuram, Ghaziabad, offering reliable
            property solutions across NCR.
          </p>
        </div>

        {/* ================= QUICK LINKS ================= */}
        <div>
          <h4 className="text-white font-bold mb-4">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/" className="hover:text-white">Home</Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white">Services</Link>
            </li>
            <li>
              <Link to="/properties" className="hover:text-white">Properties</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white">About Us</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">Contact</Link>
            </li>
          </ul>
        </div>

        {/* ================= SERVICES ================= */}
        <div>
          <h4 className="text-white font-bold mb-4">Our Services</h4>
          <ul className="space-y-3 text-sm">
            <li>Property Buying & Selling</li>
            <li>Rental & Leasing</li>
            <li>Property Management</li>
            <li>Documentation Assistance</li>
            <li>Real Estate Consulting</li>
          </ul>
        </div>

        {/* ================= CONTACT ================= */}
        <div>
          <h4 className="text-white font-bold mb-4">Contact Info</h4>

          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={18} />
              <span>
                Plot No. 738, SF-2, Second Floor,  
                Niti Khand-1, Opposite ATS Gate No-4,  
                Indirapuram, Ghaziabad
              </span>
            </li>

            <li className="flex gap-3 items-center">
              <Phone size={18} />
              <a href="tel:9560547010" className="hover:text-white">
                +91 95605 47010
              </a>
            </li>

            <li className="flex gap-3 items-center">
              <Mail size={18} />
              <a
                href="mailto:nnikunjhomes@gmail.com"
                className="hover:text-white"
              >
                nnikunjhomes@gmail.com
              </a>
            </li>
          </ul>

          {/* CTA */}
          <div className="mt-6 flex gap-3">
            <a
              href="tel:9560547010"
              className="px-4 py-2 border border-white rounded-full text-sm font-semibold hover:bg-white hover:text-black transition"
            >
              Call
            </a>
            <a
              href="https://wa.me/919560547010"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 px-4 py-2 bg-green-600 text-white rounded-full text-sm font-semibold hover:bg-green-700 transition"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
          </div>
        </div>

      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="border-t border-gray-800 py-4 text-center text-sm">
        © {new Date().getFullYear()} Nikunj Homes. All rights reserved.
      </div>
    </footer>
  );
}
