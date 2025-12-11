import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-20 bg-orange-500 text-white text-center">
      <h2 className="text-4xl font-bold mb-4">
        Ready for your next adventure?
      </h2>

      <p className="mb-8 text-lg">
        Book your dream tour today and get special discounts.
      </p>

      <Link
        href="/tours"
        className="bg-white text-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
      >
        View All Tours
      </Link>
    </section>
  );
}
