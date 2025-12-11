import Image from "next/image";

const destinations = [
  {
    name: "Paris, France",
    image: "https://images.unsplash.com/photo-1522098543979-ffc7f79a2a19",
  },
  {
    name: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
  },
  {
    name: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
  },
  {
    name: "Tokyo, Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e",
  },
];

export default function Destinations() {
  return (
    <section className="py-20 px-6 bg-white">
      <h2 className="text-3xl font-bold text-center mb-12">
        Popular Destinations
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {destinations.map((dest) => (
          <div
            key={dest.name}
            className="relative h-64 rounded-2xl overflow-hidden group"
          >
            <Image
              src={dest.image}
              alt={dest.name}
              fill
              className="object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="text-xl font-semibold text-white">
                {dest.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
