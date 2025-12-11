import mongoose, { Schema, model, models } from "mongoose";

const BookingSchema = new Schema(
  {
    tour: { type: String, required: true }, // tourId
    tourTitle: { type: String },
    tourImage: { type: String },
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
    userPhone: { type: String },
    userId: { type: String },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    bookingDate: { type: Date, required: true },
    guests: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    specialRequests: { type: String },
    status: { type: String, default: "pending" },
  },
  { timestamps: true }
);

const Booking = models.Booking || model("Booking", BookingSchema);
export default Booking;
