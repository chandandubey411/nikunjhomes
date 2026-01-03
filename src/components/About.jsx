import { CheckCircle, Users, MapPin, Building2 } from "lucide-react";

export default function About() {
  return (
    <div className="bg-white text-gray-900">

      {/* ================= HERO ================= */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-extrabold mb-4">
            About Nikunj Homes
          </h1>
          <p className="text-gray-300 text-lg">
            Your trusted real estate consulting and property management partner
            in Indirapuram and NCR.
          </p>
        </div>
      </section>

      {/* ================= ABOUT CONTENT ================= */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div>
            <h2 className="text-3xl font-extrabold mb-6">
              Who We Are
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Nikunj Homes is a professional real estate consultancy and property
              management company based in Indirapuram, Ghaziabad. We assist
              individuals, families, and businesses with buying, selling,
              renting, and managing residential and commercial properties.
            </p>
            <p className="text-gray-600 leading-relaxed">
              With strong local market knowledge and a transparent working
              approach, we aim to simplify real estate transactions and deliver
              reliable property solutions to our clients.
            </p>
          </div>

          {/* RIGHT */}
          <div className="bg-gray-50 p-8 rounded-2xl shadow-sm">
            <h3 className="text-2xl font-bold mb-6">
              Why Clients Trust Us
            </h3>

            <ul className="space-y-4">
              <li className="flex gap-3">
                <CheckCircle className="text-green-600" />
                <span>Transparent & honest dealings</span>
              </li>
              <li className="flex gap-3">
                <Users className="text-green-600" />
                <span>Personalized property consultation</span>
              </li>
              <li className="flex gap-3">
                <MapPin className="text-green-600" />
                <span>Strong local expertise in NCR</span>
              </li>
              <li className="flex gap-3">
                <Building2 className="text-green-600" />
                <span>Residential & commercial property support</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= MISSION ================= */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold mb-6">
            Our Mission
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Our mission is to provide reliable, transparent, and professional
            real estate services that help clients make confident property
            decisions. We focus on building long-term relationships through
            trust, quality service, and local market expertise.
          </p>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-black text-white py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold mb-4">
            Let’s Work Together
          </h2>
          <p className="text-gray-300 mb-8">
            Whether you are looking to buy, sell, rent, or manage a property,
            Nikunj Homes is here to help you every step of the way.
          </p>

          <a
            href="https://wa.me/919560547010"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition"
          >
            Contact on WhatsApp
          </a>
        </div>
      </section>

    </div>
  );
}
