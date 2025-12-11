import mongoose, { Schema, model, models } from "mongoose";

const ReviewSchema = new Schema(
  {
    tourId: { type: String, required: true },
    userId: { type: String, required: true },
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    images: [{ type: String }], // Optional review images
    verified: { type: Boolean, default: false }, // Verified purchase
  },
  { timestamps: true }
);

const Review = models.Review || model("Review", ReviewSchema);
export default Review;