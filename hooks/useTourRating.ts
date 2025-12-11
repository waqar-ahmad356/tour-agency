import { useState, useEffect } from 'react';

interface TourRating {
  averageRating: number;
  totalReviews: number;
}

export function useTourRating(tourId: string) {
  const [rating, setRating] = useState<TourRating>({ averageRating: 0, totalReviews: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRating = async () => {
      try {
        const response = await fetch(`/api/reviews?tourId=${tourId}&limit=1`);
        if (response.ok) {
          const data = await response.json();
          setRating({
            averageRating: data.averageRating || 0,
            totalReviews: data.totalReviews || 0
          });
        }
      } catch (error) {
        console.error('Failed to fetch rating:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (tourId) {
      fetchRating();
    }
  }, [tourId]);

  return { ...rating, isLoading };
}