"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { selectTour } from "@/store/bookingSlice";
import StarRating from "./StarRating";
import { useTourRating } from "@/hooks/useTourRating";

export default function TourCard({ tour }: any) {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { averageRating, totalReviews } = useTourRating(tour._id || tour.id);

  const handleBookNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    dispatch(selectTour(tour));
    router.push("/booking/checkout");
  };

  return (
    <div className="rounded-2xl overflow-hidden shadow-md bg-white hover:shadow-lg transition">
      <Link href={`/tours/${tour.id}`}>
        <div className="relative w-full h-52 cursor-pointer">
          <Image
            src={tour.images[0] || tour.image}
            alt={tour.title}
            fill
            className="object-cover"
          />
        </div>
      </Link>

      <div className="p-5">
        <Link href={`/tours/${tour.id}`}>
          <h3 className="font-semibold text-lg mb-2 cursor-pointer hover:text-blue-600">
            {tour.title}
          </h3>
        </Link>

        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {tour.description}
        </p>

        {/* Tour Details */}
        <div className="flex flex-wrap gap-2 mb-3 text-xs">
          {tour.category && (
            <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded">
              {tour.category.name}
            </span>
          )}
          {tour.duration && (
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
              {tour.duration} day{tour.duration > 1 ? "s" : ""}
            </span>
          )}
          {tour.difficulty && (
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
              {tour.difficulty}
            </span>
          )}
          {tour.maxGroupSize && (
            <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded">
              Max {tour.maxGroupSize}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 mb-4">
          <StarRating rating={Math.round(averageRating)} readonly size="sm" />
          <span className="text-sm text-gray-600">
            {averageRating > 0
              ? `${averageRating.toFixed(1)} (${totalReviews})`
              : "No reviews"}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <p className="text-orange-500 font-bold text-xl">${tour.price}</p>
          <button
            onClick={handleBookNow}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
