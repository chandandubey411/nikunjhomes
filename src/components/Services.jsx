import { MessageCircle, FileText, Home, Building2, Key, ClipboardList } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Home className="w-8 h-8" />,
      title: "Property Buying Assistance",
      desc: "We help you find the right residential or commercial property based on your budget, location preference, and future value.",
      points: [
        "Verified property options",
        "Site visits & price negotiation",
        "End-to-end buying support",
      ],
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Property Selling Services",
      desc: "Sell your property faster with correct market pricing, professional listing, and serious buyer connections.",
      points: [
        "Market value assessment",
        "Buyer screening",
        "Smooth deal closure",
      ],
    },
    {
      icon: <Key className="w-8 h-8" />,
      title: "Rental & Leasing Services",
      desc: "We assist owners and tenants with hassle-free rentals, lease agreements, and tenant verification.",
      points: [
        "Tenant search & verification",
        "Rent agreement support",
        "Residential & commercial leasing",
      ],
    },
    {
      icon: <ClipboardList className="w-8 h-8" />,
      title: "Property Management",
      desc: "Complete property management solutions for landlords including tenant handling, rent collection, and maintenance coordination.",
      points: [
        "Tenant management",
        "Rent collection follow-up",
        "Property inspection & maintenance",
      ],
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Documentation & Legal Assistance",
      desc: "We provide support for all real-estate related documentation ensuring smooth and secure transactions.",
      points: [
        "Sale deed assistance",
        "Rent agreement & registry coordination",
        "Legal documentation support",
      ],
    },
  ];

  return (
    <div className="bg-white text-gray-900">

      {/* ================= HERO ================= */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-extrabold mb-4">
            Our Real Estate Services
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Nikunj Homes offers professional real estate consulting and property
            management services tailored to your needs in Indirapuram and NCR.
          </p>
        </div>
      </section>

      {/* ================= SERVICES LIST ================= */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

          {services.map((service, index) => (
            <div
              key={index}
              className="border rounded-2xl p-8 hover:shadow-lg transition"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-xl bg-gray-100 text-black">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold">{service.title}</h3>
              </div>

              <p className="text-gray-600 mb-4">{service.desc}</p>

              <ul className="space-y-2 mb-6">
                {service.points.map((point, i) => (
                  <li key={i} className="flex gap-2 text-gray-700">
                    <span className="text-green-600">✔</span>
                    {point}
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/919560547010"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-black rounded-full font-semibold hover:bg-black hover:text-white transition"
              >
                <MessageCircle size={18} />
                Enquire on WhatsApp
              </a>
            </div>
          ))}

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-black text-white py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold mb-4">
            Need Expert Real Estate Guidance?
          </h2>
          <p className="text-gray-300 mb-8">
            Contact Nikunj Homes today and let our professionals help you with
            buying, selling, renting, or managing your property.
          </p>

          <a
            href="https://wa.me/919560547010"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition"
          >
            <MessageCircle size={20} />
            WhatsApp Us
          </a>
        </div>
      </section>

    </div>
  );
}
