import { Link } from "react-router-dom";
import {
  Phone,
  MessageCircle,
  Home as HomeIcon,
  Building2,
  FileText,
  MapPin,
} from "lucide-react";

export default function Home() {
  return (
    <div className="bg-white text-gray-900">

      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[95vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa')] bg-cover bg-center scale-105"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT */}
          <div>
            <span className="inline-block mb-5 px-5 py-2 rounded-full bg-white/10 backdrop-blur text-white text-sm font-semibold tracking-wide">
              Trusted Real Estate Consultants
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
              Smart Property Solutions <br />
              in <span className="text-yellow-400">Indirapuram & NCR</span>
            </h1>

            <p className="mt-6 text-gray-200 text-lg max-w-xl leading-relaxed">
              Nikunj Homes helps you buy, sell, rent, and manage residential &
              commercial properties with complete transparency and local expertise.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="tel:9560547010"
                className="inline-flex items-center gap-2 px-7 py-4 bg-white text-black font-semibold rounded-full shadow hover:scale-105 transition"
              >
                <Phone size={18} />
                Call Now
              </a>

              <a
                href="https://wa.me/919560547010"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 bg-green-600 text-white font-semibold rounded-full shadow hover:bg-green-700 hover:scale-105 transition"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="hidden lg:block">
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-10 shadow-2xl">
              <h3 className="text-2xl font-bold mb-8">
                Why Choose Nikunj Homes
              </h3>

              <ul className="space-y-5">
                {[
                  {
                    icon: <HomeIcon />,
                    text: "Verified Residential & Commercial Properties",
                  },
                  {
                    icon: <Building2 />,
                    text: "Strong Local Market Expertise",
                  },
                  {
                    icon: <FileText />,
                    text: "Complete Documentation Assistance",
                  },
                  {
                    icon: <MapPin />,
                    text: "Property Management & Tenant Support",
                  },
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 items-start">
                    <div className="p-2 rounded-lg bg-black text-white">
                      {item.icon}
                    </div>
                    <span className="text-gray-700 font-medium">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-14">
            Our Core Services
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Buy / Sell Property",
                desc: "Transparent residential & commercial property transactions.",
                icon: <HomeIcon />,
              },
              {
                title: "Rental & Leasing",
                desc: "Tenant search, rent agreements & leasing support.",
                icon: <KeyIcon />,
              },
              {
                title: "Property Management",
                desc: "Rent collection, maintenance & tenant coordination.",
                icon: <Building2 />,
              },
            ].map((service, index) => (
              <div
                key={index}
                className="group bg-white p-10 rounded-2xl shadow hover:shadow-2xl transition hover:-translate-y-2"
              >
                <div className="h-14 flex items-center justify-around rounded-xl bg-black text-white mb-6 group-hover:scale-110 transition">
                  {service.icon}
                  <h3 className="text-xl font-bold ">{service.title}</h3>
                </div>
                
                <p className="text-gray-600 mb-6">{service.desc}</p>
                <Link
                  to="/services"
                  className="font-semibold text-black inline-flex items-center gap-1 group-hover:gap-2 transition"
                >
                  View Details →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= AREAS ================= */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-12">
            Areas We Serve
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Indirapuram",
              "Vaishali",
              "Kaushambi",
              "Noida",
              "Greater Noida",
              "Ghaziabad",
            ].map((area, index) => (
              <span
                key={index}
                className="px-7 py-3 rounded-full border font-semibold text-gray-700 hover:bg-black hover:text-white transition cursor-default"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-24 bg-gradient-to-r from-black to-gray-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            Looking for the Right Property?
          </h2>
          <p className="text-gray-300 mb-10">
            Speak directly with Nikunj Homes for trusted real estate guidance
            across NCR.
          </p>

          <div className="flex justify-center gap-5 flex-wrap">
            <a
              href="tel:9560547010"
              className="px-9 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition"
            >
              Call Now
            </a>
            <a
              href="https://wa.me/919560547010"
              target="_blank"
              rel="noopener noreferrer"
              className="px-9 py-4 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 hover:scale-105 transition"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/* TEMP ICON FIX */
function KeyIcon() {
  return <span className="text-xl">🔑</span>;
}
