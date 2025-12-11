import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface BookingDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  guests: number;
  bookingDate: string;
  specialRequests?: string;
}

interface BookingState {
  selectedTour: any | null;
  bookingDetails: BookingDetails | null;
  isCheckingOut: boolean;
}

const initialState: BookingState = {
  selectedTour: null,
  bookingDetails: null,
  isCheckingOut: false,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    selectTour: (state, action: PayloadAction<any>) => {
      state.selectedTour = action.payload;
    },
    setBookingDetails: (state, action: PayloadAction<BookingDetails>) => {
      state.bookingDetails = action.payload;
    },
    startCheckout: (state) => {
      state.isCheckingOut = true;
    },
    completeCheckout: (state) => {
      state.isCheckingOut = false;
      state.selectedTour = null;
      state.bookingDetails = null;
    },
    clearBooking: (state) => {
      state.selectedTour = null;
      state.bookingDetails = null;
      state.isCheckingOut = false;
    },
  },
});

export const { selectTour, setBookingDetails, startCheckout, completeCheckout, clearBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
export type { BookingDetails };
