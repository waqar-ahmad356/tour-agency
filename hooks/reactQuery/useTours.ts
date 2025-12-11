import {  fetchTourById, fetchTours, Tour } from "@/services/TourServices";
import { useQuery } from "@tanstack/react-query";



export const useTours = () => {
  return useQuery<Tour[], Error>({
    queryKey: ["tours"],
    queryFn: () => fetchTours(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};



export const useTour = (id: string | number) => {
  return useQuery<Tour | null, Error>({
    queryKey: ["tour", id], 
    queryFn: () => fetchTourById(id), 
    staleTime: 1000 * 60 * 5, 
    enabled: !!id, 
  });
};

