"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { selectTour } from "@/store/bookingSlice";
import { fetchTours, Tour } from "@/services/TourServices";
import TourFilters from "./TourFilters";

interface TourListProps {
  showFilters?: boolean;
}

export default function TourList({ showFilters = false }: TourListProps) {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const router = useRouter();
  const dispatch = useDispatch();

  const loadTours = async (categoryFilter?: string) => {
    setLoading(true);
    try {
      const filters: Record<string, string> = {};
      if (categoryFilter) {
        filters.category = categoryFilter;
      }
      const toursData = await fetchTours(filters);
      setTours(toursData);
    } catch (error) {
      console.error("Error loading tours:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTours(selectedCategory);
  }, [selectedCategory]);

  const handleCategoryFilter = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  const handleBookNow = (tour: Tour) => {
    dispatch(selectTour(tour));
    router.push("/booking/checkout");
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
            <div className="h-48 bg-gray-300"></div>
            <div className="p-4">
              <div className="h-4 bg-gray-300 rounded mb-2"></div>
              <div className="h-3 bg-gray-300 rounded mb-4"></div>
              <div className="h-8 bg-gray-300 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tours.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl font-semibold text-gray-600 mb-2">No tours available</h3>
        <p className="text-gray-500">Please check back later for new tours.</p>
      </div>
    );
  }

  return (
    <div>
      {showFilters && (
        <div className="mb-8">
          <TourFilters onFilter={handleCategoryFilter} />
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tours.map((tour) => (
          <div key={tour.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src={tour.image || "/placeholder-tour.jpg"}
              alt={tour.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              {tour.category && (
                <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded mb-2">
                  {tour.category.name}
                </span>
              )}
              <h3 className="text-lg font-semibold mb-2">{tour.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{tour.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-blue-600">${tour.price}</span>
                <button
                  onClick={() => handleBookNow(tour)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}