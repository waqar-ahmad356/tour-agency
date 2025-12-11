// services/booking.service.ts

import axios from "axios";

export type BookingPayload = {
  tourId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bookingDate: string;
  guests: number;
  totalPrice: number;
  specialRequests?: string;
};

export const createBooking = async (payload: BookingPayload) => {
  const { data } = await axios.post("/api/bookings", payload);
  return data;
};

export const getAllBookings = async () => {
  const { data } = await axios.get("/api/bookings");
  return data;
};

export const getTourBookings = async (userEmail: string) => {
  const { data } = await axios.get(`/api/bookings?userEmail=${userEmail}`);
  return data;
};

export const cancelBooking = async (id: string) => {
  const { data } = await axios.patch(`/api/bookings/${id}`, { status: 'cancelled' });
  return data;
};
