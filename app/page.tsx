const services = [
  "Plumbing",
  "Heating",
  "Boiler repair",
  "Emergency callouts",
  "Electrical",
];

const features = [
  {
    title: "24/7 Availability",
    description:
      "Our AI receptionist never sleeps. Get answers and book appointments any time, day or night.",
    icon: "Clock",
  },
  {
    title: "Instant Booking",
    description:
      "Book a service call instantly without waiting on hold. Fast, efficient scheduling.",
    icon: "Calendar",
  },
  {
    title: "Never Miss a Call",
    description:
      "Every enquiry is captured and responded to, ensuring no business opportunity is lost.",
    icon: "Phone",
  },
];

export default function Home() {
  const bookingLink = process.env.GOOGLE_CALENDAR_BOOKING_LINK || "#book";

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center px-6 py-20"
        style={{
          background:
            "linear-gradient(135deg, #24408f 0%, #1a3070 50%, #dc2626 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            R Pearson Electrical &amp; Plumbing
          </h1>
          <p className="text-xl md:text-2xl mb-10 opacity-90">
            24/7 emergency electrical and plumbing services in Leeds &amp; Bradford
          </p>
          <a
            href="#widget"
            className="inline-block bg-white text-[#24408f] font-bold px-8 py-4 rounded-full text-lg hover:bg-opacity-90 transition-all shadow-lg"
          >
            Try AI Receptionist
          </a>
          <p className="mt-6 opacity-75">+44 7796 000600 &middot; Leeds</p>
        </div>
      </section>

      {/* Widget Section */}
      <section id="widget" className="py-20 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            Talk to Our AI Receptionist
          </h2>
          <p className="text-gray-600 mb-10">
            Get instant answers, book a service, or report an emergency &mdash; 24/7.
          </p>
          <iframe
            src="/widget.html"
            title="AI Voice Receptionist"
            width="100%"
            height="600"
            style={{ border: "none", borderRadius: "12px" }}
          />
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service}
                className="p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                style={{ borderTop: "4px solid #24408f" }}
              >
                <h3 className="text-xl font-semibold text-gray-900">
                  {service}
                </h3>
                <p className="mt-2 text-gray-500">
                  Professional {service.toLowerCase()} services for homes and
                  businesses in Leeds.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Features Section */}
      <section className="py-20 px-6" style={{ background: "#f8faff" }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-900">
            Why an AI Receptionist?
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Our AI receptionist handles calls, books jobs, and answers questions
            &mdash; so you never miss a customer.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center p-6">
                <div className="text-5xl mb-4 text-[#24408f] font-bold">[{feature.icon}]</div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-20 px-6 text-white text-center"
        style={{ background: "#24408f" }}
      >
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="opacity-90 mb-10">
            Book a demo call and see how an AI receptionist can transform your
            business.
          </p>
          <a
            href={bookingLink}
            className="inline-block bg-[#dc2626] text-white font-bold px-10 py-4 rounded-full text-lg hover:bg-[#b91c1c] transition-all shadow-lg"
          >
            Book a Demo Call
          </a>
        </div>
      </section>
    </main>
  );
}
