import { BookingPayload, cancelBooking, createBooking, getTourBookings } from "@/services/bookingService";
import { useMutation, useQueryClient,useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";



export const useBook = (closeModal) => {
  const queryClient = useQueryClient();
  const router=useRouter()

  const mutation = useMutation({
    mutationFn: (payload: BookingPayload) => createBooking(payload),
    onSuccess: () => {
      // Invalidate bookings cache to refetch
      closeModal()
      router.push(`/bookings`)
      
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
    onError: (error: any) => {
      console.error("Booking error:", error);
    },
  });

  return mutation;
};
export const useGetBooking = (userEmail: string ) => {
  return useQuery<any | null, Error>({
    queryKey: ["bookings", userEmail], 
    queryFn: () => getTourBookings(userEmail), 
   
  });
};

export const useDeleteBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => cancelBooking(id),

    onSuccess: (_, id) => {
      console.log("Booking deleted:", id);

      // Refetch list
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },

    onError: (error: any) => {
      console.error("Delete error:", error);
    },
  });
};