import axios from "axios";

export interface Tour {
  id: string;
  _id?: string;
  title: string;
  description: string;
  image: string;
  price: number;
  images?: string[];
  location?: string;
  category?: {
    _id: string;
    name: string;
  };
  duration?: number;
  difficulty?: string;
  maxGroupSize?: number;
  availableDates?: Date[];
}

// Fetch all tours with optional filters
export const fetchTours = async (filters?: Record<string, string>): Promise<Tour[]> => {
  try {
    const params = new URLSearchParams(filters);
    const res = await axios.get(`/api/tours?${params.toString()}`);
    return res.data.map((item: any) => ({
      id: item._id,
      _id: item._id,
      title: item.title,
      description: item.description,
      image: item.image || item.thumbnail,
      price: item.price,
      images: item.images ?? [],
      location: item.location,
      category: item.category,
      duration: item.duration,
      difficulty: item.difficulty,
      maxGroupSize: item.maxGroupSize,
      availableDates: item.availableDates,
    }));
  } catch (err) {
    console.error("Error fetching tours:", err);
    return [];
  }
};

// Fetch tour by ID
export const fetchTourById = async (id: string | number): Promise<Tour | null> => {
  try {
    const res = await axios.get(`/api/tour/${id}`);
    const item = res.data;
    if (!item) return null;
    return {
      id: item._id || item.id,
      _id: item._id,
      title: item.title,
      description: item.description,
      image: item.image || item.thumbnail,
      price: item.price,
      images: item.images ?? [],
      location: item.location,
      category: item.category,
      duration: item.duration,
      difficulty: item.difficulty,
      maxGroupSize: item.maxGroupSize,
      availableDates: item.availableDates,
    };
  } catch (err) {
    console.error(`Error fetching tour ${id}:`, err);
    return null;
  }
};

// Fetch categories
export const fetchCategories = async () => {
  try {
    const res = await axios.get("/api/categories");
    return res.data;
  } catch (err) {
    console.error("Error fetching categories:", err);
    return [];
  }
};
