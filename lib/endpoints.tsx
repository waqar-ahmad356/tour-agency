const BASE_URL = "https://dummyjson.com";

const endpoints = {
  getTours: () => `${BASE_URL}/products?limit=12`,
  getTourById: (id: string | number) => `${BASE_URL}/products/${id}`,
};

export default endpoints;
