"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

interface Booking {
  _id: string;
  tourId: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  numberOfPeople: number;
  bookingDate: string;
  totalAmount: number;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}

export default function AdminBookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated || !user?.isAdmin) {
      router.push("/");
    }
  }, [isAuthenticated, user, router]);

  useEffect(() => {
    if (params.id) {
      fetchBooking(params.id as string);
    }
  }, [params.id]);

  const fetchBooking = async (id: string) => {
    try {
      const response = await fetch(`/api/admin/bookings/${id}`);
      if (response.ok) {
        const data = await response.json();
        setBooking(data);
      }
    } catch (error) {
      console.error("Error fetching booking:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateBookingStatus = async (status: string) => {
    try {
      const response = await fetch(`/api/admin/bookings/${params.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (response.ok) {
        const updatedBooking = await response.json();
        setBooking(updatedBooking);
      }
    } catch (error) {
      console.error("Error updating booking:", error);
    }
  };

  if (!isAuthenticated || !user?.isAdmin) {
    return <div>Access Denied</div>;
  }

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (!booking) {
    return <div className="p-6">Booking not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="text-blue-600 hover:text-blue-800"
          >
            ← Back to Bookings
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold mb-6">Booking Details</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Customer Information</h3>
              <p><strong>Name:</strong> {booking.customerName}</p>
              <p><strong>Email:</strong> {booking.customerEmail}</p>
              <p><strong>Phone:</strong> {booking.customerPhone}</p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">Booking Information</h3>
              <p><strong>Booking ID:</strong> {booking._id}</p>
              <p><strong>People:</strong> {booking.numberOfPeople}</p>
              <p><strong>Date:</strong> {new Date(booking.bookingDate).toLocaleDateString()}</p>
              <p><strong>Amount:</strong> ${booking.totalAmount}</p>
              <p><strong>Status:</strong> 
                <span className={`ml-2 px-2 py-1 rounded text-sm ${
                  booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                  booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {booking.status}
                </span>
              </p>
            </div>
          </div>

          <div className="mt-6 flex gap-4">
            <button
              onClick={() => updateBookingStatus("confirmed")}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Confirm
            </button>
            <button
              onClick={() => updateBookingStatus("cancelled")}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}