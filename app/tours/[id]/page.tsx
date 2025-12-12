"use client";

import { useTour } from "@/hooks/reactQuery/useTours";
import { useDispatch } from "react-redux";
import { selectTour } from "@/store/bookingSlice";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useParams } from "next/navigation";
import ReviewSection from "@/components/ReviewSection";
import Spinner from "@/components/Spinner";

export default function TourDetails() {
  const params = useParams(); // <-- get params in client component
  const id = params?.id; // safely get the ID

  const { data: tour, isLoading, error } = useTour(id as string);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleBookTour = () => {
    if (tour && id) {
      // Add the _id property to the tour object
      const tourWithId = { ...tour, _id: id };
      dispatch(selectTour(tourWithId));
      router.push(`/booking/checkout?tourId=${id}`);
    }
  };

  if (isLoading) {
    return (
      <div className="text-center">
        <Spinner size="lg" className="mx-auto mb-4" />
        <p className="text-gray-600">Loading bookings...</p>
      </div>
    );
  }

  if (error || !tour) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold text-red-500">Tour Not Found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow p-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* LEFT - GALLERY */}
        <div>
          <div className="relative w-full h-96 rounded-xl overflow-hidden">
            <Image
              src={tour.images[0] || tour.image}
              alt={tour.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="grid grid-cols-4 gap-4 mt-4">
            {tour.images?.slice(0, 4)?.map((img, index) => (
              <div
                key={index}
                className="relative h-24 rounded-lg overflow-hidden"
              >
                <Image
                  src={img}
                  alt={tour.title}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT - DETAILS */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{tour.title}</h1>
          <p className="text-gray-600 mb-4">{tour.description}</p>

          <p className="text-3xl font-bold text-orange-500 mb-8">
            ${tour.price}
          </p>

          <button
            onClick={handleBookTour}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl text-lg font-semibold transition"
          >
            Book This Tour
          </button>

          <div className="mt-10">
            <h2 className="text-xl font-semibold mb-4">Tour Location</h2>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019842622914!2d144.9631!3d-37.814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577d3a7ac2c3877!2sVictoria%2C%20Australia!5e0!3m2!1sen!2sus!4v1611816782279"
              width="100%"
              height="250"
              allowFullScreen
              loading="lazy"
              className="rounded-xl"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <ReviewSection tourId={id as string} />
    </div>
  );
}
