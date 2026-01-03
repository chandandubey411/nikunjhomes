import { MapPin, Home, MessageCircle } from "lucide-react";
export default function Properties() {
  const properties = [
    {
      id: 1,
      type: "Buy",
      title: "2 BHK Builder Floor",
      location: "Indirapuram, Ghaziabad",
      price: "₹65 Lakh",
      image: "/2bhk.png",
    },
    {
      id: 2,
      type: "Buy",
      title: "3 BHK Luxury Apartment",
      location: "Vaishali, Ghaziabad",
      price: "₹1.1 Crore",
      image:
        "https://miro.medium.com/v2/resize:fit:1200/1*21_FKM6sRAPWUzsFIlWr_w.jpeg",
    },
    {
      id: 3,
      type: "Rent",
      title: "2 BHK Flat on Rent",
      location: "Niti Khand, Indirapuram",
      price: "₹18,000 / month",
      image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c",
    },
    {
      id: 4,
      type: "Rent",
      title: "Commercial Office Space",
      location: "Noida Sector 62",
      price: "₹35,000 / month",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
    },
    {
      id: 5,
      type: "Buy",
      title: "2 BHK Ready to Move Flat",
      location: "Vasundhara, Ghaziabad",
      price: "₹58 Lakh",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    },
    {
      id: 6,
      type: "Buy",
      title: "4 BHK Premium Apartment",
      location: "Noida Extension",
      price: "₹1.45 Crore",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    },
    {
      id: 7,
      type: "Rent",
      title: "1 BHK Studio Apartment",
      location: "Vaishali, Ghaziabad",
      price: "₹12,000 / month",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    },
    {
      id: 8,
      type: "Rent",
      title: "3 BHK Semi-Furnished Flat",
      location: "Indirapuram, Ghaziabad",
      price: "₹25,000 / month",
      image: "https://images.unsplash.com/photo-1586105251261-72a756497a11",
    },
    {
      id: 9,
      type: "Buy",
      title: "Commercial Shop Space",
      location: "Shipra Mall Area, Ghaziabad",
      price: "₹75 Lakh",
      image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    },
    {
      id: 10,
      type: "Rent",
      title: "Office Space for IT Company",
      location: "Sector 63, Noida",
      price: "₹55,000 / month",
      image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36",
    },
  ];

  return (
    <div className="bg-white text-gray-900">
      {/* ================= HERO ================= */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-extrabold mb-4">Available Properties</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Explore residential and commercial properties for buying and renting
            with Nikunj Homes in Indirapuram and NCR.
          </p>
        </div>
      </section>

      {/* ================= PROPERTY LIST ================= */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div
              key={property.id}
              className="border rounded-2xl overflow-hidden hover:shadow-lg transition"
            >
              {/* IMAGE */}
              <div className="h-52 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
              </div>

              {/* CONTENT */}
              <div className="p-6">
                <span
                  className={`inline-block mb-3 px-3 py-1 text-sm font-semibold rounded-full ${
                    property.type === "Buy"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {property.type}
                </span>

                <h3 className="text-xl font-bold mb-2">{property.title}</h3>

                <p className="flex items-center gap-2 text-gray-600 mb-2">
                  <MapPin size={16} />
                  {property.location}
                </p>

                <p className="flex items-center gap-2 font-semibold mb-5">
                  <Home size={16} />
                  {property.price}
                </p>

                <a
                  href="https://wa.me/919560547010"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 border border-black rounded-full font-semibold hover:bg-black hover:text-white transition"
                >
                  <MessageCircle size={18} />
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-black text-white py-20 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold mb-4">
            Can’t Find the Right Property?
          </h2>
          <p className="text-gray-300 mb-8">
            Contact Nikunj Homes and let us help you find the perfect property
            that matches your needs and budget.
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
