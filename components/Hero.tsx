import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
        alt="Travel Hero"
        fill
        priority
        className="object-cover rounded-2xl"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 rounded-2xl"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl px-6 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Discover the World with Us
        </h1>

        <p className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
          Book unforgettable tours, adventures & experiences in top destinations
          around the world.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/tours"
            className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-full font-semibold transition"
          >
            Explore Tours
          </Link>

          <Link
            href="/contact"
            className="bg-white text-black hover:bg-gray-200 px-8 py-3 rounded-full font-semibold transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
