"use client";

import Image from "next/image";
import Link from "next/link";

const destinations = [
  {
    id: 1,
    name: "Swiss Alps, Switzerland",
    emoji: "🏔️",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    description: "Experience breathtaking mountain views and hiking trails",
    tours: 12,
    price: "From $899"
  },
  {
    id: 2,
    name: "Maldives",
    emoji: "🏖️",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
    description: "Crystal clear waters and pristine beaches await",
    tours: 8,
    price: "From $1299"
  },
  {
    id: 3,
    name: "Paris, France",
    emoji: "🗼",
    image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52",
    description: "Discover the city of lights and romance",
    tours: 15,
    price: "From $699"
  },
  {
    id: 4,
    name: "Rome, Italy",
    emoji: "🏛️",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5",
    description: "Ancient history and incredible architecture",
    tours: 10,
    price: "From $799"
  },
  {
    id: 5,
    name: "Tokyo, Japan",
    emoji: "🌸",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf",
    description: "Modern culture meets ancient traditions",
    tours: 14,
    price: "From $999"
  },
  {
    id: 6,
    name: "Santorini, Greece",
    emoji: "🏺",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff",
    description: "Stunning sunsets and white-washed buildings",
    tours: 7,
    price: "From $849"
  },
  {
    id: 7,
    name: "Bali, Indonesia",
    emoji: "🌺",
    image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1",
    description: "Tropical paradise with rich culture",
    tours: 11,
    price: "From $749"
  },
  {
    id: 8,
    name: "Iceland",
    emoji: "❄️",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
    description: "Northern lights and dramatic landscapes",
    tours: 6,
    price: "From $1199"
  },
  {
    id: 9,
    name: "Dubai, UAE",
    emoji: "🏙️",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
    description: "Luxury and modern architecture",
    tours: 9,
    price: "From $899"
  }
];

export default function DestinationsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">Explore Our Destinations</h1>
          <p className="text-xl text-orange-100">Discover amazing places around the world with our guided tours</p>
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <div key={destination.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48">
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-2xl">{destination.emoji}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{destination.name}</h3>
                <p className="text-gray-600 mb-4">{destination.description}</p>
                
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-gray-500">{destination.tours} tours available</span>
                  <span className="text-lg font-bold text-orange-500">{destination.price}</span>
                </div>
                
                <Link 
                  href="/tours"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition text-center block"
                >
                  View Tours
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Can't Find Your Dream Destination?</h2>
          <p className="text-gray-300 mb-8">Contact us to create a custom tour package just for you</p>
          <Link 
            href="/contact"
            className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-lg font-semibold transition inline-block"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}