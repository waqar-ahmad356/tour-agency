"use client";

import { useState } from "react";
import StarRating from "./StarRating";
import Spinner from "./Spinner";

interface ReviewFormProps {
  tourId: string;
  onReviewSubmitted: () => void;
}

export default function ReviewForm({ tourId, onReviewSubmitted }: ReviewFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    rating: 0,
    comment: "",
    userName: "",
    userEmail: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.rating === 0) return;

    setIsLoading(true);
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tourId,
          userId: `user_${Date.now()}`, // Temporary user ID
          ...formData,
        }),
      });

      if (response.ok) {
        setFormData({ rating: 0, comment: "", userName: "", userEmail: "" });
        setIsOpen(false);
        onReviewSubmitted();
      }
    } catch (error) {
      console.error("Review submission error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition"
      >
        Write a Review
      </button>
    );
  }

  return (
    <div className="bg-white border rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-semibold mb-4">Write a Review</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Rating</label>
          <StarRating
            rating={formData.rating}
            onRatingChange={(rating) => setFormData(prev => ({ ...prev, rating }))}
            size="lg"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Name</label>
            <input
              type="text"
              value={formData.userName}
              onChange={(e) => setFormData(prev => ({ ...prev, userName: e.target.value }))}
              required
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={formData.userEmail}
              onChange={(e) => setFormData(prev => ({ ...prev, userEmail: e.target.value }))}
              required
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Comment</label>
          <textarea
            value={formData.comment}
            onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
            required
            rows={4}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
            placeholder="Share your experience..."
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isLoading || formData.rating === 0}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition disabled:opacity-50 flex items-center justify-center"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <Spinner size="sm" className="border-white border-t-transparent" />
                <span>Submitting...</span>
              </div>
            ) : (
              "Submit Review"
            )}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}