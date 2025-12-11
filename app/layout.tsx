"use client";
import { ReactNode } from "react";
import { Provider } from "react-redux";
import { store } from "@/store/store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import "@/styles/globals.css";
import { BookingModalProvider } from "./context/BookingModalContext";
import BookingModal from "@/components/BookingModal";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AuthPersistenceWrapper from "@/components/AuthPersistenceWrapper";

const queryClient = new QueryClient();

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-gray-100 text-gray-900">
        {/* Redux & React Query Providers */}
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            <AuthPersistenceWrapper>
              {/* Navbar */}
              <Navbar />
              <BookingModalProvider>
                <main className="container mx-auto px-4 py-6">{children}</main>
                <BookingModal /> {/* ✅ Global Modal */}
              </BookingModalProvider>
              <ToastContainer position="top-right" autoClose={3000} />
            </AuthPersistenceWrapper>
          </QueryClientProvider>
        </Provider>
      </body>
    </html>
  );
}
