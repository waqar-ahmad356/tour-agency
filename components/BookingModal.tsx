import { useBook } from "@/hooks/reactQuery/useBook";
import { useBookingModal } from "@/app/context/BookingModalContext";
import { useRouter } from "next/navigation";
import Spinner from "@/components/Spinner";

const BookingModal = () => {
  const { isOpen, selectedTour, closeModal } = useBookingModal();
  const {
    mutate: bookTour,
    isError,
    isSuccess,
    isPending,
  } = useBook(closeModal);
  const router = useRouter();
  const handleCheckout = () => {
    if (!selectedTour) return;
    bookTour({
      tourId: selectedTour._id,
      firstName: "Waqar",
      lastName: "Ahmad",
      email: "test@gmail.com",
      phone: "03123456789",
      bookingDate: new Date().toISOString(),
      guests: 2,
      totalPrice: selectedTour.price * 2,
    });
  };

  if (!isOpen || !selectedTour) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">{selectedTour.title}</h2>
        <p className="mb-2">Price per person: ${selectedTour.price}</p>
        <p className="mb-4">Total: ${selectedTour.price * 2}</p>

        <button
          onClick={handleCheckout}
          disabled={isPending}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg disabled:opacity-50 flex items-center justify-center"
        >
          {isPending ? (
            <div className="flex items-center space-x-2">
              <Spinner size="sm" className="border-white border-t-transparent" />
              <span>Processing...</span>
            </div>
          ) : (
            "Checkout"
          )}
        </button>

        <button
          onClick={closeModal}
          className="w-full mt-2 py-2 border rounded-lg"
        >
          Cancel
        </button>

        {isError && <p className="mt-2 text-red-500">Booking failed.</p>}
        {isSuccess && (
          <p className="mt-2 text-green-600">Booking successful!</p>
        )}
      </div>
    </div>
  );
};
export default BookingModal;
