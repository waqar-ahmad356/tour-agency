"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { useDeleteBooking, useGetBooking } from "@/hooks/reactQuery/useBook";
import Spinner from "@/components/Spinner";

const BookingPage = () => {
  const router = useRouter();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const { data: bookings, isLoading, isError } = useGetBooking(user?.email || "");

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const cancelMutation = useDeleteBooking(); // ✅ FIXED

  if (!isAuthenticated) {
    return <div className="min-h-screen flex items-center justify-center">Redirecting to login...</div>;
  }

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Spinner size="lg" className="mx-auto mb-4" />
          <p className="text-gray-600">Loading bookings...</p>
        </div>
      </div>
    );

  if (isError)
    return (
      <p className="text-center mt-10 text-red-500">Failed to load bookings.</p>
    );

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      confirmed: "bg-green-100 text-green-800 border-green-200",
      canceled: "bg-red-100 text-red-800 border-red-200",
      cancelled: "bg-red-100 text-red-800 border-red-200"
    };
    
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${statusStyles[status as keyof typeof statusStyles] || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Your Bookings</h1>
          <p className="text-gray-600">Manage and track your tour reservations</p>
        </div>

        {bookings?.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
            <p className="text-gray-500">You haven't made any tour reservations yet.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {bookings?.map((booking: any) => (
              <div key={booking._id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h2 className="text-2xl font-bold text-gray-900 mb-2">{booking.tourTitle}</h2>
                          {getStatusBadge(booking.status)}
                        </div>
                        {booking.tourImage && booking.tourImage !== "selectedTour.image" && (
                          <img src={booking.tourImage} alt={booking.tourTitle} className="w-20 h-20 rounded-lg object-cover" />
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <div>
                            <p className="text-gray-500">Booking Date</p>
                            <p className="font-medium text-gray-900">{new Date(booking.bookingDate).toLocaleDateString()}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          <div>
                            <p className="text-gray-500">Guests</p>
                            <p className="font-medium text-gray-900">{booking.guests} {booking.guests === 1 ? 'Person' : 'People'}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                          </svg>
                          <div>
                            <p className="text-gray-500">Total Price</p>
                            <p className="font-bold text-gray-900 text-lg">${booking.totalPrice}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          <div>
                            <p className="text-gray-500">Booked by</p>
                            <p className="font-medium text-gray-900">{booking.firstName} {booking.lastName}</p>
                          </div>
                        </div>
                      </div>
                      
                      {booking.specialRequests && (
                        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                          <p className="text-sm text-gray-600"><span className="font-medium">Special Requests:</span> {booking.specialRequests}</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex flex-col gap-2 lg:ml-6">
                      <button
                        onClick={() => cancelMutation.mutate(booking._id)}
                        disabled={booking.status === "canceled" || booking.status === "cancelled" || cancelMutation.isPending}
                        className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center ${
                          booking.status === "canceled" || booking.status === "cancelled"
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : "bg-red-500 hover:bg-red-600 text-white shadow-sm hover:shadow disabled:opacity-50"
                        }`}
                      >
                        {cancelMutation.isPending ? (
                          <div className="flex items-center space-x-2">
                            <Spinner size="sm" className="border-white border-t-transparent" />
                            <span>Canceling...</span>
                          </div>
                        ) : booking.status === "canceled" || booking.status === "cancelled" ? (
                          "Canceled"
                        ) : (
                          "Cancel Booking"
                        )}
                      </button>
                      
                      <p className="text-xs text-gray-500 text-center">
                        Booked on {new Date(booking.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingPage;
