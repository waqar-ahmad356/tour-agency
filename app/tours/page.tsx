"use client";

import { useState, useMemo, useEffect } from "react";

import TourCard from "@/components/TourCard";
import TourSearch from "@/components/TourSearch";
import TourFilters from "@/components/TourFilters";
import Pagination from "@/components/Pagination";
import Spinner from "@/components/Spinner";
import { Tour, fetchTours } from "@/services/TourServices";

export default function ToursPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 9;

  // Fetch tours with basic category filter
  const fetchToursData = async () => {
    setIsLoading(true);
    try {
      const filters: Record<string, string> = {};
      if (selectedCategory) filters.category = selectedCategory;
      
      const data = await fetchTours(filters);
      setTours(data);
    } catch (err) {
      setError('Error loading tours');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchToursData();
  }, [selectedCategory]);

  // Search filtered tours
  const filteredTours = useMemo(() => {
    if (!search) return tours;
    return tours.filter((tour) =>
      tour.title.toLowerCase().includes(search.toLowerCase()) ||
      tour.description.toLowerCase().includes(search.toLowerCase()) ||
      tour.location.toLowerCase().includes(search.toLowerCase())
    );
  }, [tours, search]);

  // Paginated Tours
  const paginatedTours = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredTours.slice(start, end);
  }, [filteredTours, page]);

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Spinner size="lg" className="mx-auto mb-4" />
        <p className="text-gray-600">Loading tours...</p>
      </div>
    </div>
  );
  if (error)
    return (
      <p className="text-center mt-10 text-red-500">Error loading tours.</p>
    );

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">
          Explore Our Tours
        </h1>

        {/* Search */}
        <div className="flex justify-center mb-8">
          <TourSearch onSearch={(value) => setSearch(value)} />
        </div>

        {/* Category Filters */}
        <div className="mb-8">
          <TourFilters 
            onFilter={(categoryId) => setSelectedCategory(categoryId)} 
            selectedCategory={selectedCategory}
          />
        </div>

        {/* Tours Grid */}
        {paginatedTours.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedTours.map((tour: Tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No tours found.</p>
        )}

        {/* Pagination */}
        <Pagination
          page={page}
          setPage={setPage}
          totalPages={Math.ceil(filteredTours.length / itemsPerPage)}
        />
      </div>
    </div>
  );
}
