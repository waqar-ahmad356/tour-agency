const features = [
  {
    title: "Best Price Guarantee",
    desc: "We offer the most competitive prices in the market.",
    icon: "💸",
  },
  {
    title: "Handpicked Tours",
    desc: "Carefully selected tour packages for best experiences.",
    icon: "🌍",
  },
  {
    title: "24/7 Support",
    desc: "Our team is always available to assist you.",
    icon: "📞",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
        {features.map((item) => (
          <div
            key={item.title}
            className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition"
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
