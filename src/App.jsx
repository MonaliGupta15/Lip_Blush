
import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({ name: "", phone: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Lead submitted");
  };

  return (
    <div className="font-sans">
      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-black text-white flex justify-around p-3 z-50">
        <a href="#form" className="font-semibold">Book Now</a>
        <a href="https://wa.me/919999999999" target="_blank">WhatsApp</a>
        <a href="tel:+919999999999">Call</a>
      </div>

      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-pink-100 to-white">
      <h1 className="text-4xl font-bold mb-4">
           Lip Blushing in Delhi
      </h1>

      <p className="text-gray-600 mb-6 max-w-md">
        Achieve naturally tinted, fuller lips with our premium Korean lip blush technique
      </p>

     <button className="bg-black text-white px-8 py-3 rounded-full shadow-lg hover:scale-105 transition">
       Book Appointment
     </button>
    </section>
      {/* Before After */}
      <section className="px-4 py-10">
      <h2 className="text-2xl font-semibold mb-6 text-center">
      Before & After
      </h2>

      <div className="grid grid-cols-2 gap-4">
      <div>
      <img
      src="https://images.unsplash.com/photo-1596462502278-27bfdc403348"
      alt="Before lip blushing"
      className="rounded-lg"
      />
      <p className="text-center mt-2 text-sm">Before</p>
      </div>

      <div>
      <img
      src="https://images.unsplash.com/photo-1604654894610-df63bc536371"
      alt="After lip blushing"
      className="rounded-lg"
      />
      <p className="text-center mt-2 text-sm">After</p>
      </div>
      </div>
      </section>

      {/* Benefits */}
      <section className="px-4 py-10 bg-pink-50">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Benefits
        </h2>
        <ul className="space-y-3 text-center">
          <li>✔ Natural looking tint</li>
          <li>✔ Fuller lips appearance</li>
          <li>✔ Long lasting (2-3 years)</li>
          <li>✔ Saves daily makeup time</li>
        </ul>
      </section>

      {/* Procedure */}
      <section className="px-4 py-10">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Procedure
        </h2>
        <ol className="space-y-3">
          <li>1. Consultation</li>
          <li>2. Color selection</li>
          <li>3. Numbing</li>
          <li>4. Pigment application</li>
          <li>5. Healing process</li>
        </ol>
      </section>

      {/* Pricing */}
      <section className="px-4 py-10 bg-pink-50 text-center">
        <h2 className="text-2xl font-semibold mb-4">Pricing</h2>
        <p className="text-xl">Starting from ₹4,999</p>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-10">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Testimonials
        </h2>
        <div className="space-y-4">
          <div className="p-4 shadow rounded">
            "Amazing results! Totally worth it."
          </div>
          <div className="p-4 shadow rounded">
            "My lips look naturally pink now!"
          </div>
        </div>
      </section>

      {/* Lead Form */}
      <section id="form" className="px-4 py-10 bg-black text-white">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Book Your Appointment
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full p-3 rounded text-black"
            required
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="tel"
            placeholder="Phone"
            className="w-full p-3 rounded text-black"
            required
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <button className="w-full bg-pink-500 py-3 rounded">
            Submit
          </button>
        </form>
      </section>

      {/* SEO Meta (add in index.html) */}
      {/*
      <title>Lip Blushing in Delhi</title>
      <meta name="description" content="Premium Korean lip blushing in Delhi" />
      */}

      {/* Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BeautySalon",
            name: "Lip Blushing Delhi",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Delhi",
              addressCountry: "IN"
            },
            telephone: "+919999999999"
          })
        }}
      />
    </div>
  );
}

