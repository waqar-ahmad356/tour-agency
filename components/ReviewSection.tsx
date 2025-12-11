"use client";

import { useState } from "react";
import ReviewForm from "./ReviewForm";
import ReviewList from "./ReviewList";

interface ReviewSectionProps {
  tourId: string;
}

export default function ReviewSection({ tourId }: ReviewSectionProps) {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleReviewSubmitted = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
      <div className="mb-8">
        <ReviewForm tourId={tourId} onReviewSubmitted={handleReviewSubmitted} />
      </div>
      
      <ReviewList tourId={tourId} refreshTrigger={refreshTrigger} />
    </div>
  );
}