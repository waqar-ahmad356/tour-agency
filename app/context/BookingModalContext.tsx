"use client";

import { createContext, useContext, useState } from "react";

type TourType = {
  _id: string;
  title: string;
  price: number;
  image: string;
};

type BookingContextType = {
  isOpen: boolean;
  selectedTour: TourType | null;
  openModal: (tour: TourType) => void;
  closeModal: () => void;
};

const BookingModalContext = createContext<BookingContextType | null>(null);

export function BookingModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTour, setSelectedTour] = useState<TourType | null>(null);

  const openModal = (tour: TourType) => {
    setSelectedTour(tour);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedTour(null);
  };

  return (
    <BookingModalContext.Provider
      value={{ isOpen, selectedTour, openModal, closeModal }}
    >
      {children}
    </BookingModalContext.Provider>
  );
}

export function useBookingModal() {
  const context = useContext(BookingModalContext);
  if (!context)
    throw new Error("useBookingModal must be used inside BookingModalProvider");
  return context;
}
