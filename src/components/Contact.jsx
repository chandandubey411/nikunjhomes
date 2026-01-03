import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-white text-gray-900">

      {/* ================= HERO ================= */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-extrabold mb-4">
            Contact Nikunj Homes
          </h1>
          <p className="text-gray-300 text-lg">
            Get in touch with us for property buying, selling, renting, or
            management services in Indirapuram and NCR.
          </p>
        </div>
      </section>

      {/* ================= CONTACT INFO ================= */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">

          {/* LEFT INFO */}
          <div>
            <h2 className="text-3xl font-extrabold mb-6">
              Reach Us
            </h2>

            <div className="space-y-6 text-gray-700">

              <div className="flex gap-4 items-start">
                <MapPin className="text-black mt-1" />
                <p>
                  Plot No. 738, SF-2, Second Floor,  
                  Niti Khand-1, Opposite ATS Gate No-4,  
                  Indirapuram, Ghaziabad
                </p>
              </div>

              <div className="flex gap-4 items-center">
                <Phone className="text-black" />
                <a
                  href="tel:9560547010"
                  className="font-semibold hover:underline"
                >
                  +91 95605 47010
                </a>
              </div>

              <div className="flex gap-4 items-center">
                <Mail className="text-black" />
                <a
                  href="mailto:nnikunjhomes@gmail.com"
                  className="font-semibold hover:underline"
                >
                  nnikunjhomes@gmail.com
                </a>
              </div>
            </div>

            {/* CTA BUTTONS */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="tel:9560547010"
                className="inline-flex items-center gap-2 px-6 py-3 border border-black rounded-full font-semibold hover:bg-black hover:text-white transition"
              >
                <Phone size={18} />
                Call Now
              </a>

              <a
                href="https://wa.me/919560547010"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            </div>
          </div>

          {/* RIGHT MAP */}
          <div className="w-full h-[400px] rounded-2xl overflow-hidden border">
            <iframe
              title="Nikunj Homes Location"
              src="https://www.google.com/maps?q=Niti%20Khand%201%20Indirapuram%20Ghaziabad&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-black text-white py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold mb-4">
            Need Property Assistance?
          </h2>
          <p className="text-gray-300 mb-8">
            Speak directly with our real estate experts for personalized
            guidance and reliable property solutions.
          </p>

          <a
            href="https://wa.me/919560547010"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition"
          >
            <MessageCircle size={20} />
            Chat on WhatsApp
          </a>
        </div>
      </section>

    </div>
  );
}
