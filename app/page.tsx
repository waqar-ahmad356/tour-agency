"use client";

import CTA from "@/components/CTA";
import Destinations from "@/components/Destinations";
import Hero from "@/components/Hero";
import Link from "next/link";
import TourCard from "@/components/TourCard";
import WhyChooseUs from "@/components/WhyChooseUs";
import { useTours } from "@/hooks/reactQuery/useTours";
import Spinner from "@/components/Spinner";

export default function HomePage() {
  const { data: tours, isLoading, error } = useTours();

  if (error) {
    return (
      <p className="text-center mt-10 text-red-500">Failed to load tours.</p>
    );
  }

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      <Hero />
      <Destinations />

      {/* Interactive Map Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Explore Our Tour Destinations
            </h2>
            <p className="text-gray-600">
              Discover amazing places around the world with our guided tours
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Map */}
            <div className="lg:col-span-2">
              <div className="relative h-96 lg:h-[500px] rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24176.251761407!2d-73.96828678359375!3d40.75895715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2588f046ee661%3A0xa0b3281fcecc08c!2sManhattan%2C%20New%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1635959999999!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-xl"
                ></iframe>

                {/* Map Markers Overlay */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1/4 left-1/3 transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
                    <div className="bg-orange-500 text-white px-3 py-2 rounded-lg shadow-lg text-sm font-semibold animate-bounce">
                      🏔️ Swiss Alps
                    </div>
                  </div>
                  <div className="absolute top-2/3 right-1/4 transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
                    <div
                      className="bg-blue-500 text-white px-3 py-2 rounded-lg shadow-lg text-sm font-semibold animate-bounce"
                      style={{ animationDelay: "0.5s" }}
                    >
                      🏖️ Maldives
                    </div>
                  </div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
                    <div
                      className="bg-green-500 text-white px-3 py-2 rounded-lg shadow-lg text-sm font-semibold animate-bounce"
                      style={{ animationDelay: "1s" }}
                    >
                      🗼 Paris
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Destination List */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold mb-4">
                Popular Destinations
              </h3>

              <div className="bg-gray-50 p-4 rounded-lg hover:bg-orange-50 transition cursor-pointer">
                <div className="flex items-center mb-2">
                  <span className="text-2xl mr-3">🏔️</span>
                  <div>
                    <h4 className="font-semibold">Swiss Alps, Switzerland</h4>
                    <p className="text-sm text-gray-600">
                      Mountain Adventure Tours
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">
                  Experience breathtaking mountain views and hiking trails
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg hover:bg-orange-50 transition cursor-pointer">
                <div className="flex items-center mb-2">
                  <span className="text-2xl mr-3">🏖️</span>
                  <div>
                    <h4 className="font-semibold">Maldives</h4>
                    <p className="text-sm text-gray-600">
                      Beach Paradise Tours
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">
                  Crystal clear waters and pristine beaches await
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg hover:bg-orange-50 transition cursor-pointer">
                <div className="flex items-center mb-2">
                  <span className="text-2xl mr-3">🗼</span>
                  <div>
                    <h4 className="font-semibold">Paris, France</h4>
                    <p className="text-sm text-gray-600">City Explorer Tours</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">
                  Discover the city of lights and romance
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg hover:bg-orange-50 transition cursor-pointer">
                <div className="flex items-center mb-2">
                  <span className="text-2xl mr-3">🏛️</span>
                  <div>
                    <h4 className="font-semibold">Rome, Italy</h4>
                    <p className="text-sm text-gray-600">Historical Tours</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">
                  Ancient history and incredible architecture
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg hover:bg-orange-50 transition cursor-pointer">
                <div className="flex items-center mb-2">
                  <span className="text-2xl mr-3">🌸</span>
                  <div>
                    <h4 className="font-semibold">Tokyo, Japan</h4>
                    <p className="text-sm text-gray-600">
                      Cultural Experience Tours
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-500">
                  Modern culture meets ancient traditions
                </p>
              </div>

              <Link
                href="/destinations"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition mt-4 block text-center"
              >
                View All Destinations
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">
            Featured Tours
          </h2>

          {/* Loading Spinner */}
          {isLoading && <Spinner size="lg" className="mx-auto mb-4" />}

          {/* Tours Grid */}
          {tours && tours.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {tours.map((tour: any) => (
                <TourCard key={tour._id} tour={tour} />
              ))}
            </div>
          ) : (
            !isLoading && (
              <p className="text-center text-gray-500">No tours available.</p>
            )
          )}
        </div>
      </section>

      <WhyChooseUs />

      {/* Statistics Section */}
      <section className="py-16 bg-orange-500 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold mb-2">500+</h3>
              <p className="text-orange-100">Happy Customers</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">50+</h3>
              <p className="text-orange-100">Destinations</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">100+</h3>
              <p className="text-orange-100">Tour Packages</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">24/7</h3>
              <p className="text-orange-100">Customer Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            What Our Customers Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Amazing experience! The tour was well organized and our guide
                was fantastic. Highly recommend!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  S
                </div>
                <div>
                  <p className="font-semibold">Sarah Johnson</p>
                  <p className="text-sm text-gray-500">Mountain Adventure</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Perfect vacation! Everything was planned perfectly and the
                destinations were breathtaking."
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  M
                </div>
                <div>
                  <p className="font-semibold">Mike Chen</p>
                  <p className="text-sm text-gray-500">Beach Paradise</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Exceptional service and unforgettable memories. Will definitely
                book again!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  E
                </div>
                <div>
                  <p className="font-semibold">Emily Davis</p>
                  <p className="text-sm text-gray-500">City Explorer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-gray-300 mb-8">
            Subscribe to our newsletter for the latest travel deals and
            destination guides
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
